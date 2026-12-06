// Trial 「役」 (2026-12-06, debug only): the short loop round the 役 board. Fire once: the board's
// total against the enemy's HP. A win brings the next enemy and two new pieces, a loss one piece.
// Pieces come from a small pool with the elements even, often with a shape. Pure: no Phaser; kept
// in memory only, never in the save.
import { getItemDef } from '../data/items';
import { Rng } from './rng';
import type { ShapeId } from './shapes';
import type { ItemInstance, Rarity } from './types';
import {
  emptyYakuBoard,
  evaluateYaku,
  placePiece,
  removePiece,
  type YakuBoard,
  type YakuScore,
} from './yaku';

export const YAKU_RUN = {
  board: { w: 5, h: 4 },
  /** Pieces held off the board; older ones fall off when new ones come */
  hand: 6,
  startPieces: 6,
  winDrops: 2,
  loseDrops: 1,
  /** Enemy HP: base × growth^(level − 1) */
  hpBase: 60,
  hpGrowth: 1.12,
  defenseChance: 0.2,
} as const;

/** Two pieces of gear for each of four elements, and two of defense */
const ATTACK_POOL = [
  'torch',
  'flame_staff',
  'frost_staff',
  'ice_sword',
  'thunder_bell',
  'thunder_staff',
  'wind_sword',
  'storm_staff',
] as const;
const DEFENSE_POOL = ['wood_shield', 'leather_armor'] as const;

const ATTACK_SHAPES: readonly (readonly [ShapeId, number])[] = [
  ['one', 40],
  ['bar2', 15],
  ['col2', 15],
  ['el', 8],
  ['jay', 7],
  ['bar3', 5],
  ['col3', 5],
  ['square', 5],
];
const DEFENSE_SHAPES: readonly (readonly [ShapeId, number])[] = [
  ['one', 60],
  ['bar2', 20],
  ['col2', 20],
];

export interface YakuRunState {
  seed: number;
  /** The enemy to beat now (from 1) */
  level: number;
  board: YakuBoard;
  items: Map<string, ItemInstance>;
  /** Pieces off the board, oldest first */
  hand: string[];
  /** Pieces made so far (the next piece's number) */
  made: number;
  /** Times fired */
  fires: number;
}

function weighted<T>(rng: Rng, table: readonly (readonly [T, number])[]): T {
  let r = rng.next() * table.reduce((s, [, w]) => s + w, 0);
  for (const [v, w] of table) {
    r -= w;
    if (r < 0) return v;
  }
  return table[table.length - 1]![0];
}

function rollRarity(rng: Rng, level: number): Rarity {
  const r = rng.next();
  const legendary = Math.min(0.1, 0.005 * level);
  const epic = Math.min(0.25, 0.02 * level);
  const rare = Math.min(0.5, 0.1 + 0.04 * level);
  if (r < legendary) return 'legendary';
  if (r < legendary + epic) return 'epic';
  if (r < legendary + epic + rare) return 'rare';
  return 'common';
}

/** A new piece for this level (the n-th made in the run) */
export function makeYakuPiece(seed: number, n: number, level: number): ItemInstance {
  const rng = new Rng(seed * 7919 + n * 104729 + 1);
  const defense = rng.next() < YAKU_RUN.defenseChance;
  const pool: readonly string[] = defense ? DEFENSE_POOL : ATTACK_POOL;
  const defId = pool[rng.int(pool.length)]!;
  const shape = weighted(rng, defense ? DEFENSE_SHAPES : ATTACK_SHAPES);
  return {
    uid: `y${n}`,
    defId,
    rarity: rollRarity(rng, level),
    exits: [],
    rerollCount: 0,
    ...(shape === 'one' ? {} : { shape }),
  };
}

export function yakuEnemyHp(level: number): number {
  return Math.round(YAKU_RUN.hpBase * YAKU_RUN.hpGrowth ** (level - 1));
}

/** Add n new pieces to the hand; the oldest fall off past the hand's size. Returns what fell off */
function draw(s: YakuRunState, n: number): string[] {
  for (let i = 0; i < n; i++) {
    const it = makeYakuPiece(s.seed, s.made++, s.level);
    s.items.set(it.uid, it);
    s.hand.push(it.uid);
  }
  const lost = s.hand.splice(0, Math.max(0, s.hand.length - YAKU_RUN.hand));
  for (const u of lost) s.items.delete(u);
  return lost;
}

export function newYakuRun(seed: number): YakuRunState {
  const s: YakuRunState = {
    seed,
    level: 1,
    board: emptyYakuBoard(YAKU_RUN.board.w, YAKU_RUN.board.h),
    items: new Map(),
    hand: [],
    made: 0,
    fires: 0,
  };
  draw(s, YAKU_RUN.startPieces);
  return s;
}

/** Put a piece (from the hand or the board) on a cell; what it covers goes back to the hand */
export function yakuPut(s: YakuRunState, uid: string, cell: number): void {
  const r = placePiece(s.board, s.items, uid, cell);
  s.board = r.board;
  s.hand = s.hand.filter((u) => u !== uid).concat(r.bumped);
}

/** Take a piece off the board, back to the hand */
export function yakuTake(s: YakuRunState, uid: string): void {
  if (!s.board.cells.includes(uid)) return;
  s.board = removePiece(s.board, uid);
  s.hand.push(uid);
}

export interface YakuFire {
  score: YakuScore;
  hp: number;
  win: boolean;
  /** The new pieces */
  drops: string[];
  /** Hand pieces that fell off to make room */
  lost: string[];
}

/** Fire once: the board's total against the enemy, then the new pieces */
export function yakuFire(s: YakuRunState): YakuFire {
  const score = evaluateYaku(s.board, s.items);
  const hp = yakuEnemyHp(s.level);
  const win = score.total >= hp;
  s.fires++;
  if (win) s.level++;
  const before = new Set(s.hand);
  const lost = draw(s, win ? YAKU_RUN.winDrops : YAKU_RUN.loseDrops);
  return { score, hp, win, drops: s.hand.filter((u) => !before.has(u)), lost };
}

/** Whether a piece is defense gear */
export function isGuardPiece(it: ItemInstance): boolean {
  return getItemDef(it.defId).kind === 'defense';
}
