// A piece of gear's own power: its attack (or defense) with its rarity, awakening and bonus.
// What the trace battle counts every weapon in.
import { RARITY } from '../config/balance';
import { getItemDef } from '../data/items';
import { awakenMult } from './awaken';
import { itemBonus } from './bonus';
import type { ItemInstance } from './types';

export function basePower(it: ItemInstance): number {
  const d = getItemDef(it.defId);
  return (
    (d.atk ?? d.defense ?? 0) * RARITY[it.rarity].mult * awakenMult(it) * (1 + itemBonus(it) / 100)
  );
}
