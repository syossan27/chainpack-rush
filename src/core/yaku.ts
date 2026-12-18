// Trial 「役」 (2026-12-06, debug only): a board with no arrows. Every piece fires in a set order
// (row by row from the top left); what matters is how the pieces lie next to each other. A 役 is a
// small pattern anyone can see (three of one element in a line, two of the same gear side by side …)
// and each kind of 役 a piece is in multiplies its power. Pure: no Phaser, and nothing here touches
// the main game's board, chain or save.
import { RARITY } from '../config/balance';
import { getItemDef } from '../data/items';
import { itemBonus } from './bonus';
import { shapeOf, shapeOffsets, shapePower } from './shapes';
import { awakenMult } from './awaken';
import type { Element, ItemInstance } from './types';

export interface YakuBoard {
  w: number;
  h: number;
  /** The piece on each cell (a piece with a shape is written in every cell it covers) */
  cells: (string | null)[];
}

export type YakuId = 'triple' | 'rainbow' | 'pair' | 'guard' | 'corners' | 'full';

/** What each kind of 役 multiplies a piece's power by */
export const YAKU_MULT: Record<YakuId, number> = {
  triple: 2,
  rainbow: 1.5,
  pair: 1.5,
  guard: 2.5,
  corners: 1.5,
  full: 1.5,
};

export const YAKU_IDS = Object.keys(YAKU_MULT) as YakuId[];

/** One 役 on the board */
export interface YakuHit {
  id: YakuId;
  /** The pieces that make it (drawn as its outline) */
  uids: string[];
  /** The pieces it makes stronger */
  boost: string[];
}

export interface YakuScore {
  hits: YakuHit[];
  /** Each piece's multiplier (the kinds of 役 it is in, multiplied; the same kind counts once) */
  mult: Map<string, number>;
  /** Each piece's power with its multiplier */
  power: Map<string, number>;
  total: number;
  /** The order the pieces fire in */
  order: string[];
}

type Items = ReadonlyMap<string, ItemInstance>;

export function emptyYakuBoard(w: number, h: number): YakuBoard {
  return { w, h, cells: Array<string | null>(w * h).fill(null) };
}

/** A piece's power before any 役: its attack (or defense) by rarity, size and bonus */
export function basePower(it: ItemInstance): number {
  const d = getItemDef(it.defId);
  return (
    (d.atk ?? d.defense ?? 0) *
    RARITY[it.rarity].mult *
    shapePower(it) *
    awakenMult(it) *
    (1 + itemBonus(it) / 100)
  );
}

/** The pieces on the board, in firing order (by each piece's first cell) */
export function firingOrder(b: YakuBoard): string[] {
  const out: string[] = [];
  for (const u of b.cells) if (u && !out.includes(u)) out.push(u);
  return out;
}

/** The cells a piece would cover with its top-left box corner moved inside the board, near `cell` */
export function coverAt(b: YakuBoard, it: ItemInstance, cell: number): number[] {
  const sh = shapeOf(it);
  const bw = sh.mask[0]!.length;
  const bh = sh.mask.length;
  const x = Math.min(cell % b.w, b.w - bw);
  const y = Math.min(Math.floor(cell / b.w), b.h - bh);
  return shapeOffsets(sh).map(([dx, dy]) => (y + dy) * b.w + x + dx);
}

export function removePiece(b: YakuBoard, uid: string): YakuBoard {
  return { ...b, cells: b.cells.map((c) => (c === uid ? null : c)) };
}

/**
 * Put a piece on the board at `cell` (moved from where it was, if it was on the board). Pieces
 * under it come off whole: `bumped` lists them
 */
export function placePiece(
  b: YakuBoard,
  items: Items,
  uid: string,
  cell: number,
): { board: YakuBoard; bumped: string[] } {
  const it = items.get(uid);
  if (!it) return { board: b, bumped: [] };
  let next = removePiece(b, uid);
  const cover = coverAt(next, it, cell);
  const bumped = [...new Set(cover.map((c) => next.cells[c]).filter((u): u is string => !!u))];
  for (const u of bumped) next = removePiece(next, u);
  const cells = next.cells.slice();
  for (const c of cover) cells[c] = uid;
  return { board: { ...next, cells }, bumped };
}

const elementOf = (it: ItemInstance): Element | null => {
  const d = getItemDef(it.defId);
  return d.kind === 'attack' ? (d.element ?? 'physical') : null;
};

/** Each row and column as its pieces in order (a piece over several cells of the line counts once) */
function lines(b: YakuBoard): (string | null)[][] {
  const out: (string | null)[][] = [];
  const push = (cells: number[]) => {
    const line: (string | null)[] = [];
    for (const c of cells) {
      const u = b.cells[c] ?? null;
      if (u === null || line[line.length - 1] !== u) line.push(u);
    }
    out.push(line);
  };
  for (let y = 0; y < b.h; y++) push(Array.from({ length: b.w }, (_, x) => y * b.w + x));
  for (let x = 0; x < b.w; x++) push(Array.from({ length: b.h }, (_, y) => y * b.w + x));
  return out;
}

/** The longest runs (3 or more) of a line where `ok(i)` holds for each piece from the run's third on */
function runs(
  line: (string | null)[],
  el: (u: string | null) => Element | null,
  ok: (a: Element, b: Element, c: Element) => boolean,
): string[][] {
  const out: string[][] = [];
  let start = 0;
  const close = (end: number) => {
    if (end - start >= 3) out.push(line.slice(start, end) as string[]);
  };
  for (let i = 0; i <= line.length; i++) {
    const e = i < line.length ? el(line[i]!) : null;
    if (e === null) {
      close(i);
      start = i + 1;
      continue;
    }
    if (i - start >= 2 && !ok(el(line[i - 2]!)!, el(line[i - 1]!)!, e)) {
      close(i);
      start = i - 1;
      // The new run's first two must also be able to start one: checked when its third comes
    }
  }
  return out;
}

/** The 役 on a board and what they do to each piece's power */
export function evaluateYaku(b: YakuBoard, items: Items): YakuScore {
  const order = firingOrder(b);
  const hits: YakuHit[] = [];
  const el = (u: string | null) => (u ? elementOf(items.get(u)!) : null);

  for (const line of lines(b)) {
    // 三連: three or more of one element in a row
    for (const r of runs(line, el, (a, x, c) => a === x && x === c))
      hits.push({ id: 'triple', uids: r, boost: r });
    // 三色: three or more in a row, any three next to each other all of different elements
    for (const r of runs(line, el, (a, x, c) => a !== x && x !== c && a !== c))
      hits.push({ id: 'rainbow', uids: r, boost: r });
  }

  // 双子: two of the same gear side by side
  const pairs = new Set<string>();
  const side = (c: number, d: number) => {
    const a = b.cells[c];
    const o = b.cells[d];
    if (!a || !o || a === o) return;
    if (items.get(a)!.defId !== items.get(o)!.defId) return;
    const key = a < o ? `${a}|${o}` : `${o}|${a}`;
    if (pairs.has(key)) return;
    pairs.add(key);
    hits.push({ id: 'pair', uids: [a, o], boost: [a, o] });
  };
  for (let c = 0; c < b.cells.length; c++) {
    if (c % b.w < b.w - 1) side(c, c + 1);
    if (c + b.w < b.cells.length) side(c, c + b.w);
  }

  // 守り: an attack piece with defense gear on both sides (left and right, or above and below)
  for (const u of order) {
    if (el(u) === null) continue;
    const near: Record<'l' | 'r' | 'u' | 'd', string[]> = { l: [], r: [], u: [], d: [] };
    b.cells.forEach((c, i) => {
      if (c !== u) return;
      const x = i % b.w;
      const add = (k: 'l' | 'r' | 'u' | 'd', j: number, inside: boolean) => {
        const o = inside ? b.cells[j] : null;
        if (o && o !== u && getItemDef(items.get(o)!.defId).kind === 'defense') near[k].push(o);
      };
      add('l', i - 1, x > 0);
      add('r', i + 1, x < b.w - 1);
      add('u', i - b.w, i - b.w >= 0);
      add('d', i + b.w, i + b.w < b.cells.length);
    });
    const guards =
      near.l.length && near.r.length
        ? [near.l[0]!, near.r[0]!]
        : near.u.length && near.d.length
          ? [near.u[0]!, near.d[0]!]
          : null;
    if (guards) hits.push({ id: 'guard', uids: [u, ...guards], boost: [u] });
  }

  // 四隅: the four corners hold four pieces of one element
  const corners = [0, b.w - 1, b.w * (b.h - 1), b.w * b.h - 1].map((c) => b.cells[c] ?? null);
  if (
    corners.every((u) => u !== null && el(u) !== null && el(u) === el(corners[0]!)) &&
    new Set(corners).size === 4
  )
    hits.push({ id: 'corners', uids: corners as string[], boost: order });

  // 満杯: no empty cell
  if (b.cells.every((c) => c !== null)) hits.push({ id: 'full', uids: [], boost: order });

  const kinds = new Map<string, Set<YakuId>>();
  for (const h of hits)
    for (const u of h.boost) {
      if (!kinds.has(u)) kinds.set(u, new Set());
      kinds.get(u)!.add(h.id);
    }
  const mult = new Map<string, number>();
  const power = new Map<string, number>();
  let total = 0;
  for (const u of order) {
    let m = 1;
    for (const k of kinds.get(u) ?? []) m *= YAKU_MULT[k];
    mult.set(u, m);
    const p = basePower(items.get(u)!) * m;
    power.set(u, p);
    total += p;
  }
  return { hits, mult, power, total: Math.round(total), order };
}

export interface YakuHint {
  /** The cell to put the piece on (its box's top-left) */
  cell: number;
  /** The cells it would cover */
  cover: number[];
  total: number;
  /** total − the board's total now */
  delta: number;
  /** The kinds of 役 that would be new on the board (more of them than now) */
  made: YakuId[];
}

const countByKind = (hits: readonly YakuHit[]) => {
  const n = new Map<YakuId, number>();
  for (const h of hits) n.set(h.id, (n.get(h.id) ?? 0) + 1);
  return n;
};

/** Every place a piece could go, best first: what the board's total would be there */
export function yakuHints(b: YakuBoard, items: Items, uid: string): YakuHint[] {
  const it = items.get(uid);
  if (!it) return [];
  const now = evaluateYaku(b, items);
  const had = countByKind(now.hits);
  const seen = new Set<string>();
  const out: YakuHint[] = [];
  for (let cell = 0; cell < b.cells.length; cell++) {
    const cover = coverAt(removePiece(b, uid), it, cell);
    const key = cover.join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    const s = evaluateYaku(placePiece(b, items, uid, cell).board, items);
    const got = countByKind(s.hits);
    out.push({
      cell: Math.min(...cover),
      cover,
      total: s.total,
      delta: s.total - now.total,
      made: YAKU_IDS.filter((k) => (got.get(k) ?? 0) > (had.get(k) ?? 0)),
    });
  }
  return out.sort((a, c) => c.delta - a.delta);
}
