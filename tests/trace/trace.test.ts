import { describe, expect, it } from 'vitest';
import {
  TRACE,
  boostOf,
  canExtend,
  enemyAttack,
  longestPath,
  newRegionTrace,
  newTrace,
  reachableTechniques,
  replayTrace,
  takeRelic,
  traceCandidates,
  traceConsume,
  traceFire,
  traceRevive,
  traceTick,
  type TraceState,
} from '../../src/core/trace';
import type { Dir, ItemInstance } from '../../src/core/types';
import { basePower } from '../../src/core/power';
import { TECHNIQUE_MULT } from '../../src/data/techniques';
import {
  SKILL_NODES,
  SKILL_TOTAL_COST,
  buySkill,
  skillBlock,
  skillFx,
  skillSpent,
} from '../../src/data/traceSkills';

const gear = (defId: string, exits: Dir[] = [], uid = defId): ItemInstance => ({
  uid,
  defId,
  rarity: 'common',
  exits,
  rerollCount: 0,
});

const W = TRACE.board.w;

/** A run whose board is laid out by slot numbers (row first); the enemy is too tough to fall */
function run(set: ItemInstance[], rows: number[][]): TraceState {
  const s = newTrace(1, set);
  s.cells = rows.flat().map((slot, i) => ({ id: 1000 + i, slot, boosts: [] }));
  s.made = 2000;
  s.enemyMax = 1e9;
  s.enemyHp = 1e9;
  return s;
}

// Slots 0–3 spread so that no two neighbours (diagonals too) share one
const QUIET = [
  [0, 1, 0, 1, 0, 1],
  [2, 3, 2, 3, 2, 3],
  [0, 1, 0, 1, 0, 1],
  [2, 3, 2, 3, 2, 3],
  [0, 1, 0, 1, 0, 1],
];
const SET = [gear('sword'), gear('dagger'), gear('greatsword'), gear('torch'), gear('wood_shield')];

describe('the set', () => {
  it('keeps one weapon per kind; the other slots fall as ×', () => {
    const s = newTrace(3, [gear('sword', [], 'a'), gear('sword', [], 'b'), gear('dagger')]);
    expect(s.set.map((x) => x?.defId ?? null)).toEqual(['sword', 'dagger', null, null, null]);
    expect(s.cells.some((p) => p.slot === -1)).toBe(true);
    expect(s.cells.every((p) => p.slot < 2)).toBe(true);
  });

  it('offers the strongest piece of each kind, and no origin stones', () => {
    const strong: ItemInstance = { ...gear('sword', [], 'strong'), rarity: 'epic' };
    const c = traceCandidates([gear('sword', [], 'weak'), strong, gear('origin_stone')]);
    expect(c.map((x) => x.uid)).toEqual(['strong']);
  });

  it('knows which techniques a set can make', () => {
    expect(reachableTechniques(['sword', 'greatsword']).map((t) => t.id)).toEqual(['triple']);
    expect(reachableTechniques(['sword', 'dagger'])).toEqual([]);
  });
});

describe('tracing', () => {
  it('joins neighbours of the same weapon only, diagonals too', () => {
    const rows = QUIET.map((r) => r.slice());
    rows[0]![1] = 0;
    rows[1]![2] = 0;
    const s = run(SET, rows);
    expect(canExtend(s, [0], 1)).toBe(true);
    expect(canExtend(s, [0, 1], W + 2)).toBe(true); // diagonal
    expect(canExtend(s, [0], W)).toBe(false); // another weapon
    expect(canExtend(s, [0, 1], 0)).toBe(false); // already in the path
    expect(traceFire(s, [0, W])).toBeNull();
  });

  it('hits harder with every piece of the path', () => {
    const rows = QUIET.map((r) => r.slice());
    rows[0]![1] = 0;
    const s = run(SET, rows);
    const p = basePower(SET[0]!);
    const [wave] = traceFire(s, [0, 1, 2])!;
    expect(wave!.hits.map((h) => h.damage)).toEqual(
      [0, 1, 2].map((i) => Math.round(p * TRACE.growth ** i)),
    );
    expect(wave!.kind).toBe('trace');
  });

  it('turns defense gear into shield, up to the cap', () => {
    const rows = QUIET.map((r) => r.slice());
    rows[4]![0] = 4;
    const s = run(SET, rows);
    const [wave] = traceFire(s, [4 * W])!;
    expect(wave!.damage).toBe(0);
    expect(s.shield).toBe(basePower(SET[4]!));
    s.shield = s.heroMax;
    const rows2 = run(SET, rows);
    rows2.shield = rows2.heroMax * TRACE.shieldCap;
    traceFire(rows2, [4 * W]);
    expect(rows2.shield).toBe(rows2.heroMax * TRACE.shieldCap);
  });
});

describe('arrows', () => {
  it('leave a boost on the piece pointed at, paid when that piece fires', () => {
    const set = [gear('torch', ['down']), gear('sword'), gear('dagger'), gear('greatsword')];
    const s = run(set, QUIET);
    // Cell 0 is the torch (slot 0); below it is slot 2 (dagger)
    const target = s.cells[W]!;
    const [wave] = traceFire(s, [0])!;
    expect(wave!.boosts).toHaveLength(1);
    expect(target.boosts).toEqual([boostOf(set[0]!)]);
    expect(target.boosts[0]!.kind).toBe('element');
    // The target did not move (only the column's top was refilled); fire it
    expect(s.cells[W]).toBe(target);
    const [pay] = traceFire(s, [W])!;
    expect(pay!.damage).toBe(
      Math.round(basePower(set[2]!) + basePower(set[0]!) * TRACE.boostShare),
    );
    expect(s.stats.boostedTraces).toBe(1);
  });

  it('give nothing to a piece fired in the same path, and never more than the cap', () => {
    const rows = QUIET.map((r) => r.slice());
    rows[0]![1] = 0;
    const set = [gear('sword', ['right']), gear('dagger'), gear('greatsword'), gear('torch')];
    const s = run(set, rows);
    const after = s.cells[2]!; // right of the path's end
    after.boosts = [boostOf(set[0]!), boostOf(set[0]!), boostOf(set[0]!)];
    const [wave] = traceFire(s, [0, 1])!;
    expect(wave!.boosts).toEqual([]);
    expect(after.boosts).toHaveLength(TRACE.boostMax);
  });

  it('plain weapons give more power, defense gear gives shield', () => {
    expect(boostOf(gear('sword')).kind).toBe('power');
    expect(boostOf(gear('wood_shield')).kind).toBe('guard');
  });
});

describe('× pieces', () => {
  it('leave with a piece fired beside them', () => {
    const rows = QUIET.map((r) => r.slice());
    rows[0]![1] = -1;
    const s = run(SET, rows);
    const [wave] = traceFire(s, [0])!;
    expect(wave!.blocks.map((b) => b.cell)).toEqual([1]);
    expect(canExtend(s, [], 1) || s.cells[1]!.slot === -1).toBe(true);
  });
});

describe('techniques', () => {
  it('fire on the third trace of the right weapons', () => {
    const rows = QUIET.map((r) => r.slice()); // slot 0 sword, 1 dagger, 2 greatsword
    const s = run(SET, rows);
    const sword = 4 * W; // bottom row: nothing below moves
    const dagger = 4 * W + 1;
    expect(traceFire(s, [sword])![0]!.tech).toBeUndefined();
    expect(traceFire(s, [dagger])![0]!.tech).toBeUndefined();
    const great = s.cells.findIndex((p) => p.slot === 2);
    const wave = traceFire(s, [great])![0]!;
    expect(wave.tech).toBe('triple');
    // A greatsword is heavy: one piece alone is a short firing
    expect(wave.damage).toBe(
      Math.round(basePower(SET[2]!) * TECHNIQUE_MULT * TRACE.gear.heavyShort),
    );
    expect(s.history).toEqual([]);
  });
});

describe('falling', () => {
  it('keeps the board full and never fires a group no new piece joined', () => {
    // A big resting group of slot 0 in the bottom rows; fire one piece far from it
    const rows = QUIET.map((r) => r.slice());
    rows[4] = [0, 0, 0, 0, 0, 1];
    rows[3] = [2, 3, 2, 3, 2, 3];
    const s = run([gear('sword'), gear('dagger'), gear('greatsword'), gear('torch')], rows);
    for (let seed = 0; seed < 40; seed++) {
      const t = run(
        s.set.filter((x): x is ItemInstance => !!x),
        rows,
      );
      t.rng = newTrace(seed + 1, []).rng;
      const waves = traceFire(t, [5])!; // top right: a new piece lands at the top of column 5
      expect(t.cells).toHaveLength(W * TRACE.board.h);
      expect(new Set(t.cells.map((p) => p.id)).size).toBe(t.cells.length);
      for (const w of waves.slice(1)) {
        expect(w.kind).toBe('cascade');
        expect(w.hits.length).toBeGreaterThanOrEqual(TRACE.cascadeMin);
      }
      // The resting group of five is not next to the refilled cell, so it stays
      expect(t.cells.slice(4 * W, 4 * W + 5).every((p) => p.slot === 0)).toBe(true);
    }
  });

  it('fires a group a new piece completes', () => {
    const rows = QUIET.map((r) => r.slice());
    rows[1] = [0, 0, 0, 0, 3, 2]; // four of slot 0 under the top row
    const set = [gear('sword'), gear('dagger'), gear('greatsword'), gear('torch')];
    let seen = false;
    for (let seed = 1; seed < 200 && !seen; seed++) {
      const s = run(set, rows);
      s.rng = newTrace(seed, []).rng;
      const waves = traceFire(s, [1])!; // the refill lands on top of the four
      if (waves.length > 1) {
        seen = true;
        expect(waves[1]!.kind).toBe('cascade');
        expect(waves[1]!.hits.length).toBeGreaterThanOrEqual(5);
      }
    }
    expect(seen).toBe(true);
  });
});

describe('relics', () => {
  // Row 0: three swords in a line; row 1: a fourth under the third (a diagonal from the second)
  const rows = () => {
    const r = QUIET.map((x) => x.slice());
    r[0]![1] = 0;
    r[1]![3] = 0;
    return r;
  };
  const p = basePower(SET[0]!);
  const plain = (path: number[]) => traceFire(run(SET, rows()), path)![0]!;

  it('bell: the last piece of a trace fires twice', () => {
    const s = run(SET, rows());
    s.relics = ['bell'];
    const w = traceFire(s, [0, 1, 2])![0]!;
    expect(w.hits[2]!.damage).toBe(Math.round(p * TRACE.growth ** 2 * 2));
    expect(w.hits[0]!.damage).toBe(p);
    expect(w.relics).toEqual(['bell']);
  });

  it('eye: only a piece reached by a diagonal step hits harder', () => {
    const s = run(SET, rows());
    s.relics = ['eye'];
    const w = traceFire(s, [0, 1, 2, W + 3])![0]!;
    const base = plain([0, 1, 2, W + 3]);
    expect(w.hits.slice(0, 3).map((h) => h.damage)).toEqual(
      base.hits.slice(0, 3).map((h) => h.damage),
    );
    expect(w.hits[3]!.damage).toBe(Math.round(p * TRACE.growth ** 3 * TRACE.relic.eye));
  });

  it('fist: nothing for a short trace; fang heals from a long enough one', () => {
    const s = run(SET, rows());
    s.relics = ['fist', 'fang'];
    s.heroHp = 1;
    const w = traceFire(s, [0, 1, 2, W + 3])![0]!;
    expect(w.damage).toBe(plain([0, 1, 2, W + 3]).damage);
    expect(w.relics).toEqual(['fang']);
    expect(w.heal).toBe(Math.round(w.damage * TRACE.relic.fang));
    expect(s.heroHp).toBe(1 + w.heal);
  });

  it('are offered after every few enemies, and the run waits for the answer', () => {
    const s = run(SET, QUIET);
    s.level = TRACE.relic.every;
    s.enemyHp = 1;
    traceFire(s, [4 * W]);
    expect(s.offer).toHaveLength(TRACE.relic.offer);
    expect(traceFire(s, [4 * W + 1])).toBeNull();
    expect(traceTick(s, 100)).toEqual([]);
    expect(takeRelic(s, 'sweep')).toBe(false);
    const pick = s.offer![0]!;
    expect(takeRelic(s, pick)).toBe(true);
    expect(s.relics).toEqual([pick]);
    expect(s.offer).toBeNull();
  });
});

describe('region mode', () => {
  const HERO = { maxHp: 100, attackMult: 1, runTime: 30 };
  const region = (seed = 1): TraceState => {
    const s = newRegionTrace(seed, SET, 'grassland', HERO);
    s.cells = QUIET.flat().map((slot, i) => ({ id: 1000 + i, slot, boosts: [] }));
    s.made = 2000;
    return s;
  };

  it('starts on the first group with the main game numbers', () => {
    const s = region();
    const r = s.run!;
    expect(s.heroMax).toBe(100);
    expect(r.foes.length).toBeGreaterThanOrEqual(r.region.groupSize[0]);
    expect(r.foes.every((f) => !f.boss)).toBe(true);
    expect(r.timeLeft).toBe(30);
  });

  it('carries the rest of a firing through the group, but not into the next one', () => {
    const s = region();
    const r = s.run!;
    r.foes.forEach((f) => (f.hp = 1));
    const n = r.foes.length;
    const before = r.groups.length;
    const w = traceFire(s, [4 * W])![0]!; // one sword: far more than 1 HP each
    expect(w.foes!.killed).toHaveLength(n);
    expect(r.groups.length + (r.bossCame ? 1 : 0)).toBe(before - 1 + (r.bossCame ? 1 : 0));
    expect(r.foes[0]!.hp).toBe(r.foes[0]!.maxHp);
    expect(r.kills).toBe(n);
    expect(r.gold).toBe(n * r.region.goldPerKill);
  });

  it('gives time and offers relics for a boss, and ends on the timer', () => {
    const s = region();
    const r = s.run!;
    r.groups = [];
    r.foes.forEach((f) => (f.hp = 1));
    traceFire(s, [4 * W]);
    expect(r.foes.some((f) => f.boss)).toBe(true);
    r.foes.forEach((f) => (f.hp = 1));
    const w = traceFire(s, [4 * W + 1])![0]!;
    expect(w.foes!.bossKilled).toBe(true);
    expect(r.bosses).toBe(1);
    expect(r.loop).toBe(2);
    expect(r.timeLeft).toBe(39.5); // a group beaten whole (+1.5), then the boss (+8)
    expect(r.sweeps).toBe(1);
    expect(s.offer).not.toBeNull();
    takeRelic(s, null);
    r.foes.forEach((f) => (f.clock = 1e9));
    traceTick(s, 40);
    expect(s.over).toBe(true);
    expect(r.reason).toBe('timeout');
  });

  it('reads statuses once per firing: oil then fire explodes, and the status is used up', () => {
    const set = [gear('oil_bottle'), gear('torch'), gear('sword'), gear('dagger'), gear('bow')];
    const s = newRegionTrace(1, set, 'grassland', HERO);
    s.cells = QUIET.flat().map((slot, i) => ({ id: 1000 + i, slot, boosts: [] }));
    s.made = 2000;
    const r = s.run!;
    const f = r.foes[0]!;
    f.hp = f.maxHp = 1e6;
    f.clock = 1e9;
    traceFire(s, [4 * W]); // the oil bottle (slot 0)
    expect([...f.statuses.keys()]).toEqual(['oil']);
    const before = f.hp;
    const torch = s.cells.findIndex((p) => p.slot === 1);
    const w = traceFire(s, [torch])![0]!;
    expect(w.foes!.combos).toHaveLength(1);
    expect(before - f.hp).toBeCloseTo(w.damage * 2, 5);
    expect(f.statuses.has('oil')).toBe(false);
  });

  it('poison bites between firings and can finish an enemy', () => {
    const set = [gear('poison_dagger'), gear('sword'), gear('dagger'), gear('bow')];
    const s = newRegionTrace(1, set, 'grassland', HERO);
    s.cells = QUIET.flat().map((slot, i) => ({ id: 1000 + i, slot, boosts: [] }));
    s.made = 2000;
    const r = s.run!;
    r.foes.forEach((x) => (x.clock = 1e9));
    const f = r.foes[0]!;
    const w = traceFire(s, [4 * W])![0]!;
    if (r.foes[0] !== f) return; // the dagger alone beat it: nothing to poison
    expect(f.statuses.has('poison')).toBe(true);
    expect(f.poisonDps).toBeGreaterThan(0);
    const kills = r.kills;
    f.hp = 0.001;
    traceTick(s, 0.1);
    expect(r.kills).toBe(kills + 1);
    expect(w.foes!.front!.statuses).toEqual(['poison']);
  });

  it('uses consumables: a bomb hits everyone, stopped time holds the timer', () => {
    const s = region();
    const r = s.run!;
    r.foes.forEach((f) => {
      f.hp = 1;
      f.clock = 1e9;
    });
    const n = r.foes.length;
    expect(traceConsume(s, 'bombAll')).toBe(true);
    expect(r.kills).toBe(n);
    expect(traceConsume(s, 'timeStop')).toBe(true);
    const t0 = r.timeLeft;
    traceTick(s, 2);
    expect(r.timeLeft).toBe(t0);
    r.foes.forEach((f) => (f.clock = 1e9));
    traceTick(s, 2);
    expect(r.timeLeft).toBeCloseTo(t0 - 1, 6);
  });

  it('lets only the front two attack', () => {
    const s = region();
    const r = s.run!;
    r.foes.forEach((f) => {
      f.clock = 0.1;
      f.interval = 1e9;
      f.atk = 1;
    });
    expect(traceTick(s, 0.2)).toHaveLength(2);
  });
});

describe('replay', () => {
  const cfg = {
    seed: 77,
    set: SET,
    regionId: 'grassland',
    hero: { maxHp: 100, attackMult: 1, runTime: 30, skills: { dmg: 0.1, startRelic: 1 } },
  };

  /** A bot's run: the longest trace again and again, after a second of thought */
  function botRun(): TraceState {
    const s = newRegionTrace(cfg.seed, cfg.set, cfg.regionId, cfg.hero);
    let guard = 0;
    while (!s.over && guard++ < 2000) {
      if (s.offer) takeRelic(s, s.offer[0]!);
      traceTick(s, 1.3);
      if (s.over) break;
      const path = longestPath(s);
      if (path.length) traceFire(s, path);
      if (guard === 3) traceConsume(s, 'heal');
    }
    return s;
  }

  it('plays a run again from its inputs, to the same end', () => {
    const a = botRun();
    expect(a.inputs.length).toBeGreaterThan(5);
    const b = replayTrace(cfg, a.inputs)!;
    expect(b).not.toBeNull();
    expect(b.ticks).toBe(a.ticks);
    expect(b.run!.totalDamage).toBe(a.run!.totalDamage);
    expect(b.run!.loop).toBe(a.run!.loop);
    expect(b.run!.reason).toBe(a.run!.reason);
    expect(b.run!.drops.map((d) => d.defId)).toEqual(a.run!.drops.map((d) => d.defId));
    expect(b.heroHp).toBe(a.heroHp);
  });

  it('refuses inputs that do not fit the run', () => {
    const a = botRun();
    const fire = a.inputs.findIndex((x) => x.k === 'fire');
    const early = a.inputs.map((x, i) => (i === fire + 2 ? { ...x, t: 0 } : x));
    expect(replayTrace(cfg, early)).toBeNull();
    const bad = a.inputs.map((x, i) =>
      i === fire && x.k === 'fire' ? { ...x, path: [0, 29] } : x,
    );
    expect(replayTrace(cfg, bad)).toBeNull();
    // A stronger hero than the one the run was played with gives another run: the inputs stop fitting
    const other = replayTrace({ ...cfg, seed: 78 }, a.inputs);
    expect(other === null || other.run!.totalDamage !== a.run!.totalDamage).toBe(true);
  });
});

describe('the skill web', () => {
  it('has about 60 nodes, all reachable from the start, none bought twice', () => {
    expect(SKILL_NODES.length).toBe(61);
    expect(new Set(SKILL_NODES.map((n) => n.id)).size).toBe(61);
    let owned: string[] = [];
    for (;;) {
      const next = SKILL_NODES.find((n) => buySkill(owned, 9999, n.id));
      if (!next) break;
      owned = buySkill(owned, 9999, next.id)!;
    }
    expect(owned).toHaveLength(61);
    expect(skillSpent(owned)).toBe(SKILL_TOTAL_COST);
  });

  it('sells only a node that touches a held one, for its cost', () => {
    expect(skillBlock([], 99, 'a02')).toBe('far');
    expect(skillBlock([], 0, 'a0c')).toBe('points');
    const owned = buySkill([], 1, 'a0c')!;
    expect(skillBlock(owned, 99, 'a0c')).toBe('owned');
    expect(skillBlock(owned, 99, 'a02')).toBeNull();
    expect(skillBlock(owned, 99, 'a1c')).toBeNull(); // the ring of basics is joined
    expect(skillFx(owned).hp).toBe(20);
  });

  it('changes the run: more HP, a shield to start with, harder hits', () => {
    const hero = { maxHp: 100, attackMult: 1, runTime: 30 };
    const plain = newRegionTrace(1, SET, 'grassland', hero);
    const grown = newRegionTrace(1, SET, 'grassland', {
      ...hero,
      skills: { dmg: 0.2, hp: 20, startShield: 0.1, time: 2 },
    });
    expect(grown.heroMax).toBe(120);
    expect(grown.shield).toBe(12);
    expect(grown.run!.timeLeft).toBe(32);
    for (const s of [plain, grown]) {
      s.cells = QUIET.flat().map((slot, i) => ({ id: 1000 + i, slot, boosts: [] }));
      s.run!.foes[0]!.hp = s.run!.foes[0]!.maxHp = 1e6;
    }
    const a = traceFire(plain, [4 * W])![0]!.damage;
    const b = traceFire(grown, [4 * W])![0]!.damage;
    expect(b).toBe(Math.round(a * 1.2));
  });

  it('pays the arm of the weapon traced, and the same weapon twice in a row', () => {
    const hero = { maxHp: 100, attackMult: 1, runTime: 30 };
    const s = newRegionTrace(1, SET, 'grassland', { ...hero, skills: { arm0: 0.5, repeat: 1 } });
    s.cells = QUIET.flat().map((slot, i) => ({ id: 1000 + i, slot, boosts: [] }));
    s.made = 2000;
    const p = basePower(SET[0]!); // sword: the physical arm
    expect(traceFire(s, [4 * W])![0]!.damage).toBe(Math.round(p * 1.5));
    const again = s.cells.findIndex((c) => c.slot === 0);
    expect(traceFire(s, [again])![0]!.damage).toBe(Math.round(p * 1.5 * 2));
  });
});

describe('the enemy', () => {
  it('attacks on its own clock; the shield takes the hit first', () => {
    const s = run(SET, QUIET);
    const atk = enemyAttack(s);
    s.shield = atk / 2;
    expect(traceTick(s, TRACE.enemyInterval - 0.1)).toEqual([]);
    const hits = traceTick(s, 0.2);
    expect(hits).toEqual([{ damage: atk, blocked: atk / 2 }]);
    expect(s.shield).toBe(0);
    expect(s.heroHp).toBe(s.heroMax - atk / 2);
  });

  it('ends the run when the hero falls', () => {
    const s = run(SET, QUIET);
    s.heroHp = 1;
    traceTick(s, TRACE.enemyInterval + 0.1);
    expect(s.over).toBe(true);
    expect(traceFire(s, [0])).toBeNull();
  });
});

describe('what kinds of gear do', () => {
  const HERO = { maxHp: 100, attackMult: 1, runTime: 30 };
  const G = TRACE.gear;
  /** A region run with this weapon in slot 0, on a board where nothing fires by itself */
  const field = (defId: string, extra: Partial<ItemInstance> = {}): TraceState => {
    const set = [{ ...gear(defId), ...extra }, gear('dagger'), gear('sword'), gear('torch')];
    const s = newRegionTrace(1, set, 'grassland', HERO);
    s.cells = QUIET.flat().map((slot, i) => ({ id: 1000 + i, slot, boosts: [] }));
    s.made = 2000;
    return s;
  };
  /** Three enemies of the same HP, none a boss */
  const three = (s: TraceState, hp: number) => {
    const r = s.run!;
    r.foes = r.foes.slice(0, 1);
    while (r.foes.length < 3)
      r.foes.push({ ...r.foes[0]!, id: 900 + r.foes.length, statuses: new Map() });
    r.foes.forEach((f) => {
      f.hp = hp;
      f.maxHp = hp;
    });
    r.groupSize = 3;
    return r;
  };
  const one = 4 * W; // a slot-0 piece on the bottom row

  it('a spear sends what is left past a kill on for more', () => {
    const s = field('spear');
    const r = three(s, 1e6);
    const p = basePower(s.set[0]!);
    r.foes[0]!.hp = p / 2;
    traceFire(s, [one]);
    expect(r.foes).toHaveLength(2);
    expect(r.foes[0]!.hp).toBeCloseTo(1e6 - (p / 2) * G.pierce[1]!, 3);
  });

  it('an axe hits the two in front; a staff half behind; a bell everyone for a share', () => {
    for (const [id, shares] of [
      ['axe', [1, G.sweep, 0]],
      ['flame_staff', [1, G.splash, 0]],
      ['thunder_bell', [G.all, G.all, G.all]],
    ] as const) {
      const s = field(id, { rarity: 'rare' });
      const r = three(s, 1e6);
      const w = traceFire(s, [one])![0]!;
      expect(r.foes.map((f) => Math.round(1e6 - f.hp))).toEqual(
        shares.map((x) => Math.round(w.damage * x)),
      );
      expect(r.totalDamage).toBeCloseTo(w.damage * shares.reduce<number>((a, b) => a + b, 0), 3);
    }
  });

  it('twin blades start a step ahead; heavy gear wants four pieces; a holy sword likes diagonals', () => {
    const twin = field('twin_blades', { rarity: 'rare' });
    three(twin, 1e9);
    expect(traceFire(twin, [one])![0]!.damage).toBe(
      Math.round(basePower(twin.set[0]!) * TRACE.growth),
    );
    const heavy = field('greatsword', { rarity: 'rare' });
    three(heavy, 1e9);
    heavy.cells.forEach((c, i) => (c.slot = i < 4 ? 0 : c.slot === 0 ? 1 : c.slot));
    const p = basePower(heavy.set[0]!);
    const w = traceFire(heavy, [0, 1, 2, 3])![0]!;
    expect(w.hits[0]!.damage).toBe(Math.round(p * G.heavyLong));
    const holy = field('holy_sword', { rarity: 'epic' });
    three(holy, 1e9);
    holy.cells[4 * W]!.slot = 0;
    holy.cells[3 * W + 1]!.slot = 0;
    const hw = traceFire(holy, [4 * W, 3 * W + 1])![0]!;
    expect(hw.hits[1]!.damage).toBe(
      Math.round(basePower(holy.set[0]!) * TRACE.growth * G.holyDiag),
    );
  });

  it('a vampire sword heals, a dragon fang doubles on a boss, light gear stops the clock', () => {
    const vamp = field('vampire_sword', { rarity: 'epic' });
    three(vamp, 1e9);
    vamp.heroHp = 10;
    const w = traceFire(vamp, [one])![0]!;
    expect(w.heal).toBe(Math.round(w.damage * 0.08));
    expect(vamp.heroHp).toBe(10 + w.heal);

    const fang = field('dragon_fang', { rarity: 'legendary' });
    const r = three(fang, 1e9);
    r.foes[0]!.boss = true;
    const fw = traceFire(fang, [one])![0]!;
    expect(1e9 - r.foes[0]!.hp).toBeCloseTo(fw.damage * 2, 3);

    const light = field('dagger');
    const lr = three(light, 1e9);
    traceFire(light, [one]);
    expect(lr.stopLeft).toBe(G.lightStop);
    const t0 = lr.timeLeft;
    traceTick(light, G.lightStop);
    expect(lr.timeLeft).toBeCloseTo(t0, 5);
  });

  it('a counter shield gives back what the hero took; the gate keeps the shield whole', () => {
    const s = field('counter_shield', { rarity: 'rare' });
    const r = three(s, 1e9);
    r.foes.forEach((f) => {
      f.atk = 10;
      f.clock = 0.01;
      f.interval = 100;
    });
    traceTick(s, 0.1);
    expect(s.counter).toBe(20); // the two in front
    const w = traceFire(s, [one])![0]!;
    expect(w.damage).toBe(20);
    expect(s.counter).toBe(0);

    const gate = field('aegis_gate', { rarity: 'legendary' });
    const gr = three(gate, 1e9);
    traceFire(gate, [one]);
    const shield = gate.shield;
    expect(shield).toBeGreaterThan(0);
    gr.foes.forEach((f) => {
      f.atk = 1;
      f.clock = 0.01;
      f.interval = 100;
    });
    traceTick(gate, 0.1);
    expect(gate.shield).toBe(shield);
    expect(gate.heroHp).toBe(gate.heroMax);
  });

  it('the ring in the set grows with every firing that started by itself', () => {
    const s = field('ouroboros', { rarity: 'legendary' });
    three(s, 1e9);
    // Four slot-1 pieces in a column fall together once the piece under them fires
    s.rise = 3;
    const w = traceFire(s, [one])![0]!;
    expect(w.damage).toBe(Math.round(basePower(s.set[0]!) * (1 + 3 * G.rise)));
  });

  it('the horn takes every piece of the weapon along; the coin boosts what falls; a fallen hero can be picked up once', () => {
    const s = field('sword');
    const r = three(s, 1e9);
    const mine = s.cells.filter((p) => p.slot === 0).length;
    expect(traceConsume(s, 'rally')).toBe(true);
    expect(traceConsume(s, 'rally')).toBe(false);
    const w = traceFire(s, [one])![0]!;
    expect(w.hits).toHaveLength(mine);
    expect(s.rally).toBe(false);

    expect(traceConsume(s, 'critUp')).toBe(true);
    const made = s.made;
    traceFire(s, [s.cells.findIndex((p) => p.slot >= 0)]);
    const born = s.cells.filter((p) => p.id >= made && p.slot >= 0);
    expect(born.length).toBeGreaterThan(0);
    expect(born.every((p) => p.boosts.length >= 1)).toBe(true);

    expect(traceRevive(s, 10)).toBe(false);
    s.heroHp = 1;
    r.foes.forEach((f) => {
      f.atk = 50;
      f.clock = 0.01;
    });
    s.shield = 0;
    r.stopLeft = 0;
    traceTick(s, 0.1);
    expect(s.over).toBe(true);
    const t0 = r.timeLeft;
    expect(traceRevive(s, 10)).toBe(true);
    expect(s.over).toBe(false);
    expect(s.heroHp).toBe(s.heroMax);
    expect(r.timeLeft).toBeCloseTo(t0 + 10, 5);
    s.heroHp = 0;
    s.over = true;
    r.reason = 'dead';
    expect(traceRevive(s, 10)).toBe(false);
  });
});
