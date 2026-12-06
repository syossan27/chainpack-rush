import { describe, expect, it } from 'vitest';
import type { ShapeId } from '../../src/core/shapes';
import type { ItemInstance } from '../../src/core/types';
import { basePower, YAKU_MULT } from '../../src/core/yaku';
import {
  YAKU_CLEAR,
  clearCanPlace,
  clearDiscard,
  clearEnemyHp,
  clearHints,
  clearPut,
  newYakuClear,
  type YakuClearState,
} from '../../src/core/yakuClear';

const item = (uid: string, defId: string, shape?: ShapeId) =>
  ({
    uid,
    defId,
    rarity: 'common',
    exits: [],
    rerollCount: 0,
    ...(shape ? { shape } : {}),
  }) as ItemInstance;

/** A run with these pieces in hand (any number), a strong enemy so nothing falls by accident */
function runWith(list: ItemInstance[], hp = 100000): YakuClearState {
  const s = newYakuClear(1);
  s.items = new Map(list.map((i) => [i.uid, i]));
  s.hand = list.map((i) => i.uid);
  s.hp = hp;
  s.turnsLeft = 99;
  return s;
}

describe('役（消す）', () => {
  it('役にならない装備は盤面に残り、1手使う', () => {
    const s = runWith([item('a', 'torch'), item('b', 'frost_staff')]);
    const r = clearPut(s, 'a', 0);
    expect([r.ok, r.damage, s.board.cells[0], s.turnsLeft]).toEqual([true, 0, 'a', 98]);
  });

  it('役ができると、その装備が発火して盤面から消える', () => {
    const list = [item('a', 'torch'), item('b', 'flame_staff'), item('c', 'torch', 'col2')];
    const s = runWith(list);
    clearPut(s, 'a', 0);
    clearPut(s, 'b', 1);
    const r = clearPut(s, 'c', 2);
    expect(r.hits.map((h) => h.id)).toEqual(['triple']);
    expect(r.fired.map((f) => f.uid)).toEqual(['a', 'b', 'c']);
    expect(s.board.cells.every((c) => c === null)).toBe(true);
    expect(r.damage).toBe(
      list.reduce((x, i) => x + Math.round(basePower(i) * YAKU_MULT.triple), 0),
    );
  });

  it('1つ置いて2種類の役が同時にできると、重なった装備は掛け算', () => {
    // Row: fire fire [fire]; column under the last: ice, wind → the placed piece is in both
    const s = runWith([
      item('a', 'torch'),
      item('b', 'flame_staff'),
      item('d', 'frost_staff'),
      item('e', 'wind_sword'),
      item('c', 'flame_staff'),
    ]);
    clearPut(s, 'a', 0);
    clearPut(s, 'd', 7);
    clearPut(s, 'e', 12);
    clearPut(s, 'b', 1);
    const r = clearPut(s, 'c', 2);
    expect(new Set(r.hits.map((h) => h.id))).toEqual(new Set(['triple', 'rainbow', 'pair']));
    expect(r.fired.find((f) => f.uid === 'c')!.mult).toBeCloseTo(
      YAKU_MULT.triple * YAKU_MULT.rainbow * YAKU_MULT.pair,
    );
    expect(r.fired).toHaveLength(5);
  });

  it('埋まったマスには置けない', () => {
    const s = runWith([item('a', 'torch'), item('b', 'frost_staff', 'bar2')]);
    clearPut(s, 'a', 1);
    expect(clearPut(s, 'b', 0).ok).toBe(false);
  });

  it('敵を倒すと次の敵になり、手数が戻る。余ったダメージは次の敵へ', () => {
    const s = runWith([item('a', 'torch'), item('b', 'torch')], 1);
    s.turnsLeft = 2;
    clearPut(s, 'a', 0);
    const r = clearPut(s, 'b', 1);
    expect([r.kills, s.level, s.turnsLeft]).toEqual([1, 2, YAKU_CLEAR.turns]);
    expect(s.hp).toBe(1 - r.damage + clearEnemyHp(2));
  });

  it('大きな一撃は、何体もまとめて倒す', () => {
    const s = runWith(
      [item('a', 'flame_staff'), item('b', 'flame_staff'), item('c', 'flame_staff')],
      1,
    );
    clearPut(s, 'a', 0);
    clearPut(s, 'c', 2);
    const r = clearPut(s, 'b', 1);
    // 90 damage: past enemy 1 (1 left), enemy 2 (36) and enemy 3 (43)
    expect([r.damage, r.kills, s.level]).toEqual([90, 3, 4]);
    expect(s.hp).toBe(1 - 90 + clearEnemyHp(2) + clearEnemyHp(3) + clearEnemyHp(4));
  });

  it('手数が尽きると終わり。捨てるのも1手', () => {
    const s = newYakuClear(1);
    let r = clearDiscard(s, s.hand[0]!);
    for (let i = 1; i < YAKU_CLEAR.turns; i++) r = clearDiscard(s, s.hand[0]!);
    expect([r.over, s.over, clearPut(s, s.hand[0]!, 0).ok]).toEqual([true, true, false]);
  });

  it('手札はいつも決まった数', () => {
    const s = newYakuClear(2);
    clearPut(s, s.hand[0]!, 0);
    expect(s.hand).toHaveLength(YAKU_CLEAR.hand);
  });

  it('置き場所の案は、いちばん大きく発火する所が上', () => {
    const s = runWith([item('a', 'torch'), item('b', 'flame_staff'), item('c', 'torch')]);
    clearPut(s, 'a', 0);
    clearPut(s, 'b', 1);
    const top = clearHints(s, 'c')[0]!;
    expect([top.cell, top.hits.map((h) => h.id)]).toEqual([2, ['triple']]);
    expect(clearCanPlace(s)).toBe(true);
  });
});
