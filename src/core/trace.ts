// The battle (「なぞり」; the main game since 2026-12-19): a falling board. The set of up
// to five weapons decides what falls; the player traces neighbours of the same weapon and the whole
// path fires (longer: stronger). A fired piece's arrows leave a boost on the pieces they point at,
// paid out when that piece fires later. New pieces that land into a big enough group fire by
// themselves. The enemy attacks on its own clock. Pure: no Phaser, and it never touches the save
// (the scene banks what a run earned).
//
// Relics (run only): every `relic.every` enemies beaten, the run stops and offers some. A relic
// does not sit on a cell or a weapon; it pays for a way of tracing (see TRACE_RELICS).
//
// Region mode (newRegionTrace): the same board against a real region's enemies, in the main game's
// own numbers: groups and a boss per loop (core/layout.ts), enemy HP and attack scaled by the
// region and the loop, the hero's HP, attack and run time from the save.
// Provisional: a firing hits the front enemy and the rest of it carries on through the group; the
// two front enemies and the back row attack; "one hit" for a damage threshold is a whole firing.
// Statuses and combos work once per firing: a firing reads the enemy's statuses when it reaches it
// (a combo uses one up), and leaves its weapon's status on the enemy it stops at. Elites, the golden
// goblin and consumables are in. Left out on purpose (user, 2026-12-19): mastery and charms.
//
// Order of one firing: damage → boosts to the arrows' targets that stay → the fired pieces and the
// × pieces beside them leave → fall → refill → groups holding a new piece fire (and so on).
import {
  BOSS,
  CONSUMABLE,
  ELITES,
  FIELD,
  LIGHT_DARK,
  LOOP_SCALING,
  LOOT,
  LUCK,
  MONETIZE,
  POISON,
  PROGRESS,
  STATUS,
  TIME_BONUS,
  TREASURE,
  type EliteId,
} from '../config/balance';
import { getEnemyDef } from '../data/enemies';
import { getItemDef } from '../data/items';
import { ENDLESS, REGIONS, type RegionDef } from '../data/regions';
import type { RelicId } from '../data/relics';
import { skillArmOf, type SkillFx, type SkillFxKey } from '../data/traceSkills';
import { TECHNIQUES, TECHNIQUE_MULT, type TechniqueDef } from '../data/techniques';
import { findCombo } from './damage';
import { rollLoop } from './layout';
import { rollLoot } from './loot';
import { Rng, ipow } from './rng';
import type { ConsumableEffect, Dir, Element, ItemDef, ItemInstance, Status } from './types';
import { basePower } from './power';

export const TRACE = {
  board: { w: 6, h: 5 },
  /** Weapons in a set; an empty slot falls as a × piece nobody can trace */
  slots: 5,
  /** Tracing may also step to a diagonal neighbour (groups that fire by themselves never do) */
  diagonal: true,
  /** The i-th piece of a firing (from 0) hits for ×growth^i */
  growth: 1.2,
  /** A group this big that holds a newly fallen piece fires by itself */
  cascadeMin: 4,
  cascadeMult: 1,
  /** A piece that only slid down also sets a group off (not just a new one) */
  cascadeMoved: true,
  /** Boosts one piece can hold; more are lost */
  boostMax: 3,
  /** Element / guard boost: this share of the giver's power; power boost: this much more damage */
  boostShare: 0.5,
  /** In units of the set's mean attack power */
  heroHp: 12,
  enemyHp: 10,
  enemyHpGrowth: 1.3,
  enemyAtk: 0.7,
  enemyAtkGrowth: 1.16,
  /** The shield never holds more than this share of the hero's full HP */
  shieldCap: 0.5,
  /** Seconds between the enemy's attacks */
  enemyInterval: 3.5,
  /** Waves one move may run (a guard against an endless cascade) */
  maxWaves: 30,
  relic: {
    /** An offer after every this many enemies beaten */
    every: 3,
    /** Relics offered at once, and held at most */
    offer: 3,
    max: 3,
    /** fist: a trace this long hits for ×fist */
    fistMin: 6,
    fist: 1.5,
    /** eye: a piece reached by a diagonal step hits for ×eye */
    eye: 1.5,
    /** ward: shield for each firing that started by itself, in units */
    ward: 1,
    /** fang: a trace this long heals this share of its damage */
    fangMin: 4,
    fang: 0.1,
  },
  /** What kinds of gear do besides their numbers (provisional values, 2026-12-19) */
  gear: {
    /** pierce 1 / 2: what is left after a kill goes on to the next enemy for this much */
    pierce: [1, 1.5, 2],
    /** sweep: the enemy behind the front one takes this share too */
    sweep: 1,
    /** splash: the enemy behind the front one takes this share */
    splash: 0.5,
    /** all: everyone in the group takes this share (the front one too) */
    all: 0.6,
    /** Heavy gear: a firing of heavyMin pieces or more is stronger, a shorter one weaker */
    heavyMin: 4,
    heavyLong: 1.3,
    heavyShort: 0.8,
    /** Light gear: after its trace the enemies and the timer stand still this long (seconds) */
    lightStop: 0.3,
    /** 聖剣: a piece reached by a diagonal step */
    holyDiag: 1.3,
    /** 循環の環 in the set: every firing that started by itself adds this, up to riseMax times */
    rise: 0.05,
    riseMax: 20,
    /** 不落の城門: seconds after its firing that hits do not wear the shield down */
    ward: 3,
    /** カウンターシールド: what it has stored is never more than this many times the hero's HP */
    counterCap: 3,
    /** 幸運の硬貨: seconds every new piece falls with a boost */
    luck: 8,
  },
} as const;

/** Heavy and light gear (the old relay delays tell them apart) */
export function gearWeight(d: ItemDef): 'heavy' | 'light' | null {
  if (d.relayDelay === undefined) return null;
  return d.relayDelay >= 0.3 ? 'heavy' : d.relayDelay <= 0.1 ? 'light' : null;
}

const STEP: Record<Dir, readonly [number, number]> = {
  up: [0, -1],
  right: [1, 0],
  down: [0, 1],
  left: [-1, 0],
};

/** The relics this battle has, each paying for a way of tracing (names: data/relics.ts) */
export const TRACE_RELICS: readonly RelicId[] = ['bell', 'fist', 'eye', 'ward', 'fang'];

export type BoostKind = 'element' | 'power' | 'guard';
export interface Boost {
  kind: BoostKind;
  /** The giver's element (element boosts) */
  element?: Element;
  /** element: damage added; guard: shield added; power: share of damage added */
  value: number;
}

export interface TracePiece {
  id: number;
  /** Index into the set; −1: a × piece */
  slot: number;
  boosts: Boost[];
}

export interface TraceStats {
  traces: number;
  tracedPieces: number;
  boostedTraces: number;
  cascades: number;
  techs: number;
  traceDamage: number;
  cascadeDamage: number;
}

export interface Foe {
  id: number;
  defId: string;
  hp: number;
  maxHp: number;
  atk: number;
  interval: number;
  /** Seconds to its next attack */
  clock: number;
  boss: boolean;
  escort: boolean;
  enraged: boolean;
  /** The loop it came in (what its drops are rolled by) */
  loop: number;
  elite: EliteId | null;
  /** The golden goblin: runs off when fleeLeft runs out */
  treasure: boolean;
  fleeLeft: number;
  /** Seconds each status has left */
  statuses: Map<Status, number>;
  poisonDps: number;
  poisonLayers: number;
  /** Seconds it cannot attack (frozen, sealed) */
  stun: number;
  /** Seconds its damage threshold is down (shattered) */
  guardBroken: number;
}

/** What the hero brings from the save into a region run */
export interface TraceHero {
  maxHp: number;
  attackMult: number;
  runTime: number;
  /** What the skill web gives (data/traceSkills.ts: skillFx) */
  skills?: SkillFx;
  /** Artifact kinds already owned: they never drop again */
  ownedArtifacts?: readonly string[];
  /** The player's first own run: its first kill surely drops gear */
  firstRun?: boolean;
  /** No gear and no gold (endless, challenges) */
  noLoot?: boolean;
  /** No golden goblin (endless, challenges) */
  noGoblin?: boolean;
  /** No consumables (the ranked runs: what a player owned cannot be checked) */
  noItems?: boolean;
  /** No relics (challenges: the same for everyone) */
  noRelics?: boolean;
}

export interface RegionRun {
  region: RegionDef;
  loop: number;
  /** The group being fought, front first (a boss stands behind its escorts) */
  foes: Foe[];
  /** Groups of this loop still to come; after them, the boss */
  groups: string[][];
  bossId: string;
  bossCame: boolean;
  rng: Rng;
  made: number;
  timeLeft: number;
  attackMult: number;
  summonClock: number;
  /** Seconds the enemies and the timer stand still (時止めの砂時計) */
  stopLeft: number;
  goblinDone: boolean;
  kills: number;
  bosses: number;
  /** What the run pays: gold, and the gear dropped (its own random stream) */
  gold: number;
  drops: ItemInstance[];
  lootRng: Rng;
  /** Artifacts the player has (one of each at most), the run's own drops included */
  artifacts: Set<string>;
  /** The first own run never ends empty-handed */
  promised: boolean;
  /** Size of the group being fought when it came, and how many of it this firing has beaten */
  groupSize: number;
  /** Groups beaten whole by one firing (each gives time) */
  sweeps: number;
  /** Seconds the run was made longer */
  timeGained: number;
  maxTrace: number;
  totalDamage: number;
  noLoot: boolean;
  noItems: boolean;
  noRelics: boolean;
  reason?: 'dead' | 'timeout' | 'retreat';
}

/** The enemy side after a firing, for the screen */
export interface FoeView {
  loop: number;
  /** The front enemy now (after a kill: the next one) */
  front: {
    defId: string;
    hp: number;
    maxHp: number;
    boss: boolean;
    elite: EliteId | null;
    treasure: boolean;
    statuses: Status[];
  } | null;
  count: number;
  /** Enemies this firing beat, in order */
  killed: string[];
  /** Labels of the combos it made (data: COMBOS, POISON.burstLabel) */
  combos: string[];
  /** A threshold enemy shrugged the firing off */
  blocked: boolean;
  bossKilled: boolean;
}

export interface TraceState {
  rng: Rng;
  /** The set: one weapon per slot, each of a different kind; null falls as × */
  set: (ItemInstance | null)[];
  /** The set's mean attack power: what the hero's and the enemy's numbers are counted in */
  unit: number;
  /** Row first, always full */
  cells: TracePiece[];
  made: number;
  level: number;
  enemyHp: number;
  enemyMax: number;
  heroHp: number;
  heroMax: number;
  shield: number;
  /** Seconds to the enemy's next attack */
  clock: number;
  /** Weapons of the last traces, oldest first (what techniques are read from) */
  history: string[];
  best: number;
  over: boolean;
  /** Relics held for this run */
  relics: RelicId[];
  /** The relics on offer: the run waits (no tracing, no enemy clock) until takeRelic */
  offer: RelicId[] | null;
  /** Region mode: the real enemies (then level / enemyHp / enemyMax are not used) */
  run?: RegionRun;
  /** Region mode: what the skill web gives */
  skills?: SkillFx;
  /** The weapon of the trace before this one (for the web's 連斬) */
  lastTraced?: string;
  /** Damage the hero took, kept for カウンターシールド to give back */
  counter: number;
  /** Firings that started by themselves, counted for 循環の環 */
  rise: number;
  /** Seconds the shield still holds without wearing down (不落の城門) */
  wardLeft: number;
  /** Seconds new pieces still fall with a boost (幸運の硬貨) */
  luckLeft: number;
  /** The next trace takes every piece of its weapon on the board with it (号令の角笛) */
  rally: boolean;
  /** The run was already picked up once after the hero fell */
  revived: boolean;
  /** Ticks of the clock run so far (TRACE_TICK seconds each; it stands still while an offer waits) */
  ticks: number;
  /** What the player did, each with the tick it was done on: enough to play the run again */
  inputs: TraceInput[];
  stats: TraceStats;
}

/** One tick of the battle's clock, in seconds. Every run advances by whole ticks only */
export const TRACE_TICK = 1 / 60;

export type TraceInput =
  | { t: number; k: 'fire'; path: number[] }
  | { t: number; k: 'relic'; id: RelicId | null }
  | { t: number; k: 'use'; effect: ConsumableEffect }
  | { t: number; k: 'retreat' }
  | { t: number; k: 'revive' };

export interface TraceHit {
  cell: number;
  id: number;
  damage: number;
  guard: number;
}

export interface TraceWave {
  kind: 'trace' | 'cascade';
  defId: string;
  hits: TraceHit[];
  damage: number;
  guard: number;
  /** The technique this firing was (data/techniques.ts) */
  tech?: string;
  /** HP a relic gave back */
  heal: number;
  /** Relics that paid in this firing */
  relics: RelicId[];
  /** Boosts left by the arrows: from a fired cell to a piece that stays */
  boosts: { from: number; to: number; id: number; boost: Boost }[];
  /** × pieces that left with it */
  blocks: { cell: number; id: number }[];
  /** Where every piece is after the fall and the refill (new ones included) */
  after: { id: number; cell: number; fresh: boolean; slot: number }[];
  /** Enemies it beat (0 or 1) and the enemy's HP after it */
  kills: number;
  enemyHp: number;
  enemyMax: number;
  level: number;
  /** Region mode */
  foes?: FoeView;
}

/** One of the skill web's sums (0 without it) */
function sk(s: TraceState, key: SkillFxKey): number {
  return s.skills?.[key] ?? 0;
}

/** A piece's weapon (null: ×) */
export function pieceItem(s: TraceState, p: TracePiece): ItemInstance | null {
  return p.slot < 0 ? null : (s.set[p.slot] ?? null);
}

/** Gear that may go in a set: attack or defense gear */
export function traceUsable(it: ItemInstance): boolean {
  const k = getItemDef(it.defId).kind;
  return k === 'attack' || k === 'defense';
}

/** The strongest piece of each kind of weapon, strongest first: what a set is picked from */
export function traceCandidates(items: readonly ItemInstance[]): ItemInstance[] {
  const best = new Map<string, ItemInstance>();
  for (const it of items) {
    if (!traceUsable(it)) continue;
    const cur = best.get(it.defId);
    if (!cur || basePower(it) > basePower(cur)) best.set(it.defId, it);
  }
  return [...best.values()].sort((a, b) => basePower(b) - basePower(a));
}

/** Techniques a set can make: every step has one of its weapons */
export function reachableTechniques(defIds: readonly string[]): TechniqueDef[] {
  return TECHNIQUES.filter((t) => t.seq.every((step) => step.some((d) => defIds.includes(d))));
}

function matchTechnique(seq: readonly string[]): TechniqueDef | undefined {
  if (seq.length < 3) return undefined;
  const last = seq.slice(-3);
  return TECHNIQUES.find((t) => t.seq.every((step, i) => step.includes(last[i]!)));
}

function enemyMaxAt(s: TraceState, level: number): number {
  return Math.round(s.unit * TRACE.enemyHp * ipow(TRACE.enemyHpGrowth, level - 1));
}

export function enemyAttack(s: TraceState): number {
  return Math.round(s.unit * TRACE.enemyAtk * ipow(TRACE.enemyAtkGrowth, s.level - 1));
}

/** A new piece of a random slot (an empty slot: ×) */
function roll(s: TraceState): TracePiece {
  const slot = s.rng.int(TRACE.slots);
  const item = s.set[slot];
  return {
    id: s.made++,
    slot: item ? slot : -1,
    boosts: item && s.luckLeft > 0 ? [boostOf(item)] : [],
  };
}

/**
 * A new run. The set keeps one weapon per kind (a second of the same kind is dropped, so its slot
 * falls as ×) and is cut to TRACE.slots
 */
export function newTrace(seed: number, picked: readonly ItemInstance[]): TraceState {
  const seen = new Set<string>();
  const set: (ItemInstance | null)[] = [];
  for (const it of picked) {
    if (set.length >= TRACE.slots) break;
    if (!traceUsable(it) || seen.has(it.defId)) continue;
    seen.add(it.defId);
    set.push(it);
  }
  while (set.length < TRACE.slots) set.push(null);
  const real = set.filter((x): x is ItemInstance => !!x);
  const attack = real.filter((x) => getItemDef(x.defId).kind === 'attack');
  const pool = attack.length ? attack : real;
  const unit = Math.max(1, pool.reduce((a, x) => a + basePower(x), 0) / Math.max(1, pool.length));
  const s: TraceState = {
    rng: new Rng(seed),
    set,
    unit,
    cells: [],
    made: 0,
    level: 1,
    enemyHp: 0,
    enemyMax: 0,
    heroHp: Math.round(unit * TRACE.heroHp),
    heroMax: Math.round(unit * TRACE.heroHp),
    shield: 0,
    clock: TRACE.enemyInterval,
    history: [],
    best: 0,
    over: false,
    relics: [],
    offer: null,
    counter: 0,
    rise: 0,
    wardLeft: 0,
    luckLeft: 0,
    rally: false,
    revived: false,
    ticks: 0,
    inputs: [],
    stats: {
      traces: 0,
      tracedPieces: 0,
      boostedTraces: 0,
      cascades: 0,
      techs: 0,
      traceDamage: 0,
      cascadeDamage: 0,
    },
  };
  s.enemyMax = enemyMaxAt(s, 1);
  s.enemyHp = s.enemyMax;
  for (let i = 0; i < TRACE.board.w * TRACE.board.h; i++) s.cells.push(roll(s));
  return s;
}

// ----- region mode -----

const GOBLIN = 'goblin';
/** A group that is the golden goblin alone */
const GOBLIN_GROUP = '*goblin';

function spawnFoe(r: RegionRun, defId: string, escort = false, elite: EliteId | null = null): Foe {
  const def = getEnemyDef(defId);
  const n = r.loop - 1;
  const el = elite ? ELITES[elite] : null;
  const maxHp = def.hp * r.region.power.hp * ipow(LOOP_SCALING.hp, n) * (el?.hp ?? 1);
  const interval = def.interval * (el?.interval ?? 1);
  return {
    id: r.made++,
    defId,
    hp: maxHp,
    maxHp,
    atk: def.atk * r.region.power.atk * ipow(LOOP_SCALING.atk, n) * (el?.atk ?? 1),
    interval,
    clock: interval * (def.boss ? 1 : 1 - r.rng.next() * FIELD.attackPhaseJitter),
    boss: def.boss,
    escort,
    enraged: false,
    loop: r.loop,
    elite,
    treasure: false,
    fleeLeft: 0,
    statuses: new Map(),
    poisonDps: 0,
    poisonLayers: 0,
    stun: 0,
    guardBroken: 0,
  };
}

/** A group, with one elite in it at most */
function spawnGroup(r: RegionRun, ids: readonly string[]): Foe[] {
  if (ids[0] === GOBLIN_GROUP) {
    const g = spawnFoe(r, GOBLIN);
    g.treasure = true;
    g.maxHp *= TREASURE.hpMult;
    g.hp = g.maxHp;
    g.fleeLeft = TREASURE.fleeSeconds;
    return [g];
  }
  const chance = Math.min(
    LUCK.eliteChanceMax,
    LUCK.eliteChance + LUCK.eliteChancePerLoop * (r.loop - 1),
  );
  const at = r.rng.next() < chance ? r.rng.int(ids.length) : -1;
  const kind =
    at >= 0
      ? r.rng.weighted(
          (Object.keys(ELITES) as EliteId[]).map((k) => [k, ELITES[k].weight] as [EliteId, number]),
        )
      : null;
  return ids.map((id, i) => spawnFoe(r, id, false, i === at ? kind : null));
}

function startLoop(r: RegionRun): void {
  const layout = rollLoop(r.region, r.loop, r.rng, r.bossId || undefined);
  r.groups = layout.groups.map((g) => g.enemies.slice());
  r.bossId = layout.bossId;
  r.bossCame = false;
  // Once per run, the lone goblin may take one group's place
  if (!r.goblinDone && r.groups.length && r.rng.next() < TREASURE.chance) {
    r.groups[r.rng.int(r.groups.length)] = [GOBLIN_GROUP];
    r.goblinDone = true;
  }
}

/** Bring on the next group, the boss after the last one, then the next loop */
function nextFoes(r: RegionRun): void {
  while (r.foes.length === 0) {
    const g = r.groups.shift();
    if (g) {
      r.foes = spawnGroup(r, g);
      r.groupSize = r.foes.length;
    } else if (!r.bossCame) {
      r.bossCame = true;
      const boss = spawnFoe(r, r.bossId);
      const def = getEnemyDef(r.bossId);
      // A summoner comes with its escorts already called
      const escorts =
        def.ability === 'summonEscorts' && def.escortId
          ? Array.from({ length: def.escortCount ?? 0 }, () => spawnFoe(r, def.escortId!, true))
          : [];
      r.foes = [...escorts, boss];
      r.groupSize = 0;
      r.summonClock = def.summonInterval ?? 0;
    } else {
      r.loop++;
      startLoop(r);
    }
  }
}

/** The same board against a region's real enemies, in the main game's numbers */
export function newRegionTrace(
  seed: number,
  picked: readonly ItemInstance[],
  regionId: string,
  hero: TraceHero,
): TraceState {
  const s = newTrace(seed, picked);
  const region =
    regionId === ENDLESS.id ? ENDLESS : (REGIONS.find((x) => x.id === regionId) ?? REGIONS[0]!);
  const r: RegionRun = {
    region,
    loop: 1,
    foes: [],
    groups: [],
    bossId: '',
    bossCame: false,
    rng: new Rng(seed * 7919 + 13),
    made: 0,
    timeLeft: hero.runTime + (hero.skills?.time ?? 0),
    attackMult: hero.attackMult * (1 + (hero.skills?.dmg ?? 0)),
    summonClock: 0,
    stopLeft: 0,
    goblinDone: !!hero.noGoblin,
    kills: 0,
    bosses: 0,
    gold: 0,
    drops: [],
    lootRng: new Rng(seed * 104729 + 71),
    artifacts: new Set(hero.ownedArtifacts ?? []),
    promised: !!hero.firstRun,
    groupSize: 0,
    sweeps: 0,
    timeGained: 0,
    maxTrace: 0,
    totalDamage: 0,
    noLoot: !!hero.noLoot,
    noItems: !!hero.noItems,
    noRelics: !!hero.noRelics,
  };
  startLoop(r);
  nextFoes(r);
  s.run = r;
  s.skills = hero.skills ?? {};
  s.heroMax = Math.round(hero.maxHp + sk(s, 'hp'));
  s.heroHp = s.heroMax;
  s.shield = s.heroMax * sk(s, 'startShield');
  if (sk(s, 'startRelic')) offerRelics(s);
  return s;
}

function viewOf(r: RegionRun, v: Omit<FoeView, 'loop' | 'front' | 'count'>): FoeView {
  const f = r.foes[0];
  return {
    loop: r.loop,
    front: f
      ? {
          defId: f.defId,
          hp: f.hp,
          maxHp: f.maxHp,
          boss: f.boss,
          elite: f.elite,
          treasure: f.treasure,
          statuses: [...f.statuses.keys()],
        }
      : null,
    count: r.foes.length,
    ...v,
  };
}

/** Take a beaten enemy off the field and count what it pays. True: it was the boss */
function killFoe(r: RegionRun, f: Foe): boolean {
  const at = r.foes.indexOf(f);
  if (at < 0) return false;
  r.foes.splice(at, 1);
  if (f.escort) return false;
  const def = getEnemyDef(f.defId);
  r.kills++;
  if (!r.noLoot)
    r.gold +=
      r.region.goldPerKill * (f.boss ? PROGRESS.bossGold : f.treasure ? TREASURE.goldKills : 1);
  // Drops, as the main game always rolled them: bosses, golden elites and the goblin surely drop,
  // and theirs are rare or better
  const roll = r.lootRng.next();
  const promised = r.promised && r.drops.length === 0;
  if (
    !r.noLoot &&
    (roll < def.dropRate * (f.boss ? 1 : r.region.loot.dropMult) ||
      f.elite === 'golden' ||
      f.treasure ||
      promised)
  ) {
    const count = f.boss
      ? LOOT.bossDrops
      : f.treasure
        ? TREASURE.drops
        : f.elite
          ? ELITES[f.elite].drops
          : 1;
    const good = f.boss || f.elite === 'golden' || f.treasure;
    for (let k = 0; k < count; k++) {
      let item = rollLoot(
        r.lootRng,
        f.loop,
        `drop-${r.drops.length}`,
        good,
        r.region.loot,
        promised,
        f.treasure && k === 0 ? 'epic' : undefined,
        r.artifacts,
      );
      // Origin stones have no place in this battle: roll again (a few times at most)
      for (let n = 0; n < 8 && getItemDef(item.defId).kind === 'origin'; n++)
        item = rollLoot(
          r.lootRng,
          f.loop,
          item.uid,
          good,
          r.region.loot,
          true,
          undefined,
          r.artifacts,
        );
      if (getItemDef(item.defId).kind === 'origin') continue;
      if (getItemDef(item.defId).artifact) r.artifacts.add(item.defId);
      r.drops.push(item);
    }
  }
  if (!f.boss) return false;
  r.bosses++;
  r.timeLeft += TIME_BONUS.boss;
  r.timeGained += TIME_BONUS.boss;
  // Its escorts leave with it
  r.foes = [];
  return true;
}

function setStatus(f: Foe, st: Status, more = 0): void {
  f.statuses.set(st, STATUS.duration + more);
  if (st === 'frozen') f.stun = Math.max(f.stun, STATUS.frozenSlowSeconds);
}

function guardStops(f: Foe, dmg: number): boolean {
  const def = getEnemyDef(f.defId);
  return (
    def.ability === 'damageThreshold' &&
    f.guardBroken <= 0 &&
    dmg < (def.threshold ?? BOSS.ironKnightThreshold)
  );
}

function hurt(f: Foe, dmg: number): void {
  f.hp -= dmg;
  const def = getEnemyDef(f.defId);
  if (def.ability === 'enrage' && !f.enraged && f.hp > 0 && f.hp < f.maxHp * BOSS.enrageAt) {
    f.enraged = true;
    f.interval *= BOSS.enrageInterval;
    f.atk *= BOSS.enrageAtk;
  }
}

/** After kills: bring on who comes next, and a boss's relics */
function settle(s: TraceState, r: RegionRun, bossKilled: boolean): void {
  if (r.foes.length === 0) nextFoes(r);
  if (!bossKilled) return;
  s.heroHp = Math.min(s.heroMax, s.heroHp + s.heroMax * sk(s, 'bossHeal'));
  r.timeLeft += sk(s, 'bossTime');
  offerRelics(s);
}

/**
 * A firing's damage against the group: the front enemy first, the rest carries on behind it.
 * Statuses count once per firing: each enemy it reaches is read once (a combo uses its status up),
 * and the weapon's own status goes on the enemy the firing stops at
 */
function hitFoes(s: TraceState, r: RegionRun, damage: number, weapon: ItemDef): FoeView {
  const element = weapon.element ?? 'physical';
  const killed: string[] = [];
  const combos: string[] = [];
  let blocked = false;
  let bossKilled = false;
  const G = TRACE.gear;
  const bossMult = (f: Foe) => (f.boss ? (weapon.bossMult ?? 1) : 1);
  let left = weapon.area === 'all' ? damage * G.all : damage;
  let sweepSize = r.foes.length === r.groupSize ? r.groupSize : 0;
  let dealt = 0;
  // Gear that reaches more than the front enemy: the others take their share first
  const share =
    weapon.area === 'all'
      ? G.all
      : weapon.area === 'sweep'
        ? G.sweep
        : weapon.area === 'splash'
          ? G.splash
          : 0;
  if (damage > 0 && share > 0)
    for (const o of weapon.area === 'all' ? r.foes.slice(1) : r.foes.slice(1, 2)) {
      if (!r.foes.includes(o)) continue;
      const eff =
        damage *
        share *
        (r.region.resist?.[element] ?? 1) *
        (getEnemyDef(o.defId).resist?.[element] ?? 1) *
        bossMult(o);
      if (!sk(s, 'pierceGuard') && guardStops(o, eff)) continue;
      dealt += Math.min(eff, o.hp);
      hurt(o, eff);
      if (o.hp <= 0) {
        killed.push(o.defId);
        if (killFoe(r, o)) bossKilled = true;
      } else if (weapon.applies && weapon.applies !== 'poison')
        setStatus(o, weapon.applies, sk(s, 'linger'));
    }
  let pierced = false;
  while (left > 0 && r.foes.length) {
    const f = r.foes[0]!;
    const def = getEnemyDef(f.defId);
    const combo = findCombo(weapon.element, f.statuses);
    const linger = sk(s, 'linger');
    const comboMult = combo
      ? combo.mult * (1 + sk(s, 'combo'))
      : f.statuses.size > 0
        ? STATUS.exposedMult
        : 1;
    if (combo) {
      f.statuses.delete(combo.status);
      combos.push(combo.label);
      if (combo.name === 'purify')
        s.heroHp = Math.min(
          s.heroMax,
          s.heroHp + s.heroMax * LIGHT_DARK.purifyHeal * (1 + sk(s, 'purify')),
        );
      else if (combo.name === 'seal')
        f.stun = Math.max(f.stun, LIGHT_DARK.sealSeconds + sk(s, 'seal'));
      else if (combo.name === 'shatter' && def.ability === 'damageThreshold')
        f.guardBroken = BOSS.guardBreakSeconds;
    }
    const mult =
      (r.region.resist?.[element] ?? 1) * (def.resist?.[element] ?? 1) * comboMult * bossMult(f);
    const eff = left * mult;
    if (!sk(s, 'pierceGuard') && guardStops(f, eff)) {
      blocked = true;
      break;
    }
    // 大感電: a share of a shock also reaches everyone else in the group
    if (combo?.name === 'shock' && sk(s, 'shock') > 0)
      for (const o of r.foes.slice(1)) {
        hurt(o, Math.min(eff, f.hp) * sk(s, 'shock'));
        if (o.hp <= 0) {
          killed.push(o.defId);
          if (killFoe(r, o)) bossKilled = true;
        }
      }
    if (eff < f.hp) {
      dealt += eff;
      hurt(f, eff);
      left = 0;
      if (weapon.applies) {
        setStatus(f, weapon.applies, linger);
        if (weapon.applies === 'frozen') f.stun += sk(s, 'freeze');
        if (weapon.applies === 'poison') {
          f.poisonDps = Math.max(f.poisonDps, eff * POISON.dpsRatio * (1 + sk(s, 'poison')));
          f.poisonLayers = Math.max(1, f.poisonLayers);
        }
      }
      if (weapon.appliesAll)
        for (const st of ['wet', 'oil', 'frozen'] as const) setStatus(f, st, linger);
      // Wind on a poisoned enemy: one more layer, or the burst when it is full
      const until = f.statuses.get('poison');
      if (element === 'wind' && until !== undefined && f.poisonDps > 0) {
        if (f.poisonLayers < POISON.maxLayers) {
          f.poisonLayers++;
          setStatus(f, 'poison', linger);
        } else {
          hurt(f, f.poisonDps * f.poisonLayers * until * POISON.burstMult);
          f.statuses.delete('poison');
          f.poisonDps = 0;
          f.poisonLayers = 0;
          combos.push(POISON.burstLabel);
          if (f.hp <= 0) {
            killed.push(f.defId);
            if (killFoe(r, f)) bossKilled = true;
          }
        }
      }
      break;
    }
    left -= f.hp / mult;
    dealt += f.hp;
    // Piercing gear: what goes on past the first kill is worth more
    if (!pierced) {
      pierced = true;
      left *= G.pierce[weapon.pierce ?? 0] ?? 1;
    }
    killed.push(f.defId);
    if (killFoe(r, f)) bossKilled = true;
    // 延焼: what is left goes on into the next group (never past a boss)
    if (r.foes.length === 0 && !bossKilled && left > 0 && sk(s, 'carry')) {
      if (sweepSize > 1 && killed.length >= sweepSize) {
        r.sweeps++;
        r.timeLeft += TIME_BONUS.sweep;
        r.timeGained += TIME_BONUS.sweep;
      }
      sweepSize = 0;
      nextFoes(r);
    }
  }
  r.totalDamage += dealt;
  // 一網打尽: a whole group beaten by one firing gives time (not the boss, not the lone goblin)
  if (!bossKilled && sweepSize > 1 && killed.length >= sweepSize && r.foes.length === 0) {
    r.sweeps++;
    r.timeLeft += TIME_BONUS.sweep;
    r.timeGained += TIME_BONUS.sweep;
  }
  // Without 延焼, the next group only comes once this one is gone: the rest of the firing is lost
  settle(s, r, bossKilled);
  return viewOf(r, { killed, combos, blocked, bossKilled });
}

/** Use a consumable's effect. False: this battle has no use for it (or nothing to use it on) */
export function traceConsume(s: TraceState, effect: ConsumableEffect): boolean {
  if (!consume(s, effect)) return false;
  s.inputs.push({ t: s.ticks, k: 'use', effect });
  return true;
}

function consume(s: TraceState, effect: ConsumableEffect): boolean {
  const r = s.run;
  if (!r || r.noItems || s.over || s.offer) return false;
  switch (effect) {
    case 'heal':
      s.heroHp = Math.min(s.heroMax, s.heroHp + CONSUMABLE.healAmount);
      return true;
    case 'addTime':
      r.timeLeft += CONSUMABLE.timeSandSeconds;
      return true;
    case 'timeStop':
      r.stopLeft = CONSUMABLE.timeStopDuration;
      return true;
    case 'oilAll':
    case 'wetAll':
      for (const f of r.foes) setStatus(f, effect === 'oilAll' ? 'oil' : 'wet');
      return true;
    case 'bombAll': {
      const dmg = CONSUMABLE.bombDamage * r.attackMult;
      let bossKilled = false;
      for (const f of r.foes.slice()) {
        if (!r.foes.includes(f) || guardStops(f, dmg)) continue;
        hurt(f, dmg);
        if (f.hp <= 0 && killFoe(r, f)) bossKilled = true;
      }
      settle(s, r, bossKilled);
      return true;
    }
    case 'rally':
      if (s.rally) return false;
      s.rally = true;
      return true;
    case 'critUp':
      s.luckLeft = TRACE.gear.luck;
      return true;
    default:
      return false;
  }
}

/**
 * Pick the run up after the hero fell (the reward of an ad): once a run, full HP and `seconds`
 * more. Never in a ranked run. False: nothing to pick up
 */
export function traceRevive(s: TraceState, seconds: number): boolean {
  const r = s.run;
  if (!r || !s.over || r.reason !== 'dead' || s.revived || r.noItems) return false;
  s.revived = true;
  s.over = false;
  delete r.reason;
  s.heroHp = s.heroMax;
  r.timeLeft += seconds;
  s.inputs.push({ t: s.ticks, k: 'revive' });
  return true;
}

/** Enemies that reach the hero: the front two, and the back row */
function attackers(r: RegionRun): Foe[] {
  return r.foes.filter((f, i) => i < FIELD.rowsPerColumn || getEnemyDef(f.defId).backRow);
}

function regionTick(s: TraceState, r: RegionRun, dt: number): EnemyHit[] {
  const out: EnemyHit[] = [];
  // Stopped time: nothing moves, the timer included
  const stopped = Math.min(r.stopLeft, dt);
  r.stopLeft -= stopped;
  dt -= stopped;
  if (dt <= 0) return out;
  s.wardLeft = Math.max(0, s.wardLeft - dt);
  s.luckLeft = Math.max(0, s.luckLeft - dt);
  r.timeLeft -= dt;
  if (r.timeLeft <= 0) {
    r.timeLeft = 0;
    r.reason = 'timeout';
    s.over = true;
    return out;
  }
  const boss = r.foes.find((f) => f.boss);
  if (boss) {
    const def = getEnemyDef(boss.defId);
    if (def.ability === 'regen')
      boss.hp = Math.min(boss.maxHp, boss.hp + boss.maxHp * BOSS.regenPerSec * dt);
    if (def.ability === 'summonEscorts' && def.escortId) {
      r.summonClock -= dt;
      if (r.summonClock <= 0) {
        r.summonClock += def.summonInterval ?? 5;
        if (r.foes.filter((f) => f.escort).length < (def.escortCount ?? 0))
          r.foes.unshift(spawnFoe(r, def.escortId, true));
      }
    }
  }
  // Statuses run down; poison bites; the goblin's patience runs out
  let bossKilled = false;
  for (const f of r.foes.slice()) {
    if (!r.foes.includes(f)) continue;
    if (f.poisonDps > 0 && f.statuses.has('poison')) hurt(f, f.poisonDps * f.poisonLayers * dt);
    for (const [st, left] of f.statuses) {
      if (left > dt) f.statuses.set(st, left - dt);
      else {
        f.statuses.delete(st);
        if (st === 'poison') {
          f.poisonDps = 0;
          f.poisonLayers = 0;
        }
      }
    }
    f.guardBroken = Math.max(0, f.guardBroken - dt);
    if (f.hp <= 0) {
      if (killFoe(r, f)) bossKilled = true;
    } else if (f.treasure) {
      f.fleeLeft -= dt;
      if (f.fleeLeft <= 0) r.foes.splice(r.foes.indexOf(f), 1);
    }
  }
  settle(s, r, bossKilled);
  if (s.offer) return out;
  for (const f of attackers(r)) {
    if (f.stun > 0) {
      f.stun -= dt;
      continue;
    }
    f.clock -= dt;
    while (f.clock <= 0 && !s.over) {
      f.clock += f.interval;
      const damage = Math.round(
        f.atk * (f.statuses.has('bound') ? 1 - LIGHT_DARK.boundAtkDown : 1) * (1 - sk(s, 'taken')),
      );
      const blocked = Math.min(s.shield, damage);
      if (s.wardLeft <= 0) s.shield -= blocked;
      s.heroHp = Math.max(0, s.heroHp - (damage - blocked));
      s.counter = Math.min(s.heroMax * TRACE.gear.counterCap, s.counter + damage);
      out.push({ damage, blocked, from: f.defId });
      if (s.heroHp <= 0) {
        s.over = true;
        r.reason = 'dead';
      }
    }
  }
  return out;
}

function offerRelics(s: TraceState): void {
  if (s.run?.noRelics) return;
  if (s.relics.length >= TRACE.relic.max + sk(s, 'relicMax')) return;
  const pool = TRACE_RELICS.filter((id) => !s.relics.includes(id));
  const offer: RelicId[] = [];
  while (pool.length && offer.length < TRACE.relic.offer + sk(s, 'relicOffer'))
    offer.push(pool.splice(s.rng.int(pool.length), 1)[0]!);
  if (offer.length) s.offer = offer;
}

function neighbor(cell: number, dir: Dir): number {
  const { w, h } = TRACE.board;
  const x = (cell % w) + STEP[dir][0];
  const y = Math.floor(cell / w) + STEP[dir][1];
  return x < 0 || y < 0 || x >= w || y >= h ? -1 : y * w + x;
}

const DIRS: readonly Dir[] = ['up', 'right', 'down', 'left'];

export function adjacent(a: number, b: number): boolean {
  const { w } = TRACE.board;
  const dx = Math.abs((a % w) - (b % w));
  const dy = Math.abs(Math.floor(a / w) - Math.floor(b / w));
  return a !== b && dx <= 1 && dy <= 1 && (TRACE.diagonal || dx + dy === 1);
}

/** Whether the next cell may join the path: beside its end, the same weapon, not yet in it */
export function canExtend(s: TraceState, path: readonly number[], cell: number): boolean {
  const p = s.cells[cell];
  if (!p || p.slot < 0 || path.includes(cell)) return false;
  if (path.length === 0) return true;
  const last = path[path.length - 1]!;
  return adjacent(last, cell) && s.cells[last]!.slot === p.slot;
}

export function validPath(s: TraceState, path: readonly number[]): boolean {
  if (s.over || s.offer || path.length === 0) return false;
  for (let i = 0; i < path.length; i++) if (!canExtend(s, path.slice(0, i), path[i]!)) return false;
  return true;
}

/** The boost a fired weapon leaves on the pieces its arrows point at */
export function boostOf(it: ItemInstance): Boost {
  const d = getItemDef(it.defId);
  const power = basePower(it);
  if (d.kind === 'defense') return { kind: 'guard', value: power * TRACE.boostShare };
  if (!d.element || d.element === 'physical' || d.element === 'blunt')
    return { kind: 'power', value: TRACE.boostShare };
  return { kind: 'element', element: d.element, value: power * TRACE.boostShare };
}

/** Fire the cells in order as one wave, then fall and refill. Mutates the state */
function fire(
  s: TraceState,
  kind: 'trace' | 'cascade',
  cells: readonly number[],
  fresh: Set<number>,
): TraceWave {
  const item = pieceItem(s, s.cells[cells[0]!]!)!;
  const defId = item.defId;
  const guardGear = getItemDef(defId).kind === 'defense';
  // The hero's attack upgrades count for attack gear only, as in the main game
  const wdef = getItemDef(defId);
  const arm = guardGear ? -1 : skillArmOf(wdef.element, wdef.applies === 'poison');
  const power =
    basePower(item) *
    (guardGear
      ? 1 + sk(s, 'guardGear')
      : (s.run?.attackMult ?? 1) * (arm >= 0 ? 1 + sk(s, `arm${arm}` as SkillFxKey) : 1));
  const G = TRACE.gear;
  // 双剣 strikes twice: its pieces count double for what a long trace earns, and start a step ahead
  const twice = (wdef.hits ?? 1) - 1;
  const len = cells.length * (1 + twice);
  const weight = gearWeight(wdef);
  const again = kind === 'trace' && s.lastTraced === defId;
  if (kind === 'trace') s.lastTraced = defId;

  // Techniques: the weapons of the last three traces. A cascade can finish one but never breaks one
  let tech: TechniqueDef | undefined;
  if (kind === 'trace') {
    s.history.push(defId);
    tech = matchTechnique(s.history);
    s.history = tech ? [] : s.history.slice(-2);
  } else {
    tech = matchTechnique([...s.history, defId]);
    if (tech) s.history = [];
  }
  const all =
    (kind === 'cascade' ? TRACE.cascadeMult * (1 + sk(s, 'cascade')) : 1) *
    (kind === 'trace' && len >= TRACE.relic.fistMin ? 1 + sk(s, 'long') : 1) *
    (kind === 'trace' && len <= 2 ? 1 + sk(s, 'short') : 1) *
    (weight === 'heavy' ? (len >= G.heavyMin ? G.heavyLong : G.heavyShort) : 1) *
    (1 + s.rise * G.rise) *
    (again ? 1 + sk(s, 'repeat') : 1) *
    (tech ? TECHNIQUE_MULT + sk(s, 'finisher') : 1);

  // Relics pay for how the path was traced
  const R = TRACE.relic;
  const paid = new Set<RelicId>();
  const has = (id: RelicId) => s.relics.includes(id);
  const traced = kind === 'trace';
  const long = traced && has('fist') && len >= R.fistMin;
  if (long) paid.add('fist');
  const { w: bw } = TRACE.board;

  const hits: TraceHit[] = [];
  let boosted = false;
  cells.forEach((cell, i) => {
    const p = s.cells[cell]!;
    let step = ipow(TRACE.growth, i + twice) * all * (long ? R.fist : 1);
    if (traced && i > 0) {
      const prev = cells[i - 1]!;
      if (prev % bw !== cell % bw && Math.floor(prev / bw) !== Math.floor(cell / bw)) {
        step *= 1 + sk(s, 'diag');
        if (wdef.critBonus) step *= G.holyDiag;
        if (has('eye')) {
          step *= R.eye;
          paid.add('eye');
        }
      }
    }
    if (traced && has('bell') && i === cells.length - 1) {
      step *= 2;
      paid.add('bell');
    }
    let more = 1;
    let add = 0;
    let guardAdd = 0;
    for (const b of p.boosts) {
      boosted = true;
      if (b.kind === 'power') more += b.value;
      else if (b.kind === 'element') add += b.value;
      else guardAdd += b.value;
    }
    const own = power * more * step;
    hits.push({
      cell,
      id: p.id,
      damage: Math.round((guardGear ? 0 : own) + add * step),
      guard: Math.round((guardGear ? own : 0) + guardAdd * step),
    });
  });
  // カウンターシールド gives back what the hero took since it last fired
  if (wdef.counter && s.counter > 0) {
    hits[hits.length - 1]!.damage += Math.round(s.counter * wdef.counter);
    s.counter = 0;
  }
  const damage = hits.reduce((a, h) => a + h.damage, 0);
  let guard = hits.reduce((a, h) => a + h.guard, 0);
  if (!traced && has('ward')) {
    guard += Math.round(s.unit * R.ward);
    paid.add('ward');
  }
  let heal = 0;
  if (traced && has('fang') && len >= R.fangMin && damage > 0) {
    heal = Math.min(s.heroMax - s.heroHp, Math.round(damage * R.fang));
    s.heroHp += heal;
    paid.add('fang');
  }
  if (wdef.lifesteal && damage > 0) {
    const more = Math.min(s.heroMax - s.heroHp, Math.round(damage * wdef.lifesteal));
    s.heroHp += more;
    heal += more;
  }
  if (wdef.guardAll) s.wardLeft = G.ward;
  if (kind === 'cascade' && s.set.some((it) => it && getItemDef(it.defId).riseTo))
    s.rise = Math.min(G.riseMax, s.rise + 1);
  if (traced && weight === 'light') {
    if (s.run) s.run.stopLeft = Math.max(s.run.stopLeft, G.lightStop);
    else s.clock += G.lightStop;
  }

  // Arrows: a boost on each piece pointed at that stays on the board
  const gone = new Set(cells);
  const boosts: TraceWave['boosts'] = [];
  for (const cell of cells) {
    for (const dir of item.exits) {
      const to = neighbor(cell, dir);
      if (to < 0 || gone.has(to)) continue;
      const target = s.cells[to]!;
      if (target.slot < 0 || target.boosts.length >= TRACE.boostMax) continue;
      const boost = boostOf(item);
      target.boosts.push(boost);
      boosts.push({ from: cell, to, id: target.id, boost });
    }
  }

  // × pieces beside a fired piece leave with it
  const blocks: TraceWave['blocks'] = [];
  for (const cell of cells)
    for (const dir of DIRS) {
      const n = neighbor(cell, dir);
      if (n >= 0 && !gone.has(n) && s.cells[n]!.slot < 0) {
        gone.add(n);
        blocks.push({ cell: n, id: s.cells[n]!.id });
      }
    }

  // Fall and refill, column by column
  const { w, h } = TRACE.board;
  const next: TracePiece[] = new Array(w * h);
  const born = new Set<number>();
  for (let x = 0; x < w; x++) {
    const kept: TracePiece[] = [];
    for (let y = h - 1; y >= 0; y--) if (!gone.has(y * w + x)) kept.push(s.cells[y * w + x]!);
    for (let i = 0; i < h; i++) {
      const cell = (h - 1 - i) * w + x;
      let p = kept[i];
      if (!p) {
        p = roll(s);
        born.add(p.id);
        fresh.add(p.id);
      } else if (TRACE.cascadeMoved && s.cells[cell] !== p) fresh.add(p.id);
      next[cell] = p;
    }
  }
  s.cells = next;

  // The numbers
  s.shield = Math.min(s.heroMax * (TRACE.shieldCap + sk(s, 'shieldCap')), s.shield + guard);
  s.best = Math.max(s.best, damage);
  let kills = 0;
  let foes: FoeView | undefined;
  if (s.run) {
    foes = hitFoes(s, s.run, damage, getItemDef(defId));
    kills = foes.killed.length;
  } else {
    s.enemyHp -= damage;
    if (s.enemyHp <= 0) {
      kills = 1;
      s.level++;
      s.enemyMax = enemyMaxAt(s, s.level);
      s.enemyHp = s.enemyMax;
      s.clock = TRACE.enemyInterval;
      if ((s.level - 1) % R.every === 0) offerRelics(s);
    }
  }
  if (kind === 'trace') {
    s.stats.traces++;
    s.stats.tracedPieces += cells.length;
    if (s.run) s.run.maxTrace = Math.max(s.run.maxTrace, cells.length);
    if (boosted) s.stats.boostedTraces++;
    s.stats.traceDamage += damage;
  } else {
    s.stats.cascades++;
    s.stats.cascadeDamage += damage;
  }
  if (tech) s.stats.techs++;

  return {
    kind,
    defId,
    hits,
    damage,
    guard,
    ...(tech ? { tech: tech.id } : {}),
    heal,
    relics: [...paid],
    boosts,
    blocks,
    after: s.cells.map((p, cell) => ({ id: p.id, cell, fresh: born.has(p.id), slot: p.slot })),
    kills,
    enemyHp: s.enemyHp,
    enemyMax: s.enemyMax,
    level: s.level,
    ...(foes ? { foes } : {}),
  };
}

/** The connected group of the same weapon around a cell, in reading order */
export function groupAt(s: TraceState, cell: number): number[] {
  const slot = s.cells[cell]!.slot;
  if (slot < 0) return [];
  const seen = new Set([cell]);
  const todo = [cell];
  while (todo.length) {
    const c = todo.pop()!;
    for (const d of DIRS) {
      const n = neighbor(c, d);
      if (n >= 0 && !seen.has(n) && s.cells[n]!.slot === slot) {
        seen.add(n);
        todo.push(n);
      }
    }
  }
  return [...seen].sort((a, b) => a - b);
}

/** The biggest group that holds a newly fallen piece and is big enough to fire by itself */
function cascadeGroup(s: TraceState, fresh: ReadonlySet<number>): number[] | null {
  let best: number[] | null = null;
  const done = new Set<number>();
  s.cells.forEach((p, cell) => {
    if (!fresh.has(p.id) || done.has(cell)) return;
    const g = groupAt(s, cell);
    for (const c of g) done.add(c);
    const min = TRACE.cascadeMin - (sk(s, 'crumble') ? 1 : 0);
    if (g.length >= min && (!best || g.length > best.length)) best = g;
  });
  return best;
}

/** Trace a path: it fires, then every group a new piece completes fires. Null: not a valid path */
export function traceFire(s: TraceState, path: readonly number[]): TraceWave[] | null {
  if (!validPath(s, path)) return null;
  s.inputs.push({ t: s.ticks, k: 'fire', path: path.slice() });
  const fresh = new Set<number>();
  let cells = path;
  if (s.rally) {
    // 号令の角笛: every other piece of the weapon on the board joins, in reading order
    s.rally = false;
    const slot = s.cells[path[0]!]!.slot;
    const on = new Set(path);
    cells = [
      ...path,
      ...s.cells.map((p, c) => (p.slot === slot && !on.has(c) ? c : -1)).filter((c) => c >= 0),
    ];
  }
  const waves = [fire(s, 'trace', cells, fresh)];
  while (waves.length < TRACE.maxWaves) {
    const g = cascadeGroup(s, fresh);
    if (!g) break;
    waves.push(fire(s, 'cascade', g, fresh));
  }
  return waves;
}

/** Answer the offer: take one of its relics, or null to pass. False: nothing on offer / not in it */
export function takeRelic(s: TraceState, id: RelicId | null): boolean {
  if (!s.offer || (id && !s.offer.includes(id))) return false;
  if (id) s.relics.push(id);
  s.offer = null;
  s.inputs.push({ t: s.ticks, k: 'relic', id });
  return true;
}

/** Leave the run with what it has earned. False: no run to leave */
export function traceRetreat(s: TraceState): boolean {
  if (!s.run || s.over) return false;
  s.over = true;
  s.run.reason = 'retreat';
  s.inputs.push({ t: s.ticks, k: 'retreat' });
  return true;
}

export interface EnemyHit {
  damage: number;
  /** The part the shield took */
  blocked: number;
  /** Region mode: who hit */
  from?: string;
}

/**
 * One tick of the clock (the scene runs none while a firing plays; none run while an offer waits).
 * Returns the enemies' hits of this tick
 */
export function traceStep(s: TraceState): EnemyHit[] {
  const out: EnemyHit[] = [];
  if (s.over || s.offer) return out;
  s.ticks++;
  if (s.run) return regionTick(s, s.run, TRACE_TICK);
  s.clock -= TRACE_TICK;
  while (s.clock <= 0 && !s.over) {
    s.clock += TRACE.enemyInterval;
    const damage = enemyAttack(s);
    const blocked = Math.min(s.shield, damage);
    s.shield -= blocked;
    s.heroHp = Math.max(0, s.heroHp - (damage - blocked));
    out.push({ damage, blocked });
    if (s.heroHp <= 0) s.over = true;
  }
  return out;
}

/** Run the clock for about this many seconds, in whole ticks (bots and tests) */
export function traceTick(s: TraceState, dt: number): EnemyHit[] {
  const out: EnemyHit[] = [];
  for (let n = Math.round(dt / TRACE_TICK); n > 0 && !s.over && !s.offer; n--)
    out.push(...traceStep(s));
  return out;
}

/** What a run starts from: with the inputs, enough to play it again */
export interface TraceRunConfig {
  seed: number;
  set: ItemInstance[];
  regionId: string;
  hero: TraceHero;
}

export const TRACE_REPLAY = {
  /** A replay never runs longer than this many ticks (an hour of clock) */
  maxTicks: 60 * 60 * 60,
  maxInputs: 4000,
} as const;

/**
 * Play a run again from its inputs. Null: the inputs do not fit the run (out of order, not valid
 * when they came, or the run was still going after the last one and never ended)
 */
export function replayTrace(cfg: TraceRunConfig, inputs: readonly TraceInput[]): TraceState | null {
  if (inputs.length > TRACE_REPLAY.maxInputs) return null;
  const s = newRegionTrace(cfg.seed, cfg.set, cfg.regionId, cfg.hero);
  for (const inp of inputs) {
    if (!Number.isInteger(inp.t) || inp.t < s.ticks || inp.t > TRACE_REPLAY.maxTicks) return null;
    while (s.ticks < inp.t) {
      if (s.over || s.offer) return null;
      traceStep(s);
    }
    // The hero fell on this very tick: only picking the run up may follow
    if (s.over && inp.k !== 'revive') return null;
    const ok =
      inp.k === 'revive'
        ? traceRevive(s, MONETIZE.reviveSeconds)
        : inp.k === 'fire'
          ? traceFire(s, inp.path) !== null
          : inp.k === 'relic'
            ? takeRelic(s, inp.id)
            : inp.k === 'use'
              ? traceConsume(s, inp.effect)
              : traceRetreat(s);
    if (!ok) return null;
  }
  // After the last input the clock runs out by itself (or the hero falls)
  while (!s.over) {
    if (s.offer || s.ticks > TRACE_REPLAY.maxTicks) return null;
    traceStep(s);
  }
  return s;
}

/** The longest path from each cell's group (a bot's and the hint's move). Small boards only */
export function longestPath(s: TraceState): number[] {
  let best: number[] = [];
  let budget = 20000;
  const walk = (path: number[]) => {
    if (path.length > best.length) best = path.slice();
    if (budget-- <= 0) return;
    const last = path[path.length - 1]!;
    for (let n = 0; n < s.cells.length; n++) {
      if (adjacent(last, n) && canExtend(s, path, n)) {
        path.push(n);
        walk(path);
        path.pop();
      }
    }
  };
  for (let c = 0; c < s.cells.length; c++) if (s.cells[c]!.slot >= 0) walk([c]);
  return best;
}
