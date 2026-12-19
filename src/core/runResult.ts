// What a finished run hands to the result screen and the records
import type { ItemInstance } from './types';

export type EndReason = 'timeout' | 'dead' | 'retreat';

export interface HeroStats {
  maxHp: number;
  attackMult: number;
  runTime: number;
}

export interface RunStats {
  /** Traces fired */
  fires: number;
  /** The longest trace (pieces) */
  maxStep: number;
  /** The strongest single firing */
  maxDamage: number;
  totalDamage: number;
  bossesDefeated: number;
  /** Seconds the run was made longer */
  timeGained: number;
  /** Gold picked up from beaten enemies */
  gold?: number;
  /** Groups beaten whole by one firing */
  sweeps: number;
}

export interface RunResult {
  reason: EndReason;
  /** Consumables used in the run (uids), taken out of the storage when the run is banked */
  usedConsumables: string[];
  reachedLoop: number;
  drops: ItemInstance[];
  stats: RunStats;
}
