import type { RunResult, RunStats } from '../src/core/runResult';
import {
  longestPath,
  newRegionTrace,
  takeRelic,
  traceFire,
  traceTick,
  type TraceHero,
  type TraceState,
} from '../src/core/trace';
import type { Dir, ItemInstance, Rarity } from '../src/core/types';

/** A piece of gear whose uid is its kind (unless given) */
export const gear = (
  defId: string,
  rarity: Rarity = 'common',
  exits: Dir[] = ['right'],
  uid = defId,
): ItemInstance => ({ uid, defId, rarity, exits, rerollCount: 0 });

/** A finished run built by hand: what the result screen and the records read */
export function runResult(stats: Partial<RunStats> = {}, reachedLoop = 1): RunResult {
  return {
    reason: 'timeout',
    usedConsumables: [],
    reachedLoop,
    drops: [],
    stats: {
      fires: 0,
      maxStep: 0,
      maxDamage: 0,
      totalDamage: 0,
      bossesDefeated: 0,
      timeGained: 0,
      sweeps: 0,
      ...stats,
    },
  };
}

/**
 * A bot plays a region run to its end: it takes the first relic offered, waits a moment and fires
 * the longest trace, again and again. `each` runs after every turn (turns count from 1)
 */
export function botRun(
  seed: number,
  set: readonly ItemInstance[],
  regionId: string,
  hero: TraceHero,
  each?: (s: TraceState, turn: number) => void,
): TraceState {
  const s = newRegionTrace(seed, set, regionId, hero);
  let turn = 0;
  while (!s.over && turn++ < 3000) {
    if (s.offer) takeRelic(s, s.offer[0]!);
    traceTick(s, 1.2);
    if (s.over) break;
    const path = longestPath(s);
    if (path.length) traceFire(s, path);
    each?.(s, turn);
  }
  return s;
}
