import { describe, expect, it } from 'vitest';
import { challengeOfPeriod, currentChallenge } from '../../src/core/challenge';
import {
  SUBMISSION_VERSION,
  allowedInChallenge,
  buildSubmission,
  endlessSeason,
  rankScore,
  rankedHero,
  verifySubmission,
  type HeroBasis,
  type RankMode,
  type ScoreSubmission,
} from '../../src/core/ranking';
import {
  longestPath,
  newRegionTrace,
  takeRelic,
  traceFire,
  traceTick,
  type TraceRunConfig,
} from '../../src/core/trace';
import type { ItemInstance } from '../../src/core/types';

const gear = (defId: string, rarity: ItemInstance['rarity'] = 'common'): ItemInstance => ({
  uid: defId,
  defId,
  rarity,
  exits: ['right'],
  rerollCount: 0,
});
const SET = [gear('sword'), gear('dagger'), gear('bow'), gear('torch'), gear('wood_shield')];
const START = Date.UTC(2026, 0, 1);
const NOW = START + 1000;
const BASIS: HeroBasis = { maxHp: 2, atb: 0, attack: 3, runTime: 1 };
const OWNED = ['a0c', 'a02', 'a1c'];

/** A bot plays a ranked run and builds the record a device would send */
function record(mode: RankMode, set = SET): ScoreSubmission {
  const ch = currentChallenge(NOW, START)!;
  const basis = mode === 'endless' ? BASIS : null;
  const owned = mode === 'endless' ? OWNED : null;
  const cfg: TraceRunConfig = {
    seed: mode === 'challenge' ? ch.seed : 4242,
    set,
    regionId: mode === 'challenge' ? ch.def.regionId : 'endless',
    hero: rankedHero(mode, basis, owned),
  };
  const s = newRegionTrace(cfg.seed, cfg.set, cfg.regionId, cfg.hero);
  let guard = 0;
  while (!s.over && guard++ < 3000) {
    if (s.offer) takeRelic(s, s.offer[0]!);
    traceTick(s, 1.2);
    if (s.over) break;
    const path = longestPath(s);
    if (path.length) traceFire(s, path);
  }
  const season = mode === 'challenge' ? ch.period : endlessSeason(NOW);
  return buildSubmission(mode, season, cfg, basis, owned, s);
}

describe('ランキングの記録', () => {
  it('挑戦: 端末の記録を再生して、同じ結果なら受け付ける', () => {
    const sub = record('challenge');
    expect(sub.v).toBe(SUBMISSION_VERSION);
    expect(sub.hero).toBeNull();
    expect(sub.skills).toBeNull();
    const res = verifySubmission(sub, NOW, START);
    expect(res).toEqual({
      ok: true,
      score: rankScore('challenge', sub.claim),
      totalDamage: sub.claim.totalDamage,
      reachedLoop: sub.claim.reachedLoop,
    });
  });

  it('エンドレス: 強化とスキルを込みで再生する', () => {
    const sub = record('endless');
    expect(sub.hero).toEqual(BASIS);
    expect(sub.skills).toEqual(OWNED);
    expect(verifySubmission(sub, NOW, START).ok).toBe(true);
    // The same record without its skills is another run
    expect(verifySubmission({ ...sub, skills: [] }, NOW, START).ok).toBe(false);
  });

  it('水増しした結果・手を加えた操作は受け付けない', () => {
    const sub = record('challenge');
    const more = { ...sub, claim: { ...sub.claim, totalDamage: sub.claim.totalDamage * 2 } };
    expect(verifySubmission(more, NOW, START)).toEqual({ ok: false, reason: 'mismatch' });
    const cut = { ...sub, inputs: sub.inputs.slice(0, -1) };
    expect(verifySubmission(cut, NOW, START).ok).toBe(false);
    const idx = sub.inputs.findIndex((x) => x.k === 'fire');
    const bent = {
      ...sub,
      inputs: sub.inputs.map((x, i) => (i === idx ? { ...x, path: [0, 29] } : x)),
    };
    expect(verifySubmission(bent, NOW, START)).toEqual({ ok: false, reason: 'replay' });
  });

  it('期間・種・地域・版が違う記録は受け付けない', () => {
    const sub = record('challenge');
    expect(verifySubmission({ ...sub, v: 5 }, NOW, START).ok).toBe(false);
    expect(verifySubmission({ ...sub, season: sub.season + 1 }, NOW, START).ok).toBe(false);
    expect(verifySubmission({ ...sub, seed: sub.seed + 1 }, NOW, START).ok).toBe(false);
    expect(verifySubmission(sub, NOW, null).ok).toBe(false);
    const endless = record('endless');
    expect(verifySubmission({ ...endless, regionId: 'grassland' }, NOW, START).ok).toBe(false);
  });

  it('セット: 6つ以上・同じ種類2つ・起点石・挑戦の制限に合わない装備は受け付けない', () => {
    const sub = record('challenge');
    const six = [...SET, gear('mace')];
    expect(verifySubmission({ ...sub, set: six }, NOW, START)).toEqual({
      ok: false,
      reason: 'set',
    });
    const twin = [SET[0]!, { ...SET[0]!, uid: 'x' }];
    expect(verifySubmission({ ...sub, set: twin }, NOW, START)).toEqual({
      ok: false,
      reason: 'item',
    });
    const stone = [gear('origin_stone')];
    expect(verifySubmission({ ...sub, set: stone }, NOW, START).ok).toBe(false);
    const rules = challengeOfPeriod(sub.season).rules;
    const tooRare = gear('greatsword', 'epic');
    if (!allowedInChallenge(tooRare, rules))
      expect(verifySubmission({ ...sub, set: [tooRare] }, NOW, START)).toEqual({
        ok: false,
        reason: 'rules',
      });
  });

  it('エンドレス: ありえない強化・つながっていないスキルは受け付けない', () => {
    const sub = record('endless');
    const strong = { ...sub, hero: { ...BASIS, attack: 9999 } };
    expect(verifySubmission(strong, NOW, START)).toEqual({ ok: false, reason: 'hero' });
    const loose = { ...sub, skills: ['a0B'] };
    expect(verifySubmission(loose, NOW, START)).toEqual({ ok: false, reason: 'skills' });
  });
});
