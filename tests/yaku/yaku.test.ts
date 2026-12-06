import { describe, expect, it } from 'vitest';
import type { ShapeId } from '../../src/core/shapes';
import type { ItemInstance } from '../../src/core/types';
import {
  YAKU_MULT,
  basePower,
  emptyYakuBoard,
  evaluateYaku,
  firingOrder,
  placePiece,
  yakuHints,
  type YakuBoard,
} from '../../src/core/yaku';
import { YAKU_RUN, newYakuRun, yakuEnemyHp, yakuFire, yakuPut } from '../../src/core/yakuRun';

const item = (uid: string, defId: string, shape?: ShapeId) =>
  ({
    uid,
    defId,
    rarity: 'common',
    exits: [],
    rerollCount: 0,
    ...(shape ? { shape } : {}),
  }) as ItemInstance;

/** A 5 × 4 board with these pieces on these cells */
function board(list: [ItemInstance, number][]) {
  const items = new Map(list.map(([i]) => [i.uid, i]));
  let b: YakuBoard = emptyYakuBoard(5, 4);
  for (const [i, c] of list) b = placePiece(b, items, i.uid, c).board;
  return { b, items, score: evaluateYaku(b, items) };
}
const ids = (s: ReturnType<typeof evaluateYaku>) => s.hits.map((h) => h.id).sort();

describe('役: 判定', () => {
  it('同じ属性が1列に3つで三連、3つとも2倍', () => {
    const { score } = board([
      [item('a', 'torch'), 0],
      [item('b', 'flame_staff'), 1],
      [item('c', 'torch'), 2],
    ]);
    expect(ids(score)).toEqual(['triple']);
    expect([...score.mult.values()]).toEqual([2, 2, 2]);
  });

  it('2つでは役にならない。間が空いても役にならない', () => {
    const { score } = board([
      [item('a', 'torch'), 0],
      [item('b', 'flame_staff'), 1],
      [item('c', 'flame_staff'), 3],
    ]);
    expect(ids(score)).toEqual([]);
  });

  it('大きい装備は、1列の中で1つと数える', () => {
    const { score } = board([
      [item('a', 'torch', 'bar3'), 0],
      [item('b', 'flame_staff'), 3],
    ]);
    expect(ids(score)).toEqual([]);
  });

  it('属性が3つとも違えば三色。縦でもよい', () => {
    const { score } = board([
      [item('a', 'torch'), 0],
      [item('b', 'frost_staff'), 5],
      [item('c', 'wind_sword'), 10],
    ]);
    expect(ids(score)).toEqual(['rainbow']);
  });

  it('同じ装備が隣り合うと双子', () => {
    const { score } = board([
      [item('a', 'torch'), 0],
      [item('b', 'torch'), 5],
    ]);
    expect(ids(score)).toEqual(['pair']);
  });

  it('攻撃の装備を防具ではさむと守り。強くなるのは攻撃の装備だけ', () => {
    const { score } = board([
      [item('s1', 'wood_shield'), 0],
      [item('a', 'torch'), 1],
      [item('s2', 'leather_armor'), 2],
    ]);
    expect(ids(score)).toEqual(['guard']);
    expect([score.mult.get('s1'), score.mult.get('a')]).toEqual([1, YAKU_MULT.guard]);
  });

  it('違う種類の役が重なると掛け算、同じ種類は1回だけ', () => {
    // b sits in a row of three fires and a column of three different elements, and twice a pair
    const { score } = board([
      [item('a', 'torch'), 0],
      [item('b', 'torch'), 1],
      [item('c', 'torch'), 2],
      [item('d', 'frost_staff'), 6],
      [item('e', 'wind_sword'), 11],
    ]);
    expect(score.mult.get('b')).toBeCloseTo(YAKU_MULT.triple * YAKU_MULT.rainbow * YAKU_MULT.pair);
  });

  it('全部埋まると満杯で、全部の装備が強くなる', () => {
    const list = Array.from({ length: 20 }, (_, i) => [item(`p${i}`, 'wood_shield'), i]) as [
      ItemInstance,
      number,
    ][];
    expect(ids(board(list).score)).toContain('full');
  });

  it('四隅が同じ属性の別々の装備なら四隅', () => {
    const { score } = board([
      [item('a', 'torch'), 0],
      [item('b', 'flame_staff'), 4],
      [item('c', 'torch'), 15],
      [item('d', 'flame_staff'), 19],
    ]);
    expect(ids(score)).toEqual(['corners']);
  });

  it('発火は左上から行ごとの順', () => {
    const { b } = board([
      [item('z', 'torch'), 7],
      [item('a', 'torch', 'col2'), 4],
      [item('m', 'torch'), 0],
    ]);
    expect(firingOrder(b)).toEqual(['m', 'a', 'z']);
  });
});

describe('役: 置く', () => {
  it('重ねて置くと、下の装備は丸ごと外れる', () => {
    const { b, items } = board([[item('a', 'torch', 'bar2'), 0]]);
    items.set('n', item('n', 'frost_staff'));
    const r = placePiece(b, items, 'n', 1);
    expect([r.bumped, r.board.cells.slice(0, 2)]).toEqual([['a'], [null, 'n']]);
  });

  it('端に置くと、盤面の内側へ寄せる', () => {
    const items = new Map([['a', item('a', 'torch', 'bar2')]]);
    expect(placePiece(emptyYakuBoard(5, 4), items, 'a', 4).board.cells.slice(3, 5)).toEqual([
      'a',
      'a',
    ]);
  });

  it('置き場所の案は、役ができる所がいちばん上に来る', () => {
    const { b, items } = board([
      [item('a', 'torch'), 0],
      [item('b', 'flame_staff'), 1],
    ]);
    items.set('n', item('n', 'torch'));
    const top = yakuHints(b, items, 'n')[0]!;
    // Next to a (cell 5, or 2 for the row): a triple on cell 2 beats a pair alone
    expect([top.cell, top.made]).toEqual([2, ['triple']]);
    expect(top.delta).toBeGreaterThan(basePower(items.get('n')!));
  });
});

describe('役: 周回', () => {
  it('最初に手札が配られ、盤面は空', () => {
    const s = newYakuRun(1);
    expect([s.hand.length, s.board.cells.every((c) => c === null)]).toEqual([
      YAKU_RUN.startPieces,
      true,
    ]);
  });

  it('勝つと次の敵と装備2つ、負けると同じ敵と装備1つ', () => {
    const s = newYakuRun(1);
    const lose = yakuFire(s);
    expect([lose.win, s.level, lose.drops.length]).toEqual([false, 1, YAKU_RUN.loseDrops]);
    for (const u of s.hand.slice()) yakuPut(s, u, s.board.cells.indexOf(null));
    const win = yakuFire(s);
    expect(win.score.total).toBeGreaterThanOrEqual(yakuEnemyHp(1));
    expect([win.win, s.level, win.drops.length]).toEqual([true, 2, YAKU_RUN.winDrops]);
  });

  it('手札は決まった数まで。あふれた古い装備は消える', () => {
    const s = newYakuRun(1);
    for (let i = 0; i < 5; i++) yakuFire(s);
    expect(s.hand.length).toBe(YAKU_RUN.hand);
    expect(s.items.size).toBe(YAKU_RUN.hand);
  });

  it('同じ種からは同じ装備が出る', () => {
    expect([...newYakuRun(3).items.values()]).toEqual([...newYakuRun(3).items.values()]);
  });
});
