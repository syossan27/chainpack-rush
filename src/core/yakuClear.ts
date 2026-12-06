// Trial 「役」, the clearing rule (2026-12-06, debug only): a 役 does not stay. The moment a placed
// piece completes one (or several at once), the pieces in them fire at the enemy and leave the
// board, so no one layout is ever "the answer". One placement is one turn; each enemy must fall
// within a set number of turns, or the run ends. Pure: no Phaser, never in the save.
import { getItemDef } from '../data/items';
import { Rng } from './rng';
import type { ItemInstance } from './types';
import {
  coverAt,
  emptyYakuBoard,
  evaluateYaku,
  placePiece,
  removePiece,
  type YakuBoard,
  type YakuHit,
} from './yaku';
import { makeYakuPiece } from './yakuRun';

export const YAKU_CLEAR = {
  board: { w: 5, h: 4 },
  hand: 3,
  /** Turns to beat each enemy */
  turns: 6,
  /** Enemy HP: base × growth^(level − 1) */
  hpBase: 30,
  hpGrowth: 1.2,
  /** A burst of several kinds of 役 at once: the whole burst × (1 + this × (kinds − 1)) */
  comboPerKind: 1,
} as const;

export interface YakuClearState {
  seed: number;
  level: number;
  /** The enemy's HP left */
  hp: number;
  turnsLeft: number;
  board: YakuBoard;
  items: Map<string, ItemInstance>;
  hand: string[];
  made: number;
  over: boolean;
  /** The biggest single burst of the run */
  bestBurst: number;
  /** Placements and discards so far */
  moves: number;
  /**
   * The player's own gear, when the run is played with it: pieces are drawn from here instead of
   * being made up. A fired piece can be drawn again once the pile runs out
   */
  deck: Map<string, ItemInstance> | null;
  /** The deck pieces still to draw, in order */
  pile: string[];
}

export function clearEnemyHp(level: number): number {
  return Math.round(YAKU_CLEAR.hpBase * YAKU_CLEAR.hpGrowth ** (level - 1));
}

/** The next piece: from the player's deck when there is one (shuffled again when it runs out) */
function nextPiece(s: YakuClearState): ItemInstance {
  if (s.deck) {
    if (s.pile.length === 0) {
      // Everything not on the board or in the hand comes back
      const rng = new Rng(s.seed * 31 + s.made + 7);
      const back = [...s.deck.keys()].filter((u) => !s.items.has(u));
      s.pile = rng.sample(back, back.length);
    }
    const uid = s.pile.pop();
    s.made++;
    if (uid) return s.deck.get(uid)!;
  }
  return makeYakuPiece(s.seed, s.made++, s.level);
}

function refill(s: YakuClearState): void {
  while (s.hand.length < YAKU_CLEAR.hand) {
    const it = nextPiece(s);
    s.items.set(it.uid, it);
    s.hand.push(it.uid);
  }
}

/** The gear a run with the player's own pieces can use: attack and defense gear, arrows dropped */
export function clearDeck(list: readonly ItemInstance[]): ItemInstance[] {
  return list
    .filter((i) => {
      const k = getItemDef(i.defId).kind;
      return k === 'attack' || k === 'defense';
    })
    .map((i) => ({ ...i, exits: [] }));
}

export function newYakuClear(seed: number, deck?: readonly ItemInstance[]): YakuClearState {
  const s: YakuClearState = {
    seed,
    level: 1,
    hp: clearEnemyHp(1),
    turnsLeft: YAKU_CLEAR.turns,
    board: emptyYakuBoard(YAKU_CLEAR.board.w, YAKU_CLEAR.board.h),
    items: new Map(),
    hand: [],
    made: 0,
    over: false,
    bestBurst: 0,
    moves: 0,
    deck: deck && deck.length ? new Map(deck.map((i) => [i.uid, i])) : null,
    pile: [],
  };
  refill(s);
  return s;
}

/** The cells a hand piece would cover at `cell`, or null when one of them is taken */
export function clearCover(s: YakuClearState, uid: string, cell: number): number[] | null {
  const it = s.items.get(uid);
  if (!it || !s.hand.includes(uid)) return null;
  const cover = coverAt(s.board, it, cell);
  return cover.every((c) => s.board.cells[c] === null) ? cover : null;
}

/** Whether any hand piece fits anywhere */
export function clearCanPlace(s: YakuClearState): boolean {
  return s.hand.some((u) => s.board.cells.some((_, c) => clearCover(s, u, c) !== null));
}

export interface ClearResult {
  ok: boolean;
  /** The 役 the placement completed (empty: nothing fired) */
  hits: YakuHit[];
  /** The pieces that fired, in firing order, with their power */
  fired: { uid: string; power: number; mult: number }[];
  /** The multiplier for several kinds of 役 at once (1: one kind or none) */
  combo: number;
  damage: number;
  /** Enemies that fell (damage past one enemy's HP goes on to the next) */
  kills: number;
  /** The run ended (out of turns) */
  over: boolean;
}

const NOTHING: ClearResult = {
  ok: false,
  hits: [],
  fired: [],
  combo: 1,
  damage: 0,
  kills: 0,
  over: false,
};

/** One turn passes: the enemy falls, or the turns run down */
function endTurn(s: YakuClearState, damage: number): { kills: number; over: boolean } {
  s.moves++;
  s.hp -= damage;
  let kills = 0;
  while (s.hp <= 0) {
    s.level++;
    s.hp += clearEnemyHp(s.level);
    kills++;
  }
  if (kills > 0) {
    s.turnsLeft = YAKU_CLEAR.turns;
    refill(s);
    return { kills, over: false };
  }
  s.turnsLeft--;
  refill(s);
  if (s.turnsLeft <= 0) s.over = true;
  return { kills: 0, over: s.over };
}

/** What putting a hand piece at `cell` would do, without doing it */
export function clearPreview(
  s: YakuClearState,
  uid: string,
  cell: number,
): {
  hits: YakuHit[];
  fired: { uid: string; power: number; mult: number }[];
  /** The multiplier for several kinds of 役 at once (1: one kind or none) */
  combo: number;
  damage: number;
} {
  const board = placePiece(s.board, s.items, uid, cell).board;
  const score = evaluateYaku(board, s.items);
  const out = new Set<string>();
  for (const h of score.hits) for (const u of h.uids.length ? h.uids : score.order) out.add(u);
  const fired = score.order
    .filter((u) => out.has(u))
    .map((u) => ({ uid: u, power: Math.round(score.power.get(u)!), mult: score.mult.get(u)! }));
  const kinds = new Set(score.hits.map((h) => h.id)).size;
  const combo = 1 + YAKU_CLEAR.comboPerKind * Math.max(0, kinds - 1);
  return {
    hits: score.hits,
    fired,
    combo,
    damage: Math.round(fired.reduce((x, f) => x + f.power, 0) * combo),
  };
}

/** Put a hand piece on empty cells: the 役 it completes fire and leave the board */
export function clearPut(s: YakuClearState, uid: string, cell: number): ClearResult {
  if (s.over || clearCover(s, uid, cell) === null) return NOTHING;
  const p = clearPreview(s, uid, cell);
  s.board = placePiece(s.board, s.items, uid, cell).board;
  s.hand = s.hand.filter((u) => u !== uid);
  for (const f of p.fired) {
    s.board = removePiece(s.board, f.uid);
    s.items.delete(f.uid);
  }
  s.bestBurst = Math.max(s.bestBurst, p.damage);
  return { ok: true, ...p, ...endTurn(s, p.damage) };
}

/** Throw a hand piece away for a new one: costs a turn */
export function clearDiscard(s: YakuClearState, uid: string): ClearResult {
  if (s.over || !s.hand.includes(uid)) return NOTHING;
  s.hand = s.hand.filter((u) => u !== uid);
  s.items.delete(uid);
  return { ...NOTHING, ok: true, ...endTurn(s, 0) };
}

export interface ClearHint {
  cell: number;
  cover: number[];
  damage: number;
  hits: YakuHit[];
}

/** Every place a hand piece fits, the biggest burst first */
export function clearHints(s: YakuClearState, uid: string): ClearHint[] {
  const seen = new Set<string>();
  const out: ClearHint[] = [];
  for (let cell = 0; cell < s.board.cells.length; cell++) {
    const cover = clearCover(s, uid, cell);
    if (!cover) continue;
    const key = cover.join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    const p = clearPreview(s, uid, cell);
    out.push({ cell: Math.min(...cover), cover, damage: p.damage, hits: p.hits });
  }
  return out.sort((a, b) => b.damage - a.damage);
}
