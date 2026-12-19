// 保存データのスキーマ（Preferences キー: bp30.save.v4。古い版は bp30.save.v3・v2・v1 から読んで移す）。
// 読み書き自体は src/platform/storage.ts。
import { validName } from './names';
import { COSMETICS, NO_LOOK, validLook, type Look } from './cosmetics';
import { LANGS, type Lang } from '../i18n';
import { allowsRarity, lineItemFor } from './loot';
import { BONUS_MAX, bonusFromAffixes } from './bonus';
import { AWAKEN } from './awaken';
import { DEMO_KEY, TUTORIAL_KEYS } from './tutorialKeys';
import { CONSUMABLE, RARITY, SIM, STORAGE, UPGRADES, type UpgradeId } from '../config/balance';
import { STARTER_ITEMS, getItemDef } from '../data/items';
import { REGIONS } from '../data/regions';
import { getTechnique } from '../data/techniques';
import { cleanOwned, skillSpent } from '../data/traceSkills';
import { ITEM_SORTS, type ItemSort } from './itemSort';
import type { Dir, ItemInstance, Loadout, Rarity } from './types';
import { DIRS, RARITIES } from './types';

/** 廃止したアイテム → 返金するゴールド（読み込み時に倉庫から外す） */
const REMOVED_ITEMS: Record<string, number> = {
  chrono_glass: 1000, // 時渡りの砂時計（起点のアーティファクト。強すぎたため廃止）
};

/**
 * Origin stones removed on 2026-11-21 (the flow stones replaced them) → the stone each becomes when
 * a save is read. Only the kind changes: uid, rarity, exits, affixes and lock stay
 */
const RENAMED_ITEMS: Record<string, string> = {
  origin_fire: 'origin_echo',
  origin_thunder: 'origin_echo',
  origin_blunt: 'origin_echo',
  origin_wind: 'origin_far',
  origin_light: 'origin_far',
  origin_dark: 'origin_far',
  origin_poison: 'origin_lead',
  origin_vamp: 'origin_lead',
};

export const SAVE_KEY = 'bp30.save.v4';
/**
 * 4 (2026-11-22): HP, attack interval and attack upgrades come in twice the steps at half the
 * effect, so an older save's levels of those are doubled on load (the same power)
 */
export const SAVE_VERSION = 6;
/**
 * 6 (2026-12-19): the trace battle replaced the automatic one. The board, its layouts, origin
 * stones, charms, mastery, gear shapes and 呼応 are gone, and so is the attack-interval upgrade.
 * An older save is read from its own key (it stays there untouched) and moved: origin stones and
 * the upgrade are paid back in gold
 */
const ATB_UPGRADE = { baseCost: 120, growth: 1.265, maxLevel: 20 };
/** Guides of the battle and its set, rewritten for the trace battle in version 6 */
const BATTLE_GUIDES: readonly string[] = ['run', 'board', 'loadoutGo'];

/** Upgrades whose steps were split in two in version 4 */
const SPLIT_IN_V4: readonly string[] = ['maxHp', 'atb', 'attack'];

/**
 * Debug (development and trial builds): a second save to play from zero while the real one stays
 * as it is. Which one is in use is stored under SAVE_SLOT_KEY
 */
export type SaveSlot = 'main' | 'fresh';
export const FRESH_SAVE_KEY = 'bp30.save.v4.fresh';
export const SAVE_SLOT_KEY = 'bp30.slot';

export function saveKeyFor(slot: SaveSlot): string {
  return slot === 'fresh' ? FRESH_SAVE_KEY : SAVE_KEY;
}

/**
 * Where older versions were kept, newest first: read once to move them, never written again (an
 * older build still finds its own save as it was)
 */
export function olderKeysFor(slot: SaveSlot): string[] {
  const keys = ['bp30.save.v3', 'bp30.save.v2', 'bp30.save.v1'];
  return slot === 'fresh' ? keys.map((k) => `${k}.fresh`) : keys;
}

/** The data to read: the first save found, the current key first (an older one is moved as it is read) */
export function pickSaveRaw(values: readonly (string | null)[]): string | null {
  return values.find((v) => v !== null) ?? null;
}

export interface TraceSave {
  set: string[];
  points: number;
  owned: string[];
  /** Techniques fired at least once (ids) */
  techs: string[];
}

function readTrace(v: unknown): TraceSave {
  const out: TraceSave = { set: [], points: 0, owned: [], techs: [] };
  if (!isObj(v)) return out;
  if (Array.isArray(v.set))
    out.set = v.set.filter((u): u is string => typeof u === 'string').slice(0, 5);
  if (isNum(v.points) && v.points >= 0) out.points = Math.floor(v.points);
  if (Array.isArray(v.owned))
    out.owned = cleanOwned(v.owned.filter((u): u is string => typeof u === 'string')).filter(
      (id) => id !== 'start',
    );
  // Never more spent than earned
  if (skillSpent(out.owned) > out.points) out.owned = [];
  if (Array.isArray(v.techs))
    out.techs = [
      ...new Set(v.techs.filter((u): u is string => typeof u === 'string' && !!getTechnique(u))),
    ];
  return out;
}

export interface SaveData {
  version: number;
  gold: number;
  nextUid: number;
  inventory: ItemInstance[];
  loadout: Loadout;
  upgrades: Record<UpgradeId, number>;
  progress: { unlocked: string[]; best: Record<string, number> };
  stats: { runs: number; maxStep: number; maxDamage: number };
  /** プレミアム（買い切り）を持っているか */
  premium: boolean;
  /** 見た初心者向けの案内（ui/tutorial.ts のキー） */
  tutorialSeen: string[];
  /** 達成した実績（data/achievements.ts の id） */
  achievements: string[];
  /** エンドレスの自己ベスト（到達周回と、その中で一番多かった合計ダメージ） */
  endless: { bestLoop: number; bestDamage: number };
  /** 2週替わりの挑戦の自己ベスト（期間の番号ごと。今の期間だけ残す） */
  challenge: { period: number; best: number; bestLoop: number };
  /**
   * The trace battle: the set of weapons that fall (uids, five at most), and the skill web's points
   * earned (one per boss beaten) and nodes held (data/traceSkills.ts)
   */
  trace: TraceSave;
  /**
   * Extra storage room given once when a save from before version 6 was moved: the gear that sat
   * on the boards came back to the storage, and it must not block the sortie
   */
  storageBonus: number;
  /** ランキングに送った自己ベスト（シーズンごと。'challenge-3' → スコア） */
  rankSent: Record<string, number>;
  /** ランキングの報酬でもらった称号（新しい順） */
  titles: string[];
  /** ランキングの表示名（言葉の番号）。初めて送るときに決める */
  rankName: { a: number; b: number; tag: number } | null;
  /** Cosmetics owned (ids) and what is worn */
  cosmetics: string[];
  look: Look;
  /** Owned looks not seen in the wardrobe yet (the NEW marks) */
  newCosmetics: string[];
  /** 報酬つき広告の、今日の受け取り回数（日付が変わったら 0 から） */
  adLog: { date: string; counts: Record<string, number> };
  settings: {
    volume: number;
    haptics: boolean;
    shake: boolean;
    gameSpeed: number;
    /** ラン後に自動で売る戦利品のレアリティ（これ以下）。off は売らない */
    autoSell: 'off' | 'common' | 'rare' | 'epic';
    /** Display language ('auto' follows the device) */
    lang: Lang | 'auto';
    /** Which side of the board the run's consumable buttons sit on */
    consumableSide: 'left' | 'right';
    /**
     * Debug: every look in the wardrobe can be worn (only in development and trial builds; the
     * looks really owned stay as they are)
     */
    debug: boolean;
    /** The order of the storage lists (loadout, storage, fusion) */
    itemSort: ItemSort;
  };
}

/** Debug: a save from zero that keeps the player's settings (debug, sound, …) */
export function freshStartSave(from: SaveData): SaveData {
  const save = createInitialSave();
  save.settings = { ...from.settings };
  return save;
}

export function createInitialSave(): SaveData {
  // The starter gear (the old starter set also had an origin stone: gone with the board)
  const inventory: ItemInstance[] = STARTER_ITEMS.filter(
    (defId) => getItemDef(defId).kind !== 'origin',
  ).map((defId, i) => ({
    uid: `i${i + 1}`,
    defId,
    rarity: 'common',
    exits: getItemDef(defId).kind === 'consumable' ? [] : ['right'],
    rerollCount: 0,
  }));
  const potion = inventory.find((it) => it.defId === 'potion');
  const loadout: Loadout = {
    consumables: potion ? [potion.uid] : [],
    consumableAuto: potion ? ['potion'] : [],
  };
  return {
    version: SAVE_VERSION,
    gold: 0,
    nextUid: inventory.length + 1,
    inventory,
    loadout,
    upgrades: {
      maxHp: 0,
      attack: 0,
      runTime: 0,
      consumableSlots: 0,
      storage: 0,
    },
    progress: { unlocked: [REGIONS[0]!.id], best: {} },
    stats: { runs: 0, maxStep: 0, maxDamage: 0 },
    premium: false,
    tutorialSeen: [],
    achievements: [],
    endless: { bestLoop: 0, bestDamage: 0 },
    challenge: { period: -1, best: 0, bestLoop: 0 },
    trace: { set: [], points: 0, owned: [], techs: [] },
    storageBonus: 0,
    rankSent: {},
    titles: [],
    rankName: null,
    cosmetics: [],
    look: { ...NO_LOOK },
    newCosmetics: [],
    adLog: { date: '', counts: {} },
    settings: {
      volume: 0.7,
      haptics: true,
      shake: true,
      gameSpeed: 1,
      autoSell: 'off',
      lang: 'auto',
      consumableSide: 'right',
      debug: false,
      itemSort: 'rarity',
    },
  };
}

/** 消耗品の自動補充の記録（古いセーブにはない） */
function autoOf(l: { consumableAuto?: unknown }): { consumableAuto?: string[] } {
  return Array.isArray(l.consumableAuto)
    ? { consumableAuto: l.consumableAuto.filter((u): u is string => typeof u === 'string') }
    : {};
}

export function serializeSave(save: SaveData): string {
  return JSON.stringify(save);
}

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/**
 * An item's affixes (追加効果, removed in save version 5) become one bonus of about the same worth.
 * Broken affixes count for nothing (they no longer throw the whole save away)
 */
function affixesToBonus(v: unknown): unknown {
  if (!isObj(v) || !('affixes' in v)) return v;
  const { affixes, ...rest } = v;
  const list = Array.isArray(affixes)
    ? affixes.filter(
        (a): a is { id: string; value: number } =>
          isObj(a) && typeof a.id === 'string' && isNum(a.value),
      )
    : [];
  let origin = false;
  try {
    origin = typeof rest.defId === 'string' && getItemDef(rest.defId).kind === 'origin';
  } catch {
    // An unknown item: validItem drops the save's inventory check as before
  }
  const bonus = bonusFromAffixes(list, origin);
  return bonus > 0 ? { ...rest, bonus } : rest;
}

function validItem(v: unknown): v is ItemInstance {
  if (!isObj(v)) return false;
  if (typeof v.uid !== 'string' || typeof v.defId !== 'string') return false;
  if (!RARITIES.includes(v.rarity as Rarity)) return false;
  if (!Array.isArray(v.exits) || !v.exits.every((d) => DIRS.includes(d as Dir))) return false;
  if (!isNum(v.rerollCount)) return false;
  if (v.locked !== undefined && typeof v.locked !== 'boolean') return false;
  if (v.bonus !== undefined && (!isNum(v.bonus) || v.bonus <= 0 || v.bonus > BONUS_MAX))
    return false;
  if (
    v.stars !== undefined &&
    !(Number.isInteger(v.stars) && (v.stars as number) >= 1 && (v.stars as number) <= AWAKEN.max)
  )
    return false;
  try {
    getItemDef(v.defId);
  } catch {
    return false;
  }
  return true;
}

/** パース失敗やバージョン不一致なら初期値で始める */
export function deserializeSave(raw: string | null | undefined): SaveData {
  if (!raw) return createInitialSave();
  try {
    const data: unknown = JSON.parse(raw);
    if (!isObj(data) || ![1, 2, 3, 4, 5, SAVE_VERSION].includes(data.version as number))
      return createInitialSave();
    const base = createInitialSave();
    if (!isNum(data.gold) || !isNum(data.nextUid)) return base;
    if (!Array.isArray(data.inventory)) return base;
    // 廃止したアイテムは倉庫・配置から外し、売値ぶんのゴールドを返す
    let refund = 0;
    const inventory = (data.inventory as unknown[])
      .filter((v) => {
        const id = isObj(v) ? v.defId : undefined;
        if (typeof id === 'string' && id in REMOVED_ITEMS) {
          refund += REMOVED_ITEMS[id]!;
          return false;
        }
        return true;
      })
      .map((v) => {
        const id = isObj(v) ? v.defId : undefined;
        return typeof id === 'string' && id in RENAMED_ITEMS
          ? { ...(v as object), defId: RENAMED_ITEMS[id] }
          : v;
      })
      .map(affixesToBonus)
      // Gear shapes and 呼応 are gone: a piece is just its kind, rarity, arrows and awakening
      .map((v) => {
        if (!isObj(v)) return v;
        const { shape: _shape, calls: _calls, ...rest } = v;
        return rest;
      })
      // Origin stones are gone with the board: paid back at their selling price
      .filter((v) => {
        if (!isObj(v) || typeof v.defId !== 'string') return true;
        let origin = false;
        try {
          origin = getItemDef(v.defId).kind === 'origin';
        } catch {
          // An unknown item: validItem turns the save down below, as before
        }
        if (!origin) return true;
        refund += RARITY[v.rarity as Rarity]?.sell ?? 0;
        return false;
      });
    if (!inventory.every(validItem)) return base;
    // The attack-interval upgrade is gone: what was paid for it comes back
    const atb = isObj(data.upgrades) && isNum(data.upgrades.atb) ? data.upgrades.atb : 0;
    const atbLevels = Math.min(
      ATB_UPGRADE.maxLevel,
      Math.max(0, Math.floor(atb)) * ((data.version as number) < 4 ? 2 : 1),
    );
    for (let l = 0; l < atbLevels; l++)
      refund += Math.round(ATB_UPGRADE.baseCost * Math.pow(ATB_UPGRADE.growth, l));
    const gold = data.gold + refund;
    const lo = isObj(data.loadout) ? data.loadout : {};
    const slots = Array.isArray(lo.consumables) ? lo.consumables : [];
    const save: SaveData = {
      version: SAVE_VERSION,
      gold,
      nextUid: data.nextUid,
      inventory,
      loadout: {
        consumables: slots.filter((u): u is string => typeof u === 'string'),
        ...autoOf(lo),
      },
      // Known upgrades only (the backpack upgrade of version 1 is paid back by the move)
      upgrades: Object.fromEntries(
        (Object.keys(base.upgrades) as UpgradeId[]).map((id) => {
          const v = isObj(data.upgrades) ? data.upgrades[id] : undefined;
          const split = (data.version as number) < 4 && SPLIT_IN_V4.includes(id) ? 2 : 1;
          return [id, isNum(v) ? v * split : base.upgrades[id]];
        }),
      ) as SaveData['upgrades'],
      progress: isObj(data.progress) ? (data.progress as SaveData['progress']) : base.progress,
      stats: {
        ...base.stats,
        ...(isObj(data.stats) ? (data.stats as Partial<SaveData['stats']>) : {}),
        // Before version 6 this counted chain steps; now it is the longest trace (starts over)
        ...((data.version as number) < 6 ? { maxStep: 0 } : {}),
      },
      premium: data.premium === true,
      // 案内を入れる前のセーブで、もう遊んでいる人には案内を出さない
      // A save from before the trace battle (version 6) shows the battle's guides again: what they
      // explained is gone
      tutorialSeen: (Array.isArray(data.tutorialSeen)
        ? data.tutorialSeen.filter((t): t is string => typeof t === 'string')
        : isObj(data.stats) && isNum(data.stats.runs) && data.stats.runs > 0
          ? [...TUTORIAL_KEYS, DEMO_KEY]
          : []
      ).filter((t) => (data.version as number) >= 6 || !BATTLE_GUIDES.includes(t)),
      endless:
        isObj(data.endless) && isNum(data.endless.bestLoop) && isNum(data.endless.bestDamage)
          ? { bestLoop: data.endless.bestLoop, bestDamage: data.endless.bestDamage }
          : { bestLoop: 0, bestDamage: 0 },
      challenge:
        isObj(data.challenge) &&
        isNum(data.challenge.period) &&
        isNum(data.challenge.best) &&
        isNum(data.challenge.bestLoop)
          ? {
              period: data.challenge.period,
              best: data.challenge.best,
              bestLoop: data.challenge.bestLoop,
            }
          : { period: -1, best: 0, bestLoop: 0 },
      rankSent: isObj(data.rankSent)
        ? (Object.fromEntries(Object.entries(data.rankSent).filter(([, v]) => isNum(v))) as Record<
            string,
            number
          >)
        : {},
      rankName: validName(data.rankName) ? data.rankName : null,
      cosmetics: Array.isArray(data.cosmetics)
        ? COSMETICS.map((c) => c.id).filter((id) => (data.cosmetics as unknown[]).includes(id))
        : [],
      // With the debug setting on, looks not owned may be worn (the boot narrows it again when the
      // build does not allow it: fixLook)
      look: validLook(
        isObj(data.look) ? (data.look as Partial<Look>) : undefined,
        isObj(data.settings) && data.settings.debug === true
          ? COSMETICS.map((c) => c.id)
          : Array.isArray(data.cosmetics)
            ? (data.cosmetics as string[])
            : [],
      ),
      // Only owned looks can be new (older saves have none)
      newCosmetics: Array.isArray(data.newCosmetics)
        ? COSMETICS.map((c) => c.id).filter(
            (id) =>
              (data.newCosmetics as unknown[]).includes(id) &&
              Array.isArray(data.cosmetics) &&
              (data.cosmetics as unknown[]).includes(id),
          )
        : [],
      titles: Array.isArray(data.titles)
        ? data.titles.filter((t): t is string => typeof t === 'string').slice(0, 50)
        : [],
      trace: readTrace(data.trace),
      storageBonus: isNum(data.storageBonus) ? Math.max(0, Math.floor(data.storageBonus)) : 0,
      achievements: Array.isArray(data.achievements)
        ? data.achievements.filter((t): t is string => typeof t === 'string')
        : [],
      adLog:
        isObj(data.adLog) && typeof data.adLog.date === 'string' && isObj(data.adLog.counts)
          ? {
              date: data.adLog.date,
              counts: Object.fromEntries(
                Object.entries(data.adLog.counts).filter(([, v]) => isNum(v)),
              ) as Record<string, number>,
            }
          : { date: '', counts: {} },
      // Known settings only (the trial switches of version 1 are gone)
      settings: Object.fromEntries(
        Object.keys(base.settings).map((k) => {
          const v = isObj(data.settings) ? data.settings[k] : undefined;
          return [k, v === undefined ? base.settings[k as keyof SaveData['settings']] : v];
        }),
      ) as SaveData['settings'],
    };
    if ((data.version as number) < 6) {
      const held = new Set([...save.trace.set, ...save.loadout.consumables]);
      const stored = save.inventory.filter((i) => !held.has(i.uid)).length;
      const room = STORAGE.baseCapacity + UPGRADES.storage.effect * save.upgrades.storage;
      save.storageBonus = Math.max(0, stored - room);
      // Records of the old battle cannot be compared with the trace battle's: they start over
      // (regions opened and their best loops stay)
      save.stats.maxDamage = 0;
      save.endless = { bestLoop: 0, bestDamage: 0 };
      save.challenge = { period: -1, best: 0, bestLoop: 0 };
      save.rankSent = {};
    }
    if (save.settings.lang !== 'auto' && !LANGS.includes(save.settings.lang))
      save.settings.lang = 'auto';
    if (!['off', 'common', 'rare', 'epic'].includes(save.settings.autoSell))
      save.settings.autoSell = 'off';
    if (save.settings.consumableSide !== 'left') save.settings.consumableSide = 'right';
    if (typeof save.settings.debug !== 'boolean') save.settings.debug = false;
    if (!ITEM_SORTS.includes(save.settings.itemSort)) save.settings.itemSort = 'rarity';
    const sp = save.settings.gameSpeed;
    if (typeof sp !== 'number' || !Number.isFinite(sp) || sp <= 0 || sp > SIM.maxSpeed)
      save.settings.gameSpeed = 1;
    for (const it of save.inventory) {
      const d = getItemDef(it.defId);
      // アーティファクトは出口・レアリティ固定、上乗せなし
      if (d.artifact) {
        // 向きは鍛冶屋で変えられるが、出口の数は固定
        if (it.exits.length !== d.artifact.exits.length) it.exits = d.artifact.exits.slice();
        it.rarity = 'legendary';
        delete it.bonus;
        continue;
      }
      // 系統: その装備が出ないレアリティなら、系統の装備に置きかえる（レジェンダリーの革鎧 → 鋼の鎧）
      if (d.rarities && !allowsRarity(it.defId, it.rarity)) {
        const to = lineItemFor(it.defId, it.rarity);
        if (to) it.defId = to;
      }
    }
    // 参照の整合性: 倉庫にない uid は配置から外す
    const owned = new Set(save.inventory.map((i) => i.uid));
    save.trace.set = save.trace.set.filter((u) => owned.has(u));
    save.loadout.consumables = save.loadout.consumables
      .filter((u) => owned.has(u))
      .slice(0, CONSUMABLE.baseSlots + 2);
    // 消耗品枠の自動補充: 記録がない古いセーブは、今の枠の中身を覚える
    if (!save.loadout.consumableAuto) {
      const byUid = new Map(save.inventory.map((i) => [i.uid, i.defId]));
      save.loadout.consumableAuto = save.loadout.consumables
        .map((u) => byUid.get(u))
        .filter((d): d is string => !!d);
    }
    if (!Array.isArray(save.progress.unlocked) || !isObj(save.progress.best))
      save.progress = base.progress;
    return save;
  } catch {
    return createInitialSave();
  }
}
