import { describe, expect, it } from 'vitest';
import { STACK, applyStack, stackMult, stackPlan, type Stacked } from '../../src/core/stars';

const gear = (uid: string, over: Partial<Stacked> = {}): Stacked => ({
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
    const plan = stackPlan(inv, 'a', none);
    expect(plan.feed).toEqual(['b']);
    expect(plan.stars).toBe(1);
    const after = applyStack(inv, 'a', plan);
    expect(after.map((i) => i.uid)).toEqual(['a', 'c', 'd']);
    expect(stackMult(after[0]!)).toBeCloseTo(1 + STACK.perStar);
  });

  it('never uses locked gear or gear that is kept', () => {
    const inv = [gear('a'), gear('b', { locked: true }), gear('c'), gear('d')];
    const plan = stackPlan(inv, 'a', new Set(['c']));
    expect(plan.feed).toEqual(['d']);
  });

  it('stops at the most stacks and leaves the rest', () => {
    const inv = [gear('a', { stars: STACK.max - 1 }), gear('b'), gear('c')];
    const plan = stackPlan(inv, 'a', none);
    expect(plan.feed).toEqual(['b']);
    expect(plan.stars).toBe(STACK.max);
    expect(stackPlan(applyStack(inv, 'a', plan), 'a', none).block).toBe('max');
  });

  it('a stacked copy brings its own count', () => {
    const inv = [gear('a', { stars: 1 }), gear('b', { stars: 2 })];
    expect(stackPlan(inv, 'a', none).stars).toBe(4);
  });

  it('uses the least stacked copies first, and only as many as asked', () => {
    const inv = [gear('a'), gear('b', { stars: 2 }), gear('c'), gear('d')];
    expect(stackPlan(inv, 'a', none, 1).feed).toEqual(['c']);
    expect(stackPlan(inv, 'a', none).feed).toEqual(['c', 'd', 'b']);
  });

  it('says why nothing can be stacked', () => {
    expect(stackPlan([gear('a')], 'a', none).block).toBe('none');
    expect(stackPlan([gear('a')], 'x', none).block).toBe('missing');
    expect(
      stackPlan([gear('a', { defId: 'potion' }), gear('b', { defId: 'potion' })], 'a', none).block,
    ).toBe('kind');
  });
});
