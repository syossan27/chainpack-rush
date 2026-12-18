import { describe, expect, it } from 'vitest';
import { defenseValue } from '../../src/core/chain';
import { stackAll, stackItem, stackPlanFor, synthPlan } from '../../src/core/economy';
import { createInitialSave, deserializeSave, serializeSave } from '../../src/core/save';
import { STACK, validStars } from '../../src/core/stars';
import type { ItemInstance } from '../../src/core/types';

const gear = (uid: string, over: Partial<ItemInstance> = {}): ItemInstance => ({
  uid,
  defId: 'spear',
  rarity: 'common',
  exits: ['right'],
  rerollCount: 0,
  ...over,
});

/** A save with these gears, the first `placed` of them on the board */
function saveWith(list: ItemInstance[], placed = 0) {
  const s = createInitialSave();
  s.inventory = list;
  s.loadout.cells = s.loadout.cells.map(() => null);
  s.loadout.under = s.loadout.cells.map(() => []);
  s.loadout.originOrder = [];
  s.loadout.consumables = [];
  list.slice(0, placed).forEach((it, i) => (s.loadout.cells[i] = it.uid));
  return s;
}

describe('覚醒 in the save', () => {
  it('a gear on the board can be awakened, with copies from the warehouse only', () => {
    const s = saveWith([gear('a'), gear('b'), gear('c'), gear('d')], 2);
    const plan = stackItem(s, 'a');
    expect(plan.feed.sort()).toEqual(['c', 'd']);
    expect(s.inventory.map((i) => i.uid)).toEqual(['a', 'b']);
    expect(s.inventory[0]!.stars).toBe(2);
    expect(s.loadout.cells.slice(0, 2)).toEqual(['a', 'b']);
  });

  it('one copy at a time when asked', () => {
    const s = saveWith([gear('a'), gear('b'), gear('c')]);
    expect(stackPlanFor(s, 'a', 1).feed).toHaveLength(1);
  });

  it('まとめて: the gear on the board shares the spare copies, none used twice', () => {
    const s = saveWith(
      [gear('a'), gear('b'), gear('c'), gear('d'), gear('e'), gear('x', { defId: 'torch' })],
      2,
    );
    const res = stackAll(s);
    expect(res.copies).toBe(3);
    expect(s.inventory.map((i) => i.uid).sort()).toEqual(['a', 'b', 'x']);
    const stars = s.inventory.map((i) => i.stars ?? 0).reduce((x, y) => x + y, 0);
    expect(stars).toBe(3);
  });

  it('the count survives saving and loading', () => {
    const s = saveWith([gear('a', { stars: 3 })]);
    const back = deserializeSave(serializeSave(s));
    expect(back.inventory.find((i) => i.uid === 'a')?.stars).toBe(3);
  });

  it('a count the game could not have made is not valid', () => {
    expect(validStars(gear('a', { stars: STACK.max }))).toBe(true);
    expect(validStars(gear('a', { stars: STACK.max + 1 }))).toBe(false);
    expect(validStars(gear('a', { stars: 1.5 }))).toBe(false);
    expect(validStars(gear('a', { defId: 'potion', stars: 1 }))).toBe(false);
  });

  it('each count adds its share of power', () => {
    const plain = gear('a', { defId: 'wood_shield' });
    const up = gear('b', { defId: 'wood_shield', stars: 3 });
    expect(defenseValue(up) / defenseValue(plain)).toBeCloseTo(1 + 3 * STACK.perStar);
  });

  it('合成 uses the copies that were not awakened first', () => {
    const s = saveWith([gear('a'), gear('b', { stars: 2 }), gear('c'), gear('d')]);
    s.gold = 1000;
    expect(synthPlan(s, 'a').uids.sort()).toEqual(['a', 'c', 'd']);
  });
});
