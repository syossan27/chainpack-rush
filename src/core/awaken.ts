// 重ねる (2026-12-18): feed copies of a gear into one of them to make it stronger, up to a set
// count. The rules only: who can be fed into whom, and what a count is worth. The save side
// (what is in use, what is removed from boards) is in economy.ts.
import { getItemDef } from '../data/items';
import type { ItemInstance } from './types';

export const AWAKEN = {
  /** The most times one gear can be stacked */
  max: 5,
  /** Power added per stack (0.1: +10%) */
  perStar: 0.1,
} as const;

/** A gear with its stack count (absent: never stacked) */
export type Awakened = ItemInstance;

export function starsOf(it: Awakened): number {
  return Math.min(AWAKEN.max, Math.max(0, it.stars ?? 0));
}

/** What a gear's power is multiplied by for its stacks */
export function awakenMult(it: Awakened): number {
  return 1 + AWAKEN.perStar * starsOf(it);
}

/** Whether a gear can be stacked at all: attack and defense gear, artifacts aside */
export function awakenable(it: ItemInstance): boolean {
  const d = getItemDef(it.defId);
  return (d.kind === 'attack' || d.kind === 'defense') && !d.artifact;
}

/** Whether a gear's stack count is one the game could have made */
export function validStars(it: ItemInstance): boolean {
  if (it.stars === undefined) return true;
  if (!Number.isInteger(it.stars) || it.stars < 1 || it.stars > AWAKEN.max) return false;
  try {
    return awakenable(it);
  } catch {
    return false;
  }
}

/** Whether `other` can be fed into `base`: the same gear at the same rarity */
export function sameGear(base: ItemInstance, other: ItemInstance): boolean {
  return base.uid !== other.uid && base.defId === other.defId && base.rarity === other.rarity;
}

export type AwakenBlock = 'missing' | 'kind' | 'max' | 'none';

export interface AwakenPlan {
  /** The copies to use, in order */
  feed: string[];
  /** The count after using them */
  stars: number;
  /** Copies that could be used (whether or not they are needed) */
  have: number;
  /** Why nothing can be stacked, when `feed` is empty */
  block: AwakenBlock | null;
}

/**
 * What stacking a gear would use. `kept` are the gears that must not be used (on a board, in a
 * consumable slot …); locked gears are never used. A copy that was itself stacked brings its own
 * count with it; the least stacked, least valuable copies go first. `limit` caps how many copies
 * are used (1: one tap, one copy)
 */
export function awakenPlan(
  inventory: readonly Awakened[],
  uid: string,
  kept: ReadonlySet<string>,
  limit = Infinity,
): AwakenPlan {
  const base = inventory.find((i) => i.uid === uid);
  const none = (block: AwakenBlock, have = 0): AwakenPlan => ({
    feed: [],
    stars: base ? starsOf(base) : 0,
    have,
    block,
  });
  if (!base) return none('missing');
  if (!awakenable(base)) return none('kind');
  const mates = inventory
    .filter((i) => sameGear(base, i) && !i.locked && !kept.has(i.uid))
    .sort(
      (a, b) =>
        starsOf(a) - starsOf(b) || (a.bonus ?? 0) - (b.bonus ?? 0) || a.rerollCount - b.rerollCount,
    );
  if (starsOf(base) >= AWAKEN.max) return none('max', mates.length);
  if (mates.length === 0) return none('none');
  const feed: string[] = [];
  let stars = starsOf(base);
  for (const m of mates) {
    if (stars >= AWAKEN.max || feed.length >= limit) break;
    feed.push(m.uid);
    stars = Math.min(AWAKEN.max, stars + 1 + starsOf(m));
  }
  return { feed, stars, have: mates.length, block: null };
}

/** The inventory after a plan: the copies are gone and the gear has its new count */
export function applyAwaken(
  inventory: readonly Awakened[],
  uid: string,
  plan: AwakenPlan,
): Awakened[] {
  if (plan.feed.length === 0) return inventory.slice();
  const used = new Set(plan.feed);
  return inventory
    .filter((i) => !used.has(i.uid))
    .map((i) => (i.uid === uid ? { ...i, stars: plan.stars } : i));
}
