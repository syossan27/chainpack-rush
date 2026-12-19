// 売却、付け直し、永続強化、戦利品の受け取り（仕様書 第7章）
import {
  MONETIZE,
  SYNTH,
  CONSUMABLE,
  ECONOMY,
  HERO,
  LOOT,
  PROGRESS,
  RARITY,
  SIM,
  STORAGE,
  TIME_BONUS,
  UPGRADES,
  type UpgradeId,
} from '../config/balance';
import { ITEM_DEFS, getItemDef } from '../data/items';
import { t } from '../i18n';
import { ENDLESS, REGIONS } from '../data/regions';
import type { HeroStats, RunResult } from './combat';
import { otherBoardUse } from './boardSave';
import { applyAwaken, awakenPlan, awakenable, starsOf, type AwakenPlan } from './awaken';
import { stackAt } from './stack';
import { allowsRarity, createItem, lineItemFor, pickDef, rerollExits, rollLoot } from './loot';
import type { Rng } from './rng';
import type { SaveData } from './save';
import type { Dir, ItemInstance, Rarity } from './types';

/** 地域の★（その地域で倒した周目のボスの数。PROGRESS.starLoops） */
export function regionStars(save: SaveData, regionId: string): number {
  const best = save.progress.best[regionId] ?? 0;
  return PROGRESS.starLoops.filter((l) => best > l).length;
}

/** エンドレスが開放されているか（魔王城の3周目のボス＝魔王を倒した） */
export function endlessUnlocked(save: SaveData): boolean {
  return regionStars(save, 'demon_castle') >= 1;
}

/** 全地域の★の合計 */
export function totalStars(save: SaveData): number {
  return REGIONS.reduce((sum, r) => sum + regionStars(save, r.id), 0);
}

export function heroStats(save: SaveData): HeroStats {
  return heroFrom(save.upgrades, totalStars(save));
}

/** 強化の段と★の数から、勇者の強さ（ランキングでサーバーも同じ計算をする） */
export function heroFrom(
  u: Pick<SaveData['upgrades'], 'maxHp' | 'atb' | 'attack' | 'runTime'>,
  stars: number,
): HeroStats {
  return {
    maxHp: HERO.maxHp + UPGRADES.maxHp.effect * u.maxHp + PROGRESS.starHp * stars,
    atbTime: Math.max(HERO.minAtbTime, HERO.atbTime - UPGRADES.atb.effect * u.atb),
    attackMult: 1 + UPGRADES.attack.effect * u.attack + PROGRESS.starAttack * stars,
    runTime: Math.min(TIME_BONUS.maxRunTime, SIM.runDuration + UPGRADES.runTime.effect * u.runTime),
  };
}

export function consumableSlots(save: SaveData): number {
  return CONSUMABLE.baseSlots + UPGRADES.consumableSlots.effect * save.upgrades.consumableSlots;
}

export function storageCapacity(save: SaveData): number {
  return STORAGE.baseCapacity + UPGRADES.storage.effect * save.upgrades.storage;
}

/** 開放した後半の地域（火山から）の数 */
export function lateRegionsUnlocked(save: SaveData): number {
  return REGIONS.slice(3).filter((r) => save.progress.unlocked.includes(r.id)).length;
}

/** 強化の上限（攻撃倍率・最大HPは、後半の地域を開放するたびに上がる） */
export function upgradeMaxLevel(save: SaveData | null, id: UpgradeId): number {
  const def = UPGRADES[id];
  return def.maxLevel + (save ? (def.perRegionLevels ?? 0) * lateRegionsUnlocked(save) : 0);
}

export function upgradeCost(id: UpgradeId, level: number, maxLevel?: number): number | null {
  const def = UPGRADES[id];
  if (level >= (maxLevel ?? def.maxLevel)) return null;
  const base = def.baseCost * Math.pow(def.growth, Math.min(level, def.maxLevel));
  const late = Math.max(0, level - def.maxLevel);
  return Math.round(base * Math.pow(def.lateGrowth ?? def.growth, late));
}

export function buyUpgrade(save: SaveData, id: UpgradeId): boolean {
  const cost = upgradeCost(id, save.upgrades[id], upgradeMaxLevel(save, id));
  if (cost === null || save.gold < cost) return false;
  save.gold -= cost;
  save.upgrades[id]++;
  return true;
}

/** ロックの切り替え。消耗品はロックしない */
export function toggleLock(save: SaveData, uid: string): boolean {
  const it = save.inventory.find((i) => i.uid === uid);
  if (!it || getItemDef(it.defId).kind === 'consumable') return false;
  if (it.locked) delete it.locked;
  else it.locked = true;
  return true;
}

/** Artifact types in storage (one of each type can be had) */
export function ownedArtifactIds(save: SaveData): string[] {
  return [...new Set(save.inventory.map((i) => i.defId).filter((d) => getItemDef(d).artifact))];
}

/**
 * Artifacts cannot be sold (there is only one of each type). A second copy of a type, which only an
 * older save can hold, can still be sold
 */
export function sellable(save: SaveData, item: ItemInstance): boolean {
  if (!getItemDef(item.defId).artifact) return true;
  return save.inventory.filter((i) => i.defId === item.defId).length > 1;
}

export function sellPrice(item: ItemInstance): number {
  const def = getItemDef(item.defId);
  if (def.kind === 'consumable') return LOOT.consumableSell;
  if (def.artifact) return LOOT.artifactSell;
  return RARITY[item.rarity].sell;
}

/** 装備中（今の盤面・消耗品枠・なぞりのセット）のアイテム */
export function equippedUids(save: SaveData): Set<string> {
  const s = new Set<string>();
  for (const c of save.loadout.cells) if (c) s.add(c);
  // The items stacked under the tops are placed too
  for (const st of save.loadout.under ?? []) for (const u of st) s.add(u);
  for (const c of save.loadout.consumables) s.add(c);
  // The set of weapons that fall in the trace battle
  for (const u of save.trace.set) s.add(u);
  return s;
}

/** 倉庫に入っている数（装備中は数えない） */
export function storageCount(save: SaveData): number {
  const eq = equippedUids(save);
  return save.inventory.filter((i) => !eq.has(i.uid)).length;
}

/** 売る。ロック中のもの・アーティファクト（余りの分を除く）は渡されても売らない */
export function sellItems(save: SaveData, uids: readonly string[]): number {
  const locked = new Set(save.inventory.filter((i) => i.locked).map((i) => i.uid));
  // Artifacts: only copies beyond the first of a type, counted down as they go
  const left = new Map<string, number>();
  for (const i of save.inventory)
    if (getItemDef(i.defId).artifact) left.set(i.defId, (left.get(i.defId) ?? 0) + 1);
  const byUid = new Map(save.inventory.map((i) => [i.uid, i]));
  const set = new Set(
    uids.filter((u) => {
      const it = byUid.get(u);
      if (!it || locked.has(u)) return false;
      const n = left.get(it.defId);
      if (n === undefined) return true;
      if (n <= 1) return false;
      left.set(it.defId, n - 1);
      return true;
    }),
  );
  let total = 0;
  save.inventory = save.inventory.filter((it) => {
    if (!set.has(it.uid)) return true;
    total += sellPrice(it);
    return false;
  });
  // Off the board (a stacked item's place is taken by the one below it)
  const l = save.loadout;
  l.cells.forEach((_, i) => {
    const left = stackAt(l, i).filter((u) => !set.has(u));
    l.cells[i] = left[left.length - 1] ?? null;
    if (l.under) l.under[i] = left.slice(0, -1);
  });
  l.originOrder = l.originOrder.filter((u) => !set.has(u));
  save.loadout.consumables = save.loadout.consumables.filter((u) => !set.has(u));
  save.gold += total;
  return total;
}

/**
 * 倉庫があふれたときに売る候補: 装備中でないものを、安い順（コモン→…、消耗品は後回し）に、
 * ちょうど容量に収まる数だけ選ぶ。
 */
export function overflowSellPlan(save: SaveData): { uids: string[]; gold: number } {
  const over = storageCount(save) - storageCapacity(save);
  if (over <= 0) return { uids: [], gold: 0 };
  const eq = equippedUids(save);
  // Gear used on another board is kept (sold from its details only, with a warning)
  const elsewhere = otherBoardUse(save);
  const picks = save.inventory
    .filter(
      (i) => !eq.has(i.uid) && !i.locked && !elsewhere.has(i.uid) && !getItemDef(i.defId).artifact,
    )
    .map((i) => ({ i, consumable: getItemDef(i.defId).kind === 'consumable' ? 1 : 0 }))
    // Awakened gear goes last
    .sort(
      (a, b) =>
        starsOf(a.i) - starsOf(b.i) ||
        a.consumable - b.consumable ||
        sellPrice(a.i) - sellPrice(b.i),
    )
    .slice(0, over)
    .map((x) => x.i);
  return { uids: picks.map((i) => i.uid), gold: picks.reduce((s, i) => s + sellPrice(i), 0) };
}

export type RerollMode = 'reroll' | 'specify';

export function rerollCost(item: ItemInstance, mode: RerollMode): number {
  const first = getItemDef(item.defId).artifact
    ? ECONOMY.artifactReroll
    : RARITY[item.rarity].reroll;
  const base = first * Math.pow(ECONOMY.rerollCostGrowth, item.rerollCount);
  return Math.round(base * (mode === 'specify' ? ECONOMY.specifyCostMult : 1));
}

export function canReorient(item: ItemInstance): boolean {
  const def = getItemDef(item.defId);
  return def.kind !== 'consumable' && item.exits.length > 0 && item.exits.length < 4;
}

/** free: 広告の報酬で付け直す（お金を払わず、付け直し回数＝次の料金も増やさない） */
export function rerollItem(save: SaveData, uid: string, rng: Rng, free = false): boolean {
  const it = save.inventory.find((i) => i.uid === uid);
  if (!it || !canReorient(it)) return false;
  if (!free) {
    const cost = rerollCost(it, 'reroll');
    if (save.gold < cost) return false;
    save.gold -= cost;
  }
  it.exits = rerollExits(rng, it.exits);
  if (!free) it.rerollCount++;
  return true;
}

// ---- 報酬つき広告の回数 ----

export type AdPlacement = 'extraLoot' | 'smithReroll';

function todayKey(now: Date): string {
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

/** 今日あと何回受け取れるか */
export function adRemaining(save: SaveData, p: AdPlacement, now = new Date()): number {
  const used = save.adLog.date === todayKey(now) ? (save.adLog.counts[p] ?? 0) : 0;
  return Math.max(0, MONETIZE.dailyCaps[p] - used);
}

/** 受け取った回数を数える */
export function recordAd(save: SaveData, p: AdPlacement, now = new Date()): void {
  const key = todayKey(now);
  if (save.adLog.date !== key) save.adLog = { date: key, counts: {} };
  save.adLog.counts[p] = (save.adLog.counts[p] ?? 0) + 1;
}

/**
 * 「戦利品2倍」: 今回の戦利品と同じ数だけ、同じ地域・周回で抽選し直して受け取る
 * （種類もレアリティも新しく決まる。アーティファクトもふつうの確率で出る。持っている種類は出ない）
 */
export function doubleLoot(
  save: SaveData,
  count: number,
  regionId: string,
  loop: number,
  rng: Rng,
): ItemInstance[] {
  const region = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0]!;
  // One of each artifact type: none the player has, and none twice in this roll
  const owned = new Set(ownedArtifactIds(save));
  const drops = Array.from({ length: Math.max(0, count) }, (_, i) => {
    const it = rollLoot(
      rng,
      Math.max(1, loop),
      `double-${i}`,
      false,
      region.loot,
      false,
      'common',
      owned,
    );
    if (getItemDef(it.defId).artifact) owned.add(it.defId);
    return it;
  });
  return acceptLoot(save, drops);
}

/** Same set of directions, in any order */
export function sameExits(a: readonly Dir[], b: readonly Dir[]): boolean {
  return a.length === b.length && a.every((d) => b.includes(d));
}

export function specifyExits(save: SaveData, uid: string, exits: readonly Dir[]): boolean {
  const it = save.inventory.find((i) => i.uid === uid);
  if (!it || !canReorient(it)) return false;
  const uniq = Array.from(new Set(exits));
  if (uniq.length !== it.exits.length) return false;
  // The same directions as now would only cost money
  if (sameExits(uniq, it.exits)) return false;
  const cost = rerollCost(it, 'specify');
  if (save.gold < cost) return false;
  save.gold -= cost;
  it.exits = uniq;
  it.rerollCount++;
  return true;
}

/** ラン中に使った消耗品を倉庫と消耗品枠から取り除く */
/** 今の消耗品枠の中身を「入れておきたいもの」として覚える（配置画面で枠を変えたとき） */
export function rememberConsumables(save: SaveData): void {
  const items = itemMap(save);
  save.loadout.consumableAuto = save.loadout.consumables
    .map((u) => items.get(u)?.defId)
    .filter((d): d is string => !!d);
}

/**
 * 消耗品枠の自動補充: 覚えている消耗品のうち、枠に足りないものを倉庫から入れ直す（使い切ったポーションなど）。
 * 入れたものの uid を返す
 */
export function refillConsumables(save: SaveData): string[] {
  const want = save.loadout.consumableAuto;
  if (!want || want.length === 0) return [];
  const items = itemMap(save);
  const slots = consumableSlots(save);
  const have = save.loadout.consumables.map((u) => items.get(u)?.defId);
  const missing = want.slice();
  for (const d of have) {
    const k = missing.indexOf(d ?? '');
    if (k >= 0) missing.splice(k, 1);
  }
  const used = equippedUids(save);
  const added: string[] = [];
  for (const defId of missing) {
    if (save.loadout.consumables.length >= slots) break;
    const it = save.inventory.find(
      (i) => i.defId === defId && !used.has(i.uid) && !added.includes(i.uid),
    );
    if (!it) continue;
    save.loadout.consumables.push(it.uid);
    added.push(it.uid);
  }
  return added;
}

export function consumeItems(save: SaveData, uids: readonly string[]): void {
  const set = new Set(uids);
  save.inventory = save.inventory.filter((it) => !set.has(it.uid));
  save.loadout.consumables = save.loadout.consumables.filter((u) => !set.has(u));
}

/** 戦利品を倉庫へ（容量を超えても全部受け取る）。正式な uid を振り直す */
const NEXT_RARITY: Partial<Record<Rarity, Rarity>> = {
  common: 'rare',
  rare: 'epic',
  epic: 'legendary',
};

export interface SynthPlan {
  /** 使う3つ（選んだ装備を含む） */
  uids: string[];
  /** 揃っている数（選んだ装備を含む） */
  have: number;
  to: Rarity | null;
  /** できあがる装備（系統で上の装備になることがある） */
  toDefId?: string;
  cost: number;
  /** 合成できないとき、その理由 */
  reason: string | null;
}

/**
 * 合成の計画: 選んだ装備と、同じ装備・同じレアリティで装備中でもロック中でもないものを3つ使う。
 * 一緒に使う2つは、追加効果が少なく付け直し回数の少ないものから選ぶ。
 */
export function synthPlan(save: SaveData, uid: string): SynthPlan {
  const it = save.inventory.find((i) => i.uid === uid);
  const none = (reason: string): SynthPlan => ({ uids: [], have: 0, to: null, cost: 0, reason });
  if (!it) return none(t('見つかりません'));
  const def = getItemDef(it.defId);
  const to = NEXT_RARITY[it.rarity] ?? null;
  if (def.kind === 'consumable') return none(t('消耗品は合成できません'));
  if (def.artifact || !to) return none(t('これ以上のレアリティはありません'));
  // 系統: 上のレアリティがない装備は、系統の次の装備になる（革鎧のレア → 鎖帷子のエピック）
  const toDefId = lineItemFor(it.defId, to);
  if (!toDefId) return none(t('これ以上のレアリティはありません'));
  const eq = equippedUids(save);
  const cost = SYNTH.cost[it.rarity as 'common' | 'rare' | 'epic'];
  // 合成 makes a new gear: the count would be lost
  if (starsOf(it) > 0)
    return { uids: [], have: 0, to, cost, reason: t('覚醒した装備は合成に使えません') };
  if (eq.has(uid) || it.locked)
    return {
      uids: [],
      have: 0,
      to,
      cost,
      reason: t(
        eq.has(uid) ? '装備中は合成に使えません（外してから）' : 'ロック中は合成に使えません',
      ),
    };
  const elsewhere = otherBoardUse(save);
  const mates = save.inventory
    .filter(
      (i) =>
        i.uid !== uid &&
        i.defId === it.defId &&
        i.rarity === it.rarity &&
        !i.locked &&
        // An awakened gear is never used up without being asked for
        starsOf(i) === 0 &&
        !eq.has(i.uid) &&
        !elsewhere.has(i.uid),
    )
    .sort((a, b) => (a.bonus ?? 0) - (b.bonus ?? 0) || a.rerollCount - b.rerollCount);
  const uids = [uid, ...mates.slice(0, SYNTH.count - 1).map((i) => i.uid)];
  const reason =
    uids.length < SYNTH.count
      ? t('同じ装備があと{n}つ必要', { n: SYNTH.count - uids.length })
      : save.gold < cost
        ? t('{cost}G 必要', { cost })
        : null;
  return { uids, have: uids.length, to, toDefId, cost, reason };
}

/** 合成の成功率（そのレアリティから1つ上へ） */
export function synthRate(rarity: Rarity): number {
  return rarity === 'legendary' ? 0 : SYNTH.successRate[rarity];
}

export interface SynthResult {
  item: ItemInstance;
  success: boolean;
}

/**
 * 合成する。成功なら同じ装備の1つ上のレアリティ、失敗なら材料と同じレアリティのランダムな装備。
 * どちらでも材料3つと費用は使う
 */
export function synthesize(save: SaveData, uid: string, rng: Rng): SynthResult | null {
  const plan = synthPlan(save, uid);
  if (plan.reason || !plan.to) return null;
  const base = save.inventory.find((i) => i.uid === uid)!;
  const from = base.rarity as 'common' | 'rare' | 'epic';
  const used = new Set(plan.uids);
  save.inventory = save.inventory.filter((i) => !used.has(i.uid));
  save.gold -= plan.cost;
  const success = rng.next() < SYNTH.successRate[from];
  const newUid = `i${save.nextUid++}`;
  let item: ItemInstance;
  if (success) item = createItem(rng, plan.toDefId ?? base.defId, plan.to, newUid);
  else {
    const pool = ITEM_DEFS.filter(
      (d) => d.kind !== 'consumable' && !d.artifact && allowsRarity(d.id, from),
    );
    item = createItem(rng, pickDef(rng, pool).id, from, newUid);
  }
  save.inventory.push(item);
  return { item, success };
}

const RARITY_RANK: Record<Rarity, number> = { common: 0, rare: 1, epic: 2, legendary: 3 };

/**
 * 重ねる: what stacking a gear would use. The gear itself may be on a board; the copies fed into
 * it are never ones in use (on this board or another, in a consumable slot) or locked. `limit`
 * caps the copies (1: one at a time)
 */
export function awakenPlanFor(save: SaveData, uid: string, limit = Infinity): AwakenPlan {
  const kept = new Set([...equippedUids(save), ...otherBoardUse(save).keys()]);
  return awakenPlan(save.inventory, uid, kept, limit);
}

/** 重ねる: use the copies (gone for good) and raise the gear's count */
export function awakenItem(save: SaveData, uid: string, limit = Infinity): AwakenPlan {
  const plan = awakenPlanFor(save, uid, limit);
  if (plan.feed.length) save.inventory = applyAwaken(save.inventory, uid, plan);
  return plan;
}

/**
 * まとめて重ねる: every gear on the board in use takes all the spare copies it can, the rarest
 * first. Returns how many gears grew and how many copies were used
 */
export function awakenBoardPlan(save: SaveData): { gears: number; copies: number; uids: string[] } {
  // Planned on a copy of the inventory, so that two placed copies do not count the same spare
  const kept = new Set([...equippedUids(save), ...otherBoardUse(save).keys()]);
  const on = equippedUids(save);
  let inv: ItemInstance[] = save.inventory;
  const targets = inv
    .filter((i) => on.has(i.uid) && awakenable(i))
    .sort((a, b) => RARITY_RANK[b.rarity] - RARITY_RANK[a.rarity] || starsOf(b) - starsOf(a));
  let gears = 0;
  let copies = 0;
  const uids: string[] = [];
  for (const it of targets) {
    const plan = awakenPlan(inv, it.uid, kept);
    if (!plan.feed.length) continue;
    inv = applyAwaken(inv, it.uid, plan);
    gears++;
    copies += plan.feed.length;
    uids.push(it.uid);
  }
  return { gears, copies, uids };
}

export function awakenBoard(save: SaveData): { gears: number; copies: number } {
  const plan = awakenBoardPlan(save);
  for (const uid of plan.uids) awakenItem(save, uid);
  return { gears: plan.gears, copies: plan.copies };
}

/**
 * 自動売却: 受け取ったばかりの戦利品のうち、設定したレアリティ以下の装備を売る。
 * 消耗品・アーティファクトは売らない。設定で追加効果（✦）つきは残せる
 */
export function autoSellDrops(
  save: SaveData,
  added: readonly ItemInstance[],
): { uids: string[]; gold: number } {
  const max = save.settings.autoSell;
  if (max === 'off') return { uids: [], gold: 0 };
  const uids = added
    .filter((i) => {
      const d = getItemDef(i.defId);
      if (d.kind === 'consumable' || d.artifact || i.locked) return false;
      return RARITY_RANK[i.rarity] <= RARITY_RANK[max];
    })
    .map((i) => i.uid);
  const gold = sellItems(save, uids);
  return { uids, gold };
}

export function acceptLoot(save: SaveData, drops: readonly ItemInstance[]): ItemInstance[] {
  const added = drops.map((d) => ({ ...d, exits: d.exits.slice(), uid: `i${save.nextUid++}` }));
  save.inventory.push(...added);
  return added;
}

export function recordRun(
  save: SaveData,
  regionId: string,
  result: RunResult,
): { unlocked: string | null } {
  save.stats.runs++;
  // 倒した敵から拾ったゴールド
  save.gold += result.stats.gold ?? 0;
  save.stats.maxStep = Math.max(save.stats.maxStep, result.stats.maxStep);
  save.stats.maxDamage = Math.max(save.stats.maxDamage, Math.round(result.stats.maxDamage));
  // エンドレス: 地域の記録・開放とは別に、自己ベスト（到達周回、同じなら合計ダメージ）
  if (regionId === ENDLESS.id) {
    const e = save.endless;
    const dmg = Math.round(result.stats.totalDamage);
    if (
      result.reachedLoop > e.bestLoop ||
      (result.reachedLoop === e.bestLoop && dmg > e.bestDamage)
    )
      save.endless = { bestLoop: result.reachedLoop, bestDamage: dmg };
    return { unlocked: null };
  }
  save.progress.best[regionId] = Math.max(save.progress.best[regionId] ?? 0, result.reachedLoop);
  let unlocked: string | null = null;
  if (result.stats.bossesDefeated >= PROGRESS.unlockLoop) {
    const idx = REGIONS.findIndex((r) => r.id === regionId);
    const next = REGIONS[idx + 1];
    if (next && !save.progress.unlocked.includes(next.id)) {
      save.progress.unlocked.push(next.id);
      unlocked = next.id;
    }
  }
  return { unlocked };
}

export type SortieBlock = 'noOrigin' | 'storageFull' | null;

export function sortieBlock(save: SaveData): SortieBlock {
  const board = save.loadout;
  if (!board.originOrder.some((u) => board.cells.includes(u))) return 'noOrigin';
  if (storageCount(save) > storageCapacity(save)) return 'storageFull';
  return null;
}

export function itemMap(save: SaveData): Map<string, ItemInstance> {
  return new Map(save.inventory.map((i) => [i.uid, i]));
}
