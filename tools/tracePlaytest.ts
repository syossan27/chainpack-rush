// Bots play the trace battle from a new save and keep growing: can the game be finished, and how
// long does it take? Each bot sorties to the newest region it has opened (one back after three
// runs in a row without a boss), banks its loot, buys upgrades, awakens and sells gear, and spends
// its skill points.
// Usage: npx tsx tools/tracePlaytest.ts   (PLAYERS=20 RUNS=300 SLOW=1.5)
//   SLOW: how many times longer a move takes than the bot's own pace (a weaker player)
import {
  acceptLoot,
  awakenBoard,
  consumeItems,
  heroFrom,
  ownedArtifactIds,
  recordRun,
} from '../src/core/economy';
import { basePower } from '../src/core/power';
import { Rng } from '../src/core/rng';
import { createInitialSave, type SaveData } from '../src/core/save';
import {
  longestPath,
  newRegionTrace,
  takeRelic,
  traceCandidates,
  traceFire,
  traceTick,
  type TraceWave,
} from '../src/core/trace';
import type { ItemInstance } from '../src/core/types';
import { getItemDef } from '../src/data/items';
import { REGIONS } from '../src/data/regions';
import { SKILL_NODES, buySkill, skillArmOf, skillFx, skillSpent } from '../src/data/traceSkills';
import { buyUpgrades, sellJunk, synthAll } from './growBot';

const PLAYERS = Number(process.env.PLAYERS ?? 20);
const RUNS = Number(process.env.RUNS ?? 300);
const SLOW = Number(process.env.SLOW ?? 1);

const median = (a: number[]) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)] ?? NaN;
const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);

/** Seconds a move takes: finding it, then drawing it */
const moveTime = (len: number) => (1.0 + 0.15 * len) * SLOW;
/** Seconds a firing plays (the timer stands still meanwhile): as the scene plays it */
const playTime = (waves: readonly TraceWave[]) =>
  waves.reduce((a, w) => a + 0.07 * w.hits.length + 0.11 + 0.2 + (w.boosts.length ? 0.09 : 0), 0);

/** The set: the strongest attack gear of four kinds and the strongest defense gear */
function pickSet(save: SaveData): ItemInstance[] {
  const all = traceCandidates(save.inventory);
  const shield = all.find((i) => getItemDef(i.defId).kind === 'defense');
  const attack = all.filter((i) => getItemDef(i.defId).kind === 'attack');
  const set = attack.slice(0, shield ? 4 : 5);
  if (shield) set.push(shield);
  save.trace.set = set.map((i) => i.uid);
  return set;
}

/** Spend the points: the cheapest node that can be bought, the set's own arms first */
function spend(save: SaveData, set: readonly ItemInstance[]): void {
  const arms = new Set(
    set.map((i) => {
      const d = getItemDef(i.defId);
      return skillArmOf(d.element, d.applies === 'poison');
    }),
  );
  for (;;) {
    const free = save.trace.points - skillSpent(save.trace.owned);
    const open = SKILL_NODES.filter((n) => buySkill(save.trace.owned, free, n.id)).sort(
      (a, b) =>
        Number(a.arm >= 0 && !arms.has(a.arm)) - Number(b.arm >= 0 && !arms.has(b.arm)) ||
        a.cost - b.cost,
    );
    if (!open.length) return;
    save.trace.owned = buySkill(save.trace.owned, free, open[0]!.id)!.filter((x) => x !== 'start');
  }
}

interface Mark {
  /** The run on which each region opened (index by region) */
  opened: number[];
  /** The run on which the last region's third boss fell in one run (0: never) */
  cleared: number;
  realSeconds: number[];
  timerSeconds: number[];
  dead: number;
  points: number;
  nodes: number;
  power: number;
  longest: number;
}

function play(player: number): Mark {
  const save = createInitialSave();
  const rng = new Rng(player * 7919 + 3);
  const mark: Mark = {
    opened: [1],
    cleared: 0,
    realSeconds: [],
    timerSeconds: [],
    dead: 0,
    points: 0,
    nodes: 0,
    power: 0,
    longest: 0,
  };
  let dry = 0;
  let back = 0;
  for (let n = 1; n <= RUNS; n++) {
    const set = pickSet(save);
    const open = save.progress.unlocked.length;
    // Three runs without a boss: step back one region for a while
    if (dry >= 3) {
      back = Math.min(open - 1, back + 1);
      dry = 0;
    }
    const region = REGIONS[Math.max(0, open - 1 - back)]!;
    const s = newRegionTrace(rng.int(1e9) + 1, set, region.id, {
      ...heroFrom(save.upgrades),
      skills: skillFx(save.trace.owned),
      ownedArtifacts: [...ownedArtifactIds(save)],
      firstRun: save.stats.runs === 0,
    });
    let real = 0;
    let timer = 0;
    let guard = 0;
    while (!s.over && guard++ < 5000) {
      if (s.offer) takeRelic(s, s.offer[0]!);
      const path = longestPath(s);
      const t = moveTime(path.length);
      real += t;
      timer += t;
      traceTick(s, t);
      if (s.over) break;
      const waves = traceFire(s, path);
      if (waves) real += playTime(waves);
    }
    const r = s.run!;
    if (r.reason === 'dead') mark.dead++;
    mark.realSeconds.push(real);
    mark.timerSeconds.push(timer);
    save.trace.points += r.bosses;
    acceptLoot(save, r.drops);
    consumeItems(save, []);
    recordRun(save, region.id, {
      reason: r.reason ?? 'timeout',
      usedConsumables: [],
      reachedLoop: r.loop,
      drops: r.drops,
      stats: {
        fires: s.stats.traces,
        maxStep: r.maxTrace,
        maxDamage: s.best,
        totalDamage: r.totalDamage,
        bossesDefeated: r.bosses,
        timeGained: r.timeGained,
        gold: r.gold,
        sweeps: r.sweeps,
      },
    });
    if (r.bosses === 0) dry++;
    else {
      dry = 0;
      if (back > 0 && r.bosses >= 2) back--;
    }
    while (mark.opened.length < save.progress.unlocked.length) mark.opened.push(n);
    if (!mark.cleared && region.id === REGIONS[REGIONS.length - 1]!.id && r.bosses >= 3)
      mark.cleared = n;
    // Between runs: grow
    pickSet(save);
    synthAll(save, rng);
    awakenBoard(save);
    sellJunk(save);
    buyUpgrades(save);
    spend(save, pickSet(save));
  }
  mark.points = save.trace.points;
  mark.nodes = save.trace.owned.length;
  mark.power = mean(pickSet(save).map((i) => basePower(i)));
  mark.longest = save.stats.maxStep;
  return mark;
}

const marks = Array.from({ length: PLAYERS }, (_, p) => play(p));
console.log(`${PLAYERS} bots, ${RUNS} runs each, move time ×${SLOW}`);
console.log('region | bots that opened it | run it opened on (median)');
REGIONS.forEach((r, i) => {
  const got = marks.filter((m) => m.opened.length > i).map((m) => m.opened[i]!);
  console.log([r.id, `${got.length}/${PLAYERS}`, got.length ? median(got) : '-'].join(' | '));
});
const done = marks.filter((m) => m.cleared).map((m) => m.cleared);
console.log(
  `last region, 3 bosses in one run: ${done.length}/${PLAYERS}${done.length ? `, on run ${median(done)} (median)` : ''}`,
);
const real = marks.flatMap((m) => m.realSeconds);
const timer = marks.flatMap((m) => m.timerSeconds);
console.log(
  `a run: ${median(real).toFixed(0)}s of real time (median; ${median(timer).toFixed(0)}s on the timer), ` +
    `total ${(mean(marks.map((m) => m.realSeconds.reduce((a, b) => a + b, 0))) / 3600).toFixed(1)}h per bot`,
);
console.log(
  `died in ${((100 * mean(marks.map((m) => m.dead))) / RUNS).toFixed(0)}% of runs; ` +
    `skill points ${mean(marks.map((m) => m.points)).toFixed(0)}, nodes held ${mean(marks.map((m) => m.nodes)).toFixed(0)}/60; ` +
    `mean set power at the end ${mean(marks.map((m) => m.power)).toFixed(0)}`,
);
console.log(`longest trace over all runs, per bot: ${marks.map((m) => m.longest).join(', ')}`);
