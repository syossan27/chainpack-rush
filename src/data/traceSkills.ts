// Trial 「なぞり」: the skill web (user's idea, 2026-12-19). It takes the place of the star rewards,
// charms and mastery: every boss beaten gives a point, in any run, so a player who keeps trying
// grows stronger even without getting better.
//
// A web that grows outward from the middle (user: about 60 nodes, none with a drawback):
//   the start → a ring of six cheap basics → six arms, one per family of weapons. An arm has small
//   nodes (numbers), a big node halfway and one at its tip (they change how tracing pays), and a
//   spur for techniques. Between two arms sits a node that opens something (more relics …).
// A node can be bought once it touches one already held. Costs rise outward, so the middle is quick
// to fill and the tips take long. Pure: no Phaser, no storage (the scene keeps what is held).
// Every name and value here is provisional.
import type { Element } from '../core/types';

/** Everything the web can change, each a plain sum over the nodes held */
export type SkillFxKey =
  | 'hp'
  | 'shieldCap'
  | 'time'
  | 'dmg'
  | 'startShield'
  | 'taken'
  | 'arm0'
  | 'arm1'
  | 'arm2'
  | 'arm3'
  | 'arm4'
  | 'arm5'
  | 'long'
  | 'short'
  | 'diag'
  | 'repeat'
  | 'cascade'
  | 'crumble'
  | 'finisher'
  | 'combo'
  | 'linger'
  | 'freeze'
  | 'poison'
  | 'shock'
  | 'carry'
  | 'pierceGuard'
  | 'purify'
  | 'seal'
  | 'guardGear'
  | 'relicMax'
  | 'relicOffer'
  | 'startRelic'
  | 'itemTwice'
  | 'bossTime'
  | 'bossHeal';

export type SkillFx = Partial<Record<SkillFxKey, number>>;

export interface SkillArm {
  name: string;
  /** How its weapons are called in a node's text */
  label: string;
  elements: readonly Element[];
  /** Weapons that leave poison belong here too */
  poison?: boolean;
  color: number;
}

export const SKILL_ARMS: readonly SkillArm[] = [
  { name: '斬の腕', label: '物理', elements: ['physical'], color: 0xd8d8e0 },
  { name: '打の腕', label: '打撃', elements: ['blunt'], color: 0xc9a06a },
  { name: '炎と油の腕', label: '炎・油', elements: ['fire', 'oil'], color: 0xff7a3a },
  {
    name: '氷と雷の腕',
    label: '氷・雷・水',
    elements: ['ice', 'thunder', 'water'],
    color: 0x6ac8ff,
  },
  { name: '風と毒の腕', label: '風・毒', elements: ['wind'], poison: true, color: 0x8ad86a },
  { name: '光と闇の腕', label: '光・闇', elements: ['light', 'dark'], color: 0xc89aff },
];

export type SkillKind = 'start' | 'core' | 'small' | 'big' | 'tech' | 'system';

export interface SkillNode {
  id: string;
  kind: SkillKind;
  /** −1: not on an arm */
  arm: number;
  /** Place on the web, in steps from the middle */
  x: number;
  y: number;
  cost: number;
  /** Big and system nodes have a name; the others are read by their text */
  name?: string;
  /** {v}: the value shown, {el}: the arm's label */
  text: string;
  shown?: number;
  fx: SkillFx;
  links: string[];
}

const COST = {
  core: 1,
  r2: 2,
  r3: 4,
  big1: 10,
  r5: 8,
  spur: 8,
  r6: 12,
  tech: 15,
  big2: 25,
  system: 20,
};

interface Plain {
  text: string;
  shown?: number;
  fx: SkillFx;
}
interface Named extends Plain {
  name: string;
}

const CORE: readonly Plain[] = [
  { text: '最大HP +{v}', shown: 20, fx: { hp: 20 } },
  { text: '与えるダメージ +{v}%', shown: 8, fx: { dmg: 0.08 } },
  { text: '出撃時間 +{v}秒', shown: 2, fx: { time: 2 } },
  { text: '盾の上限 +{v}%（最大HPに対して）', shown: 10, fx: { shieldCap: 0.1 } },
  { text: '最大HPの{v}%の盾を持って始まる', shown: 15, fx: { startShield: 0.15 } },
  { text: '敵から受けるダメージ -{v}%', shown: 6, fx: { taken: 0.06 } },
];

/** An arm's own small bonus (its spur and its sixth step) */
const FLAVOR: readonly Plain[] = [
  { text: '6つ以上のなぞりのダメージ +{v}%', shown: 12, fx: { long: 0.12 } },
  { text: '2つ以下のなぞりのダメージ +{v}%', shown: 20, fx: { short: 0.2 } },
  { text: 'コンボのダメージ +{v}%', shown: 12, fx: { combo: 0.12 } },
  { text: '状態異常が{v}秒長く続く', shown: 1, fx: { linger: 1 } },
  { text: '勝手に発火したときのダメージ +{v}%', shown: 15, fx: { cascade: 0.15 } },
  { text: '防具をなぞったときの盾 +{v}%', shown: 20, fx: { guardGear: 0.2 } },
];

const BIG1: readonly Named[] = [
  { name: '斜め斬り', text: '斜めにつないだ駒のダメージ +{v}%', shown: 30, fx: { diag: 0.3 } },
  { name: '重い一撃', text: '2つ以下のなぞりのダメージ +{v}%', shown: 60, fx: { short: 0.6 } },
  { name: '大爆発', text: 'コンボのダメージ +{v}%', shown: 40, fx: { combo: 0.4 } },
  { name: '氷牢', text: '凍結で敵が止まる時間 +{v}秒', shown: 1.5, fx: { freeze: 1.5 } },
  { name: '猛毒', text: '毒のダメージ +{v}%', shown: 60, fx: { poison: 0.6 } },
  { name: '盾の器', text: '盾の上限 +{v}%（最大HPに対して）', shown: 20, fx: { shieldCap: 0.2 } },
];

const BIG2: readonly Named[] = [
  { name: '連斬', text: '前と同じ武器をなぞるとダメージ +{v}%', shown: 40, fx: { repeat: 0.4 } },
  { name: '鎧通し', text: '「小さい一撃を無効にする」敵にも必ず通る', fx: { pierceGuard: 1 } },
  { name: '延焼', text: '余ったダメージが次の群れにも届く', fx: { carry: 1 } },
  {
    name: '大感電',
    text: '感電のダメージの{v}%が群れの全員にも届く',
    shown: 50,
    fx: { shock: 0.5 },
  },
  { name: '塊くずし', text: '同じ武器が3つの塊でも勝手に発火する', fx: { crumble: 1 } },
  {
    name: '聖と邪',
    text: '浄化の回復が2倍になり、封印が{v}秒長く続く',
    shown: 2,
    fx: { purify: 1, seal: 2 },
  },
];

/** Between arm i and arm i+1 */
const SYSTEM: readonly Named[] = [
  { name: '大きな袋', text: 'レリックを4つまで持てる', fx: { relicMax: 1 } },
  { name: '目利き', text: 'レリックの候補が4つになる', fx: { relicOffer: 1 } },
  { name: '旅立ちの品', text: '最初にレリックを1つ選んで始まる', fx: { startRelic: 1 } },
  { name: '二度使い', text: '消耗品をそれぞれ2回使える', fx: { itemTwice: 1 } },
  { name: '勝ちどき', text: 'ボスを倒したときにのびる時間 +{v}秒', shown: 4, fx: { bossTime: 4 } },
  { name: '立て直し', text: 'ボスを倒すとHPを{v}%回復', shown: 20, fx: { bossHeal: 0.2 } },
];

const ARM_TEXT = '{el}の武器のダメージ +{v}%';
const TECH: Named = {
  name: '奥義',
  text: '必殺技の倍率 +{v}',
  shown: 0.25,
  fx: { finisher: 0.25 },
};

function build(): SkillNode[] {
  const nodes: SkillNode[] = [];
  const link = (a: string, b: string) => {
    nodes.find((n) => n.id === a)!.links.push(b);
    nodes.find((n) => n.id === b)!.links.push(a);
  };
  nodes.push({
    id: 'start',
    kind: 'start',
    arm: -1,
    x: 0,
    y: 0,
    cost: 0,
    text: '',
    fx: {},
    links: [],
  });
  const n = SKILL_ARMS.length;
  for (let a = 0; a < n; a++) {
    const th = ((-90 + a * 60) * Math.PI) / 180;
    const at = (r: number, side = 0) => ({
      x: Math.cos(th) * r - Math.sin(th) * side,
      y: Math.sin(th) * r + Math.cos(th) * side,
    });
    const arm = (v: number): Plain => ({
      text: ARM_TEXT,
      shown: Math.round(v * 100),
      fx: { [`arm${a}`]: v } as SkillFx,
    });
    const add = (
      key: string,
      kind: SkillKind,
      cost: number,
      p: Plain | Named,
      r: number,
      side = 0,
    ) => {
      const id = `a${a}${key}`;
      nodes.push({ id, kind, arm: a, ...at(r, side), cost, links: [], ...p });
      return id;
    };
    const core = add('c', 'core', COST.core, CORE[a]!, 1);
    const r2 = add('2', 'small', COST.r2, arm(0.06), 2);
    const r3 = add('3', 'small', COST.r3, arm(0.06), 3);
    const b1 = add('b', 'big', COST.big1, BIG1[a]!, 4);
    const r5 = add('5', 'small', COST.r5, arm(0.08), 5);
    const spur = add('s', 'small', COST.spur, FLAVOR[a]!, 4.6, 0.95);
    const r6 = add('6', 'small', COST.r6, FLAVOR[a]!, 6);
    const tech = add('t', 'tech', COST.tech, TECH, 5.6, -0.95);
    const b2 = add('B', 'big', COST.big2, BIG2[a]!, 7);
    link('start', core);
    link(core, r2);
    link(r2, r3);
    link(r3, b1);
    link(b1, r5);
    link(b1, spur);
    link(r5, r6);
    link(r5, tech);
    link(r6, b2);
  }
  // The ring of basics is joined, and a node that opens something sits between two arms
  for (let a = 0; a < n; a++) {
    const b = (a + 1) % n;
    link(`a${a}c`, `a${b}c`);
    const th = ((-60 + a * 60) * Math.PI) / 180;
    const id = `s${a}`;
    nodes.push({
      id,
      kind: 'system',
      arm: -1,
      x: Math.cos(th) * 3.6,
      y: Math.sin(th) * 3.6,
      cost: COST.system,
      links: [],
      ...SYSTEM[a]!,
    });
    link(id, `a${a}b`);
    link(id, `a${b}b`);
  }
  return nodes;
}

export const SKILL_NODES: readonly SkillNode[] = build();

const BY_ID = new Map(SKILL_NODES.map((n) => [n.id, n]));

export function getSkillNode(id: string): SkillNode | undefined {
  return BY_ID.get(id);
}

/** The arm a weapon of this element belongs to (−1: none) */
export function skillArmOf(element: Element | undefined, poison: boolean): number {
  const el = element ?? 'physical';
  const i = SKILL_ARMS.findIndex((a) => a.poison && poison);
  if (i >= 0) return i;
  return SKILL_ARMS.findIndex((a) => a.elements.includes(el));
}

/** Held nodes that exist, the start always among them */
export function cleanOwned(owned: readonly string[]): string[] {
  const out = new Set(['start']);
  for (const id of owned) if (BY_ID.has(id)) out.add(id);
  return [...out];
}

export function skillSpent(owned: readonly string[]): number {
  return cleanOwned(owned).reduce((a, id) => a + BY_ID.get(id)!.cost, 0);
}

/** The sum of what the held nodes give */
export function skillFx(owned: readonly string[]): SkillFx {
  const fx: SkillFx = {};
  for (const id of cleanOwned(owned))
    for (const [k, v] of Object.entries(BY_ID.get(id)!.fx) as [SkillFxKey, number][])
      fx[k] = (fx[k] ?? 0) + v;
  return fx;
}

/** A node shows once it touches a held one */
export function skillSeen(owned: readonly string[], id: string): boolean {
  const has = new Set(cleanOwned(owned));
  return has.has(id) || (BY_ID.get(id)?.links.some((l) => has.has(l)) ?? false);
}

/** Held nodes as the game can make them: each one known, held once, and joined to the start */
export function validOwned(owned: readonly string[]): boolean {
  const has = new Set(owned);
  if (has.size !== owned.length || !owned.every((id) => BY_ID.has(id))) return false;
  has.add('start');
  const seen = new Set(['start']);
  const todo = ['start'];
  while (todo.length)
    for (const l of BY_ID.get(todo.pop()!)!.links)
      if (has.has(l) && !seen.has(l)) {
        seen.add(l);
        todo.push(l);
      }
  return seen.size === has.size;
}

export type SkillBlock = 'owned' | 'far' | 'points' | null;

/** Why the node cannot be bought with these points to spare (null: it can) */
export function skillBlock(owned: readonly string[], free: number, id: string): SkillBlock {
  const node = BY_ID.get(id);
  if (!node) return 'far';
  if (cleanOwned(owned).includes(id)) return 'owned';
  if (!skillSeen(owned, id)) return 'far';
  return free < node.cost ? 'points' : null;
}

/** Buy a node. Returns what is held then, or null when it cannot be bought */
export function buySkill(owned: readonly string[], free: number, id: string): string[] | null {
  return skillBlock(owned, free, id) ? null : [...cleanOwned(owned), id];
}

export const SKILL_TOTAL_COST = SKILL_NODES.reduce((a, n) => a + n.cost, 0);
