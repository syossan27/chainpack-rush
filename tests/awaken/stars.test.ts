import { describe, expect, it } from 'vitest';
import { AWAKEN, applyAwaken, awakenMult, awakenPlan, type Awakened } from '../../src/core/awaken';

const gear = (uid: string, over: Partial<Awakened> = {}): Awakened => ({
  uid,
  defId: 'torch',
  rarity: 'common',
  exits: [],
  rerollCount: 0,
  ...over,
});
const none = new Set<string>();

describe('stacking gear', () => {
  it('uses one copy of the same gear and rarity per stack', () => {
    const inv = [
      gear('a'),
      gear('b'),
      gear('c', { rarity: 'rare' }),
      gear('d', { defId: 'ice_sword' }),
    ];
    const plan = awakenPlan(inv, 'a', none);
    expect(plan.feed).toEqual(['b']);
    expect(plan.stars).toBe(1);
    const after = applyAwaken(inv, 'a', plan);
    expect(after.map((i) => i.uid)).toEqual(['a', 'c', 'd']);
    expect(awakenMult(after[0]!)).toBeCloseTo(1 + AWAKEN.perStar);
  });

  it('never uses locked gear or gear that is kept', () => {
    const inv = [gear('a'), gear('b', { locked: true }), gear('c'), gear('d')];
    const plan = awakenPlan(inv, 'a', new Set(['c']));
    expect(plan.feed).toEqual(['d']);
  });

  it('stops at the most stacks and leaves the rest', () => {
    const inv = [gear('a', { stars: AWAKEN.max - 1 }), gear('b'), gear('c')];
    const plan = awakenPlan(inv, 'a', none);
    expect(plan.feed).toEqual(['b']);
    expect(plan.stars).toBe(AWAKEN.max);
    expect(awakenPlan(applyAwaken(inv, 'a', plan), 'a', none).block).toBe('max');
  });

  it('a stacked copy brings its own count', () => {
    const inv = [gear('a', { stars: 1 }), gear('b', { stars: 2 })];
    expect(awakenPlan(inv, 'a', none).stars).toBe(4);
  });

  it('uses the least stacked copies first, and only as many as asked', () => {
    const inv = [gear('a'), gear('b', { stars: 2 }), gear('c'), gear('d')];
    expect(awakenPlan(inv, 'a', none, 1).feed).toEqual(['c']);
    expect(awakenPlan(inv, 'a', none).feed).toEqual(['c', 'd', 'b']);
  });

  it('says why nothing can be stacked', () => {
    expect(awakenPlan([gear('a')], 'a', none).block).toBe('none');
    expect(awakenPlan([gear('a')], 'x', none).block).toBe('missing');
    expect(
      awakenPlan([gear('a', { defId: 'potion' }), gear('b', { defId: 'potion' })], 'a', none).block,
    ).toBe('kind');
  });
});
