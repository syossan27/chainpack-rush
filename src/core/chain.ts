// planChain / simulateChain: 配置から連鎖の順番・段数・倍率・時間・防御値を決める（仕様書 第5章）
import { ipow } from './rng';
import { itemBonus } from './bonus';
import { callMult } from './calls';
import { footprints, portCell, shapePower } from './shapes';
import { awakenMult } from './awaken';
import { TECHNIQUES } from '../data/techniques';
import { CHAIN, CHAIN_RULES, RARITY, STACK, type ChainRules } from '../config/balance';
import { getItemDef } from '../data/items';
import type {
  ChainPlan,
  ChainStep,
  Dir,
  ItemDef,
  ItemInstance,
  LineBoost,
  LineEffect,
  Loadout,
} from './types';
import { DIRS } from './types';
import { cellRings } from './stack';
import { boardPosMult } from './boards';
import { getBoard } from '../data/boards';

const DIR_DELTA: Record<Dir, readonly [number, number]> = {
  up: [0, -1],
  right: [1, 0],
  down: [0, 1],
  left: [-1, 0],
};

/** 時間は整数ミリ秒で扱い、浮動小数の誤差で同時判定がぶれないようにする */
const MS = 1000;

/**
 * The chain multiplier at a step. ×1.2 per step up to step 6, then no cap: it keeps growing as
 * (step / 6)^0.5. `riseTo` (循環の環): ×1.2 per step until that value, then the same kind of
 * growth from the step that reached it
 */
export function chainMultiplier(step: number, riseTo?: number): number {
  const n = Math.max(1, step);
  const base = CHAIN.multBase;
  let knee: number = CHAIN.riseSteps;
  let top = ipow(base, knee - 1);
  if (riseTo !== undefined) {
    knee = 1;
    while (ipow(base, knee - 1) < riseTo) knee++;
    top = riseTo;
  }
  if (n < knee) return ipow(base, n - 1);
  // sqrt, not Math.pow: pow's last digit can differ between engines, and records are replayed
  return top * Math.sqrt(n / knee);
}

/**
 * Pieces that count toward the wait after a chain (and the guard): every item except origin
 * stones. On a stacked board a cell counts once, however many items it holds
 */
export function firedPieces(
  steps: readonly ChainStep[],
  isOrigin: (uid: string) => boolean,
): number {
  let pieces = 0;
  // Stacked board: the cells where something other than an origin stone rang, each once
  const cells = new Set<number>();
  for (const s of steps) {
    // A ring repeated by 残響の起点石 is its cell again, not a new piece
    if (isOrigin(s.uid) || s.echo) continue;
    if (s.ring === undefined) pieces++;
    else cells.add(s.cell);
  }
  return pieces + cells.size;
}

/**
 * The wait before the next chain as a share of a full gauge: the pieces that rang ÷ atbRefSteps,
 * kept within the rules' bounds, shortened by the origin's 速攻 (%). Battle and estimates share it
 */
export function waitFactor(
  pieces: number,
  quickPct: number,
  rules: ChainRules = CHAIN_RULES,
): number {
  const f = Math.min(rules.atbMaxFactor, Math.max(rules.atbMinFactor, pieces / rules.atbRefSteps));
  return f * (1 - quickPct / 100);
}

/** How much shorter the wait after a firing is: the largest bonus among its origins (%) */
export function originBonus(
  originUids: readonly string[],
  items: ReadonlyMap<string, ItemInstance>,
): number {
  return Math.max(
    0,
    ...originUids.map((u) => {
      const o = items.get(u);
      return o ? itemBonus(o) : 0;
    }),
  );
}

/** 起点石の種類: 線に乗った起点の効果（同じ種類の起点石は1回だけ） */
export function lineEffects(
  items: ReadonlyMap<string, ItemInstance>,
  originUids: readonly string[],
): LineEffect[] {
  const seen = new Set<string>();
  const out: LineEffect[] = [];
  for (const u of originUids) {
    const it = items.get(u);
    if (!it || seen.has(it.defId)) continue;
    seen.add(it.defId);
    const line = getItemDef(it.defId).line;
    if (line) out.push(line);
  }
  return out;
}

/** A chain's guard under its origin stones (盾の起点石): the guard lasts `guardCells` cells longer */
export function flowRules(fx: readonly LineEffect[], rules: ChainRules): { guardSteps: number } {
  return { guardSteps: fx.reduce((n, e) => n + (e.guardCells ?? 0), rules.guardSteps) };
}

/** 次の装備へ伝わるまでの時間（ミリ秒）。速の起点石・重い起点石で変わる */
function relayMs(def: ItemDef, fx: readonly LineEffect[]): number {
  const sec = fx.reduce((t, e) => t + (e.relay ?? 0), def.relayDelay ?? CHAIN.relayDelay);
  return Math.round(Math.max(CHAIN.minRelay, sec) * MS);
}

/** Where a ring sits in the chain, for the origin stones that depend on it */
export interface FlowPos {
  /** The cell's place among the cells that started ringing (1 = first; origin cells not counted) */
  cellOrder: number;
  /** Cells from the origin to this cell along the chain (the origin's neighbour is 1) */
  dist: number;
}

/** 線の効果を、この装備についての掛け算にまとめる。効果がなければ undefined */
export function lineBoost(
  def: ItemDef,
  fx: readonly LineEffect[],
  pos: FlowPos,
): LineBoost | undefined {
  if (def.kind !== 'attack') return undefined;
  let damage = 1;
  for (const e of fx) {
    damage *= 1 + (e.damage ?? 0) / 100;
    if (e.lead && pos.cellOrder <= e.lead.cells) damage *= 1 + e.lead.damage / 100;
    if (e.far) damage *= 1 + (e.far / 100) * pos.dist;
  }
  return damage === 1 ? undefined : { damage };
}

/** 防御装備が連鎖で通ったときの防御値 */
export function defenseValue(inst: ItemInstance): number {
  return (
    (getItemDef(inst.defId).defense ?? 0) *
    RARITY[inst.rarity].mult *
    (1 + itemBonus(inst) / 100) *
    shapePower(inst) *
    awakenMult(inst)
  );
}

export function neighborCell(loadout: Loadout, cell: number, dir: Dir): number | null {
  const x = cell % loadout.width;
  const y = Math.floor(cell / loadout.width);
  const [dx, dy] = DIR_DELTA[dir];
  const nx = x + dx;
  const ny = y + dy;
  if (nx < 0 || ny < 0 || nx >= loadout.width || ny >= loadout.height) return null;
  return ny * loadout.width + nx;
}

/**
 * 起点から連鎖を展開する。
 * - 出口の先のマスへ relayDelay 後に伝わる（入り口の制約なし）
 * - 1回の連鎖で各アイテムは1回だけ発動。先に届いた枝が優先、同時なら上→右→下→左
 * - 攻撃装備で段数+1、防御装備は通すが数えない
 * - 起点同士がつながっている場合、後ろの起点は「通すだけ」のマスとして扱う
 * - Origins fire one at a time; each route counts its own steps
 */
export function planChain(
  loadout: Loadout,
  items: ReadonlyMap<string, ItemInstance>,
  originUid: string,
): ChainPlan {
  if (loadout.cells.indexOf(originUid) < 0)
    return {
      originUid,
      originUids: [originUid],
      steps: [],
      duration: 0,
      defenseGain: 0,
      maxStep: 0,
    };
  return spread(loadout, items, originUid);
}

/** その段がどの起点の線か（発火した起点） */
export function lineOrigin(plan: ChainPlan, index: number): string {
  let i = index;
  while (plan.steps[i]!.parentIndex >= 0) i = plan.steps[i]!.parentIndex;
  return plan.steps[i]!.uid;
}

interface Pending {
  tMs: number;
  seq: number;
  cell: number;
  parentIndex: number;
  branch: number;
}

/** One origin's chain */
function spread(
  loadout: Loadout,
  items: ReadonlyMap<string, ItemInstance>,
  originUid: string,
): ChainPlan {
  const steps: ChainStep[] = [];
  const lines: string[][] = []; // origin stones on the line up to each step
  const counts: number[] = []; // 各ステップ時点の段数（子へ渡す数）
  const dists: number[] = []; // cells from the origin to each step's cell
  let cellOrder = 0; // cells that started ringing so far (origin cells not counted)
  const visited = new Set<number>();
  const queue: Pending[] = [];
  let seq = 0;
  let nextBranch = 0;
  let defenseGain = 0;
  let lastMs = 0;
  let maxStep = 0;
  // Origin stone effects for each set of stones on the line (same set → same effects)
  const fxCache = new Map<string, LineEffect[]>();
  const effectsOf = (ls: readonly string[]): LineEffect[] => {
    const key = ls.join(',');
    let fx = fxCache.get(key);
    if (!fx) {
      fx = lineEffects(items, ls);
      fxCache.set(key, fx);
    }
    return fx;
  };

  // Pieces with a shape: a piece on several cells rings once; each arrow leaves its port cell
  const foot = footprints(loadout);
  const cellsOf = (uid: string, cell: number): number[] => foot?.get(uid) ?? [cell];

  const expand = (index: number, tMs: number): void => {
    const s = steps[index]!;
    const inst = items.get(s.uid);
    if (!inst) return;
    const def = getItemDef(inst.defId);
    const delayMs = relayMs(def, effectsOf(lines[index]!));
    const targets: number[] = [];
    const from = cellsOf(s.uid, s.cell);
    for (const dir of DIRS.filter((d) => inst.exits.includes(d))) {
      const c = from.length > 1 ? portCell(inst, from, dir) : s.cell;
      const n = neighborCell(loadout, c, dir);
      if (n !== null && !from.includes(n) && !targets.includes(n)) targets.push(n);
    }
    let first = true;
    for (const n of targets) {
      const uid = loadout.cells[n];
      if (!uid || !items.has(uid)) continue;
      const branch = first ? s.branch : nextBranch++;
      first = false;
      queue.push({ tMs: tMs + delayMs, seq: seq++, cell: n, parentIndex: index, branch });
    }
  };

  const originCell = loadout.cells.indexOf(originUid);
  for (const c of cellsOf(originUid, originCell)) visited.add(c);
  steps.push({
    t: 0,
    uid: originUid,
    step: null,
    branch: nextBranch++,
    mult: 1,
    from: null,
    parentIndex: -1,
    cell: originCell,
    origins: [originUid],
  });
  lines.push([originUid]);
  counts.push(0);
  dists.push(0);
  expand(0, 0);

  // Stacked board (trial): a cell rings its stack bottom → top, then the top item leads on
  const stackedBoard = loadout.under !== undefined;
  const posMult = boardPosMult(getBoard(loadout.board));
  const fire = (reached: number, tMs: number, parent: number, branch: number): void => {
    // A piece with a shape rings at its first cell, whichever of its cells the chain reached
    const covered = cellsOf(loadout.cells[reached]!, reached);
    const cell = covered[0]!;
    for (const c of covered) visited.add(c);
    const stack = stackedBoard ? cellRings(loadout, items, cell) : [loadout.cells[cell]!];
    // Counted like the guard: a cell once, origin stones not at all
    if (getItemDef(items.get(loadout.cells[cell]!)!.defId).kind !== 'origin') cellOrder++;
    const flow: FlowPos = { cellOrder, dist: dists[parent]! + 1 };
    let p = parent;
    let t = tMs;
    const rings: number[] = [];
    stack.forEach((uid, k) => {
      if (k > 0) t += Math.round(STACK.ringRelay * MS);
      p = ring(cell, uid, t, p, branch, stackedBoard ? k : undefined, k === stack.length - 1, flow);
      rings.push(p);
    });
    visits.push({ rings, before: parent });
    if (t > lastMs) lastMs = t;
    expand(p, t);
  };

  /** The step before this cell's first ring: the top ring of the cell before (-1 at the origin) */
  const prevTopIndex = (i: number): number => {
    let j = i;
    while (steps[j]!.parentIndex >= 0 && steps[steps[j]!.parentIndex]!.cell === steps[i]!.cell)
      j = steps[j]!.parentIndex;
    return steps[j]!.parentIndex;
  };

  /** One item fires. Returns its step index */
  const ring = (
    cell: number,
    uid: string,
    tMs: number,
    parent: number,
    branch: number,
    pos: number | undefined,
    isTop: boolean,
    flow: FlowPos,
  ): number => {
    const inst = items.get(uid)!;
    const def = getItemDef(inst.defId);
    const feeder = counts[parent]!;
    const isStep = def.kind === 'attack';
    const own = feeder + (isStep ? 1 : 0);
    const count = own;
    const stackMult = pos === undefined ? undefined : posMult[pos]!;
    // A line that passes through another origin stone also takes that stone's effect
    const myLines =
      def.kind === 'origin' && !lines[parent]!.includes(uid)
        ? [...lines[parent]!, uid]
        : lines[parent]!;
    const boost = lineBoost(def, effectsOf(myLines), flow);
    let step: number | null = null;
    if (isStep) {
      step = count;
      if (count > maxStep) maxStep = count;
    } else if (def.kind === 'defense') {
      defenseGain += defenseValue(inst) * (stackMult ?? 1);
    }
    steps.push({
      t: tMs / MS,
      uid,
      step,
      branch,
      mult: step === null ? 1 : chainMultiplier(step),
      from: steps[parent]!.uid,
      parentIndex: parent,
      cell,
      origins: myLines.slice(),
      ...(boost ? { line: boost } : {}),
      ...(pos !== undefined ? { ring: pos, stackMult } : {}),
    });
    lines.push(myLines);
    counts.push(count + (isStep ? (def.stepBoost ?? 0) : 0));
    dists.push(flow.dist);
    const meIndex = steps.length - 1;
    // 必殺技: 3つの並びで判定する（重ねる盤面では、道で続く3マスの一番上どうし）
    if (isStep && isTop) {
      const me = steps[meIndex]!;
      const i1 = stackedBoard ? prevTopIndex(meIndex) : me.parentIndex;
      const i2 = i1 < 0 ? -1 : stackedBoard ? prevTopIndex(i1) : steps[i1]!.parentIndex;
      const p1 = steps[i1];
      const p2 = steps[i2];
      if (p1 && p2 && p1.parentIndex >= 0 && p2.parentIndex >= 0) {
        const ids = [p2, p1, me].map((x) => items.get(x.uid)!.defId);
        const tq = TECHNIQUES.find((q) => q.seq.every((opts, k) => opts.includes(ids[k]!)));
        if (tq) me.tech = tq.id;
      }
    }
    if (tMs > lastMs) lastMs = tMs;
    return meIndex;
  };

  /** Each cell the chain rang: its rings (bottom → top) and the step before them (for 呼応) */
  const visits: { rings: number[]; before: number }[] = [];

  while (queue.length > 0) {
    let best = 0;
    for (let i = 1; i < queue.length; i++) {
      const a = queue[i]!;
      const b = queue[best]!;
      if (a.tMs < b.tMs || (a.tMs === b.tMs && a.seq < b.seq)) best = i;
    }
    const p = queue.splice(best, 1)[0]!;
    if (visited.has(p.cell)) continue;
    fire(p.cell, p.tMs, p.parentIndex, p.branch);
  }

  // 呼応: each ring's calls on the top rung before its cell and the tops of the cells after it
  const topOf = (v: { rings: number[] }) => items.get(steps[v.rings[v.rings.length - 1]!]!.uid)!;
  for (const v of visits) {
    const last = v.rings[v.rings.length - 1]!;
    const prev = items.get(steps[v.before]!.uid) ?? null;
    const next = visits.filter((w) => w.before === last).map(topOf);
    for (const r of v.rings) {
      const s = steps[r]!;
      const inst = items.get(s.uid)!;
      const m = callMult(inst, prev, next);
      if (m === 1) continue;
      s.call = m;
      if (getItemDef(inst.defId).kind === 'defense')
        defenseGain += defenseValue(inst) * (s.stackMult ?? 1) * (m - 1);
    }
  }

  // 残響の起点石: the attack cell whose top rang last rings its stack once more, at the same counts
  if (effectsOf([originUid]).some((e) => e.echo)) {
    let last = -1;
    steps.forEach((s, i) => {
      if (s.step !== null && (last < 0 || s.t >= steps[last]!.t)) last = i;
    });
    if (last >= 0) {
      // That cell's rings (its stack)
      const rings = steps.flatMap((x, i) => (x.cell === steps[last]!.cell ? [i] : []));
      const top = rings[rings.length - 1]!;
      const start =
        lastMs + relayMs(getItemDef(items.get(steps[top]!.uid)!.defId), effectsOf(lines[top]!));
      rings.forEach((i, k) => {
        const tMs = start + k * Math.round(STACK.ringRelay * MS);
        const again: ChainStep = { ...steps[i]!, t: tMs / MS, parentIndex: i, echo: true };
        delete again.tech;
        steps.push(again);
        lines.push(lines[i]!);
        counts.push(counts[i]!);
        dists.push(dists[i]!);
        if (tMs > lastMs) lastMs = tMs;
      });
    }
  }

  // 循環の環: a ring anywhere in the firing changes the whole plan's growth
  const rises = steps.flatMap((s) => getItemDef(items.get(s.uid)!.defId).riseTo ?? []);
  const riseTo = rises.length > 0 ? Math.max(...rises) : undefined;
  if (riseTo !== undefined)
    for (const s of steps) if (s.step !== null) s.mult = chainMultiplier(s.step, riseTo);
  return {
    originUid,
    originUids: [originUid],
    steps,
    duration: (lastMs + Math.round(CHAIN.tailDelay * MS)) / MS,
    defenseGain,
    maxStep,
    ...(riseTo !== undefined ? { riseTo } : {}),
  };
}

/** 配置画面用: 起点ごとに連鎖を計算し、どの起点からも届かないマスを返す */
export interface ChainPreview {
  /** 起点ごと（発火順）。plan.originUids でどの起点か分かる */
  plans: ChainPlan[];
  reachable: Set<number>;
  unreachable: Set<number>;
}

export function simulateChain(
  loadout: Loadout,
  items: ReadonlyMap<string, ItemInstance>,
): ChainPreview {
  const origins = loadout.originOrder.filter((uid) => loadout.cells.includes(uid));
  const plans = origins.map((o) => spread(loadout, items, o));
  // A piece with a shape is reached on all its cells when the chain rings it
  const reachedTops = new Set<string | null>();
  for (const p of plans) for (const s of p.steps) reachedTops.add(loadout.cells[s.cell] ?? null);
  const reachable = new Set<number>();
  const unreachable = new Set<number>();
  loadout.cells.forEach((uid, i) => {
    if (!uid) return;
    if (reachedTops.has(uid)) reachable.add(i);
    else unreachable.add(i);
  });
  return { plans, reachable, unreachable };
}
