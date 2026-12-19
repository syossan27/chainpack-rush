// The first sortie ("demo run"): a parade of what the hero becomes in the end. The strongest gear,
// every upgrade, the whole skill web and three relics, all borrowed: nothing of it is kept.
import { AWAKEN } from '../core/awaken';
import { clampRarity } from '../core/loot';
import type { RelicId } from './relics';
import type { TraceHero } from '../core/trace';
import type { ItemInstance } from '../core/types';
import { DIRS } from '../core/types';
import { HERO, UPGRADES } from '../config/balance';
import { SKILL_NODES, skillFx } from './traceSkills';

export const DEMO_REGION = 'grassland';

/** The demo never runs longer than this on the clock, whatever time its bosses give */
export const DEMO_SECONDS = 15;

/** The set: three artifacts among it, so the board shows what the rarest gear does */
const DEMO_GEAR: readonly string[] = [
  'holy_sword',
  'dragon_fang',
  'sky_hammer',
  'flame_staff',
  'aegis_gate',
];

export const DEMO_RELICS: readonly RelicId[] = ['bell', 'fist', 'eye'];

export function demoSet(): ItemInstance[] {
  return DEMO_GEAR.map((defId, i) => ({
    uid: `demo_${i}`,
    defId,
    rarity: clampRarity(defId, 'legendary'),
    // Arrows every way: each firing boosts all around it
    exits: DIRS.slice(),
    rerollCount: 0,
    stars: AWAKEN.max,
  }));
}

/** The hero with every upgrade bought and every node of the web held. A short run, nothing earned */
export function demoHero(): TraceHero {
  return {
    maxHp: HERO.maxHp + UPGRADES.maxHp.effect * UPGRADES.maxHp.maxLevel,
    attackMult: 1 + UPGRADES.attack.effect * UPGRADES.attack.maxLevel,
    runTime: 20,
    skills: skillFx(SKILL_NODES.map((n) => n.id)),
    noLoot: true,
    noGoblin: true,
    noItems: true,
    noRelics: true,
  };
}
