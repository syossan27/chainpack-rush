// Trial 「なぞり」: the skill tree (user's idea, 2026-12-19). It takes the place of the star rewards,
// charms and mastery: every boss beaten gives a point, in any run, so a player who keeps trying
// grows stronger even without getting better. Three branches; a skill opens once the one before it
// in its branch has a level. Pure: no Phaser, no storage (the scene keeps the levels).
// Every name and value here is provisional.

export type SkillBranch = 'attack' | 'guard' | 'craft';

export type SkillId =
  | 'power'
  | 'long'
  | 'cascade'
  | 'crumble'
  | 'vigor'
  | 'bulwark'
  | 'rally'
  | 'ready'
  | 'element'
  | 'combo'
  | 'linger'
  | 'finisher';

export interface SkillDef {
  id: SkillId;
  branch: SkillBranch;
  name: string;
  /** {v}: value × level (as a number, or a percent when `percent`) */
  text: string;
  value: number;
  percent?: boolean;
  max: number;
}

/** In branch order: each one needs a level of the one before it in the same branch */
export const SKILLS: readonly SkillDef[] = [
  // Attack
  {
    id: 'power',
    branch: 'attack',
    name: '剛力',
    text: '与えるダメージ +{v}%',
    value: 0.1,
    percent: true,
    max: 5,
  },
  {
    id: 'long',
    branch: 'attack',
    name: '長なぞり',
    text: '6つ以上のなぞりのダメージ +{v}%',
    value: 0.2,
    percent: true,
    max: 3,
  },
  {
    id: 'cascade',
    branch: 'attack',
    name: '追い打ち',
    text: '勝手に発火したときのダメージ +{v}%',
    value: 0.25,
    percent: true,
    max: 3,
  },
  {
    id: 'crumble',
    branch: 'attack',
    name: '塊くずし',
    text: '同じ武器が3つの塊でも勝手に発火する',
    value: 1,
    max: 1,
  },
  // Guard
  { id: 'vigor', branch: 'guard', name: '頑丈', text: '最大HP +{v}', value: 20, max: 5 },
  {
    id: 'bulwark',
    branch: 'guard',
    name: '盾の器',
    text: '盾の上限 +{v}%（最大HPに対して）',
    value: 0.1,
    percent: true,
    max: 3,
  },
  {
    id: 'rally',
    branch: 'guard',
    name: '立て直し',
    text: 'ボスを倒すとHPを{v}%回復',
    value: 0.15,
    percent: true,
    max: 2,
  },
  {
    id: 'ready',
    branch: 'guard',
    name: '備え',
    text: '最大HPの{v}%の盾を持って始まる',
    value: 0.1,
    percent: true,
    max: 3,
  },
  // Craft
  {
    id: 'element',
    branch: 'craft',
    name: '属性の心得',
    text: '属性のある武器のダメージ +{v}%',
    value: 0.1,
    percent: true,
    max: 5,
  },
  {
    id: 'combo',
    branch: 'craft',
    name: 'コンボ強化',
    text: 'コンボのダメージ +{v}%',
    value: 0.2,
    percent: true,
    max: 3,
  },
  {
    id: 'linger',
    branch: 'craft',
    name: '長びく災い',
    text: '状態異常が{v}秒長く続く',
    value: 1,
    max: 3,
  },
  { id: 'finisher', branch: 'craft', name: '奥義', text: '必殺技の倍率 +{v}', value: 0.5, max: 2 },
];

export const SKILL_BRANCHES: readonly SkillBranch[] = ['attack', 'guard', 'craft'];

export type SkillLevels = Partial<Record<SkillId, number>>;

export function skillLevel(levels: SkillLevels | undefined, id: SkillId): number {
  return levels?.[id] ?? 0;
}

/** The skill's whole effect at the levels held (0 without it) */
export function skillValue(levels: SkillLevels | undefined, id: SkillId): number {
  const def = SKILLS.find((x) => x.id === id)!;
  return def.value * Math.min(def.max, skillLevel(levels, id));
}

/** Points the next level costs: 1, 2, 3 … (a one-level skill at the end of a branch costs more) */
export function skillCost(levels: SkillLevels, id: SkillId): number {
  const def = SKILLS.find((x) => x.id === id)!;
  return def.max === 1 ? 5 : skillLevel(levels, id) + 1;
}

/** Points put into the tree so far */
export function skillSpent(levels: SkillLevels): number {
  let sum = 0;
  for (const def of SKILLS) {
    const lv = Math.min(def.max, skillLevel(levels, def.id));
    sum += def.max === 1 ? lv * 5 : (lv * (lv + 1)) / 2;
  }
  return sum;
}

/** The skill before this one in its branch (null: the first) */
function before(id: SkillId): SkillDef | null {
  const def = SKILLS.find((x) => x.id === id)!;
  const branch = SKILLS.filter((x) => x.branch === def.branch);
  return branch[branch.indexOf(def) - 1] ?? null;
}

export type SkillBlock = 'max' | 'locked' | 'points' | null;

/** Why the next level cannot be bought with these points to spare (null: it can) */
export function skillBlock(levels: SkillLevels, free: number, id: SkillId): SkillBlock {
  const def = SKILLS.find((x) => x.id === id)!;
  if (skillLevel(levels, id) >= def.max) return 'max';
  const prev = before(id);
  if (prev && skillLevel(levels, prev.id) < 1) return 'locked';
  return free < skillCost(levels, id) ? 'points' : null;
}

/** Buy the next level. Returns the new levels, or null when it cannot be bought */
export function buySkill(levels: SkillLevels, free: number, id: SkillId): SkillLevels | null {
  if (skillBlock(levels, free, id)) return null;
  return { ...levels, [id]: skillLevel(levels, id) + 1 };
}
