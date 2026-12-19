// ランキングに送る記録と、その確認（純粋な関数。サーバーの Cloud Functions も同じものを使う）
//
// 送るもの: 乱数の種・地域・セット（落ちてくる武器、5つまで）・操作の記録（なぞった道筋など）・結果。
// エンドレスは勇者の強化とスキルの節も（出撃したときの値）。
// サーバーは装備と強化が正しい範囲かを確かめ、同じ出撃を最初から再生して、結果が一致したときだけ記録する。
import { HERO, SIM, UPGRADES } from '../config/balance';
import { validBonus } from './bonus';
import { validCalls } from './calls';
import { shapeAllowed } from './shapes';
import { validStars } from './awaken';
import { currentChallenge, itemViolation } from './challenge';
import { heroFrom } from './economy';
import { allowsRarity } from './loot';
import {
  TRACE,
  TRACE_REPLAY,
  replayTrace,
  traceUsable,
  type TraceHero,
  type TraceInput,
  type TraceRunConfig,
  type TraceState,
} from './trace';
import { DIRS, type ItemInstance } from './types';
import type { ChallengeRules } from '../data/challenges';
import { getItemDef } from '../data/items';
import { ENDLESS, REGIONS } from '../data/regions';
import { skillFx, validOwned } from '../data/traceSkills';
import { k, locale, t } from '../i18n';
import type { RewardBand } from './names';

/**
 * 2 → 3 (2026-11-21): the origin stones became flow stones. 3 → 4 (2026-11-21): the chain
 * multiplier has no cap. 4 → 5 (2026-11-26): bigger boards, gear shapes and 呼応 replace affixes.
 * 5 → 6 (2026-12-19): the trace battle replaces the automatic one (a set instead of a board).
 * Older records replay differently
 */
export const SUBMISSION_VERSION = 6;

export type RankMode = 'challenge' | 'endless';

/** 勇者の強さのもとになる強化（エンドレスだけ。挑戦は最初の強さ） */
export interface HeroBasis {
  maxHp: number;
  atb: number;
  attack: number;
  runTime: number;
}

export interface ScoreSubmission {
  v: number;
  mode: RankMode;
  /** 挑戦の期間の番号、またはエンドレスのシーズン（月） */
  season: number;
  seed: number;
  regionId: string;
  /** The set: the weapons that fell, in slot order */
  set: ItemInstance[];
  hero: HeroBasis | null;
  /** Endless only (null in a challenge): the skill web's nodes held when the run began */
  skills: string[] | null;
  inputs: TraceInput[];
  /** 端末で出た結果 */
  claim: { totalDamage: number; reachedLoop: number; ticks: number; maxStep: number };
}

/** エンドレスのシーズン（UTC の年×12＋月）。毎月切り替わる */
export function endlessSeason(now: number): number {
  const d = new Date(now);
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
}

/** 並べ替えの値（大きいほど上）。挑戦は合計ダメージ、エンドレスは到達周回→合計ダメージ */
export function rankScore(mode: RankMode, r: { totalDamage: number; reachedLoop: number }): number {
  const dmg = Math.floor(r.totalDamage);
  return mode === 'challenge' ? dmg : r.reachedLoop * 1e12 + Math.min(dmg, 1e12 - 1);
}

/**
 * The hero of a ranked run, the same on the device and on the server. Ranked runs give no gear or
 * gold and have no goblin and no consumables; a challenge also has no relics, no upgrades and no
 * skills (the same for everyone)
 */
export function rankedHero(
  mode: RankMode,
  hero: HeroBasis | null,
  skills: readonly string[] | null,
): TraceHero {
  const flags = { noLoot: true, noGoblin: true, noItems: true };
  if (mode === 'challenge' || !hero)
    return {
      maxHp: HERO.maxHp,
      attackMult: 1,
      runTime: SIM.runDuration,
      noRelics: true,
      ...flags,
    };
  const h = heroFrom(hero, 0);
  return {
    maxHp: h.maxHp,
    attackMult: h.attackMult,
    runTime: h.runTime ?? SIM.runDuration,
    skills: skillFx(skills ?? []),
    ...flags,
  };
}

/** Whether a challenge lets this gear into the set */
export function allowedInChallenge(it: ItemInstance, rules: ChallengeRules): boolean {
  return traceUsable(it) && itemViolation(it, rules) === null;
}

/** 端末側: 終わった出撃から、送る記録を作る */
export function buildSubmission(
  mode: RankMode,
  season: number,
  cfg: TraceRunConfig,
  hero: HeroBasis | null,
  skills: readonly string[] | null,
  s: TraceState,
): ScoreSubmission {
  return {
    v: SUBMISSION_VERSION,
    mode,
    season,
    seed: cfg.seed,
    regionId: cfg.regionId,
    set: cfg.set.map((i) => stripUndefined({ ...i, locked: undefined })),
    hero: mode === 'endless' ? hero : null,
    skills: mode === 'endless' ? [...(skills ?? [])] : null,
    inputs: s.inputs.slice(),
    claim: {
      totalDamage: s.run?.totalDamage ?? 0,
      reachedLoop: s.run?.loop ?? 1,
      ticks: s.ticks,
      maxStep: s.run?.maxTrace ?? 0,
    },
  };
}

function stripUndefined<T extends object>(o: T): T {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;
}

export type VerifyResult =
  | { ok: true; score: number; totalDamage: number; reachedLoop: number }
  | { ok: false; reason: string };

/**
 * サーバー側: 送られた記録を確かめる。now は受け付けた時刻、challengeStart は挑戦の開始日時（ミリ秒）
 */
export function verifySubmission(
  sub: ScoreSubmission,
  now: number,
  challengeStart: number | null,
): VerifyResult {
  const no = (reason: string): VerifyResult => ({ ok: false, reason });
  if (sub.v !== SUBMISSION_VERSION) return no('version');
  if (!Number.isInteger(sub.seed) || sub.seed < 0) return no('seed');

  // 期間と地域
  let rules: ChallengeRules | null = null;
  if (sub.mode === 'challenge') {
    const ch = currentChallenge(now, challengeStart);
    // 期間の切り替わりの直前に出撃した分は、前の期間として受け付ける（10分まで）
    const prev = currentChallenge(now - 10 * 60 * 1000, challengeStart);
    const okCh = [ch, prev].find((c) => c && c.period === sub.season);
    if (!okCh) return no('season');
    if (sub.seed !== okCh.seed || sub.regionId !== okCh.def.regionId) return no('challenge');
    if (sub.hero !== null) return no('hero');
    if (sub.skills !== null) return no('skills');
    rules = okCh.def.rules;
  } else if (sub.mode === 'endless') {
    const s = endlessSeason(now);
    if (sub.season !== s && sub.season !== endlessSeason(now - 10 * 60 * 1000)) return no('season');
    if (sub.regionId !== ENDLESS.id) return no('region');
    if (!sub.hero || !validHero(sub.hero)) return no('hero');
    if (!Array.isArray(sub.skills) || !validOwned(sub.skills)) return no('skills');
  } else return no('mode');

  // セット: 5つまで、攻撃か防御の装備、種類はそれぞれ1つ
  if (!Array.isArray(sub.set) || sub.set.length < 1 || sub.set.length > TRACE.slots)
    return no('set');
  const kinds = new Set<string>();
  for (const it of sub.set) {
    if (!validItem(it) || !traceUsable(it) || kinds.has(it.defId)) return no('item');
    kinds.add(it.defId);
    if (rules && !allowedInChallenge(it, rules)) return no('rules');
  }

  // 再生して、結果が同じか
  if (!Array.isArray(sub.inputs) || sub.inputs.length > TRACE_REPLAY.maxInputs) return no('inputs');
  if (!sub.inputs.every(validInput)) return no('inputs');
  const s = replayTrace(
    {
      seed: sub.seed,
      set: sub.set,
      regionId: sub.regionId,
      hero: rankedHero(sub.mode, sub.hero, sub.skills),
    },
    sub.inputs,
  );
  if (!s || !s.run) return no('replay');
  const r = s.run;
  const c = sub.claim;
  if (
    !c ||
    c.reachedLoop !== r.loop ||
    c.ticks !== s.ticks ||
    c.maxStep !== r.maxTrace ||
    Math.abs(c.totalDamage - r.totalDamage) > 1e-6 * Math.max(1, r.totalDamage)
  )
    return no('mismatch');
  return {
    ok: true,
    score: rankScore(sub.mode, { totalDamage: r.totalDamage, reachedLoop: r.loop }),
    totalDamage: r.totalDamage,
    reachedLoop: r.loop,
  };
}

function validInput(i: TraceInput): boolean {
  if (!i || typeof i !== 'object' || !Number.isInteger(i.t) || i.t < 0) return false;
  if (i.k === 'fire')
    return (
      Array.isArray(i.path) &&
      i.path.length >= 1 &&
      i.path.length <= TRACE.board.w * TRACE.board.h &&
      i.path.every((c) => Number.isInteger(c) && c >= 0 && c < TRACE.board.w * TRACE.board.h)
    );
  if (i.k === 'relic') return i.id === null || typeof i.id === 'string';
  return i.k === 'retreat';
}

function validHero(h: HeroBasis): boolean {
  const late = REGIONS.length - 3;
  const ok = (v: number, id: 'maxHp' | 'atb' | 'attack' | 'runTime') => {
    const d = UPGRADES[id];
    const max = d.maxLevel + (d.perRegionLevels ?? 0) * late;
    return Number.isInteger(v) && v >= 0 && v <= max;
  };
  return (
    ok(h.maxHp, 'maxHp') && ok(h.atb, 'atb') && ok(h.attack, 'attack') && ok(h.runTime, 'runTime')
  );
}

function validItem(it: ItemInstance): boolean {
  if (!it || typeof it.uid !== 'string' || typeof it.defId !== 'string') return false;
  let def;
  try {
    def = getItemDef(it.defId);
  } catch {
    return false;
  }
  if (!allowsRarity(it.defId, it.rarity)) return false;
  if (!Array.isArray(it.exits) || new Set(it.exits).size !== it.exits.length) return false;
  if (!it.exits.every((d) => DIRS.includes(d))) return false;
  // 出口の数: アーティファクトは決まった数、ほかは4つまで（合成で増えることがある）
  if (def.artifact && it.exits.length !== def.artifact.exits.length) return false;
  return validBonus(it) && shapeAllowed(it) && validCalls(it) && validStars(it);
}

/** Season name in the current language ('challenge-3' → '挑戦 第4回', 'endless-24323' → 'エンドレス 2026年12月') */
export function seasonLabel(sid: string): string {
  const [mode, n] = sid.split('-');
  const v = Number(n);
  if (mode === 'challenge') return t('挑戦 第{n}回', { n: v + 1 });
  const month = new Date(Date.UTC(Math.floor(v / 12), v % 12, 1)).toLocaleDateString(locale(), {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
  return t('エンドレス {month}', { month });
}

/** Reward per rank band (nothing that makes you stronger: gold and a title). Text goes through t() */
export const RANK_REWARDS: Record<
  RewardBand,
  { gold: number; title: string | null; label: string }
> = {
  top1: { gold: 30000, title: k('上位1%'), label: k('上位1%') },
  top10: { gold: 15000, title: k('上位10%'), label: k('上位10%') },
  top50: { gold: 8000, title: k('上位50%'), label: k('上位50%') },
  joined: { gold: 3000, title: null, label: k('参加') },
};

/** A title is saved as an id ('challenge-3|top1') and shown in the current language */
export function titleId(season: string, band: RewardBand): string {
  return `${season}|${band}`;
}

export function titleText(id: string): string {
  const [season, band] = id.split('|');
  const title = RANK_REWARDS[band as RewardBand]?.title;
  if (!season || !title) return id;
  return t('{season} {title}', { season: seasonLabel(season), title: t(title) });
}
