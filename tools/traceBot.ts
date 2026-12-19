// Bots for the trial 「なぞり」 (core/trace.ts): how far a greedy player gets, and where the damage
// comes from. Usage: npx tsx tools/traceBot.ts   (RUNS=200, CASCADE_MIN=4 to try another rule)
import { Rng } from '../src/core/rng';
import { BASE_HERO_STATS } from '../src/core/combat';
import {
  TRACE,
  longestPath,
  newRegionTrace,
  newTrace,
  takeRelic,
  traceFire,
  traceTick,
} from '../src/core/trace';
import type { Dir, ItemInstance } from '../src/core/types';
import {
  SKILL_NODES,
  SKILL_TOTAL_COST,
  buySkill,
  skillFx,
  skillSpent,
} from '../src/data/traceSkills';

const RUNS = Number(process.env.RUNS ?? 200);
if (process.env.CASCADE_MIN)
  (TRACE as { cascadeMin: number }).cascadeMin = Number(process.env.CASCADE_MIN);
if (process.env.CASCADE_MULT)
  (TRACE as { cascadeMult: number }).cascadeMult = Number(process.env.CASCADE_MULT);

if (process.env.DIAGONAL) (TRACE as { diagonal: boolean }).diagonal = process.env.DIAGONAL === '1';
if (process.env.MOVED)
  (TRACE as { cascadeMoved: boolean }).cascadeMoved = process.env.MOVED === '1';
const ALL: readonly Dir[] = ['up', 'right', 'down', 'left'];

const RARITY = (process.env.RARITY ?? 'common') as ItemInstance['rarity'];

function gear(defId: string, rng: Rng, exits = 2): ItemInstance {
  const dirs = ALL.slice()
    .sort(() => rng.next() - 0.5)
    .slice(0, exits);
  return { uid: defId, defId, rarity: RARITY, exits: dirs, rerollCount: 0 };
}

const SETS: Record<string, string[]> = {
  '剣3+盾+松明': ['sword', 'dagger', 'greatsword', 'wood_shield', 'torch'],
  '油・炎': ['oil_bottle', 'torch', 'flame_staff', 'wood_shield', 'sword'],
  盾なし: ['sword', 'dagger', 'greatsword', 'torch', 'flame_staff'],
  '3種類（盾あり）': ['sword', 'greatsword', 'wood_shield'],
  '3種類だけ': ['sword', 'dagger', 'greatsword'],
  '1種類だけ': ['sword'],
};

const median = (a: number[]) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)]!;
const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);

/** Seconds a move takes: finding it, then drawing it */
const moveTime = (len: number) => 1.0 + 0.15 * len;

// REGION=<id>: the same sets against that region's real enemies, with the base hero (RARITY=rare
// for the gear, HP=<n> / ATK=<mult> for the hero)
const REGION = process.env.REGION;
if (REGION) {
  const hero = {
    maxHp: Number(process.env.HP ?? BASE_HERO_STATS.maxHp),
    attackMult: Number(process.env.ATK ?? 1),
    runTime: BASE_HERO_STATS.runTime ?? 30,
  };
  // GROW=<runs>: one player repeats the region; every boss beaten is a skill point, spent at once
  // on the cheapest open skill. SLOW=<x>: the player takes x times as long per move (a weak player)
  if (process.env.GROW) {
    const total = Number(process.env.GROW);
    const slow = Number(process.env.SLOW ?? 1);
    const ids = SETS[process.env.SET ?? '剣3+盾+松明']!;
    const PLAYERS = 40;
    const marks = [1, 5, 10, 20, 30, 40, 60, 80, 120, 160, 200].filter((n) => n <= total);
    const bossAt = new Map<number, number[]>();
    const loopAt = new Map<number, number[]>();
    const ptsAt = new Map<number, number[]>();
    for (let p = 0; p < PLAYERS; p++) {
      let owned: string[] = [];
      let points = 0;
      for (let n = 1; n <= total; n++) {
        const rng = new Rng(p * 977 + n * 31 + 7);
        const s = newRegionTrace(
          p * 1000 + n,
          ids.map((d) => gear(d, rng)),
          REGION,
          { ...hero, skills: skillFx(owned) },
        );
        let guard = 0;
        while (!s.over && guard++ < 5000) {
          const path = longestPath(s);
          traceTick(s, moveTime(path.length) * slow);
          if (s.over) break;
          traceFire(s, path);
          if (s.offer) takeRelic(s, s.offer[0]!);
        }
        points += s.run!.bosses;
        // Spend: the cheapest node that can be bought, again and again
        for (;;) {
          const free = points - skillSpent(owned);
          const open = SKILL_NODES.filter((d) => buySkill(owned, free, d.id)).sort(
            (a, b) => a.cost - b.cost,
          );
          if (!open.length) break;
          owned = buySkill(owned, free, open[0]!.id)!;
        }
        if (marks.includes(n)) {
          bossAt.set(n, [...(bossAt.get(n) ?? []), s.run!.bosses]);
          loopAt.set(n, [...(loopAt.get(n) ?? []), s.run!.loop]);
          ptsAt.set(n, [...(ptsAt.get(n) ?? []), points]);
        }
      }
    }
    console.log(
      `region ${REGION}, gear ${RARITY}, set ${ids.join('+')}, move time ×${slow}, ${PLAYERS} players`,
    );
    console.log(`the whole web costs ${SKILL_TOTAL_COST} points`);
    console.log(
      'run | bosses beaten in that run (mean) | loop reached (median) | points so far (mean)',
    );
    for (const n of marks)
      console.log(
        [
          n,
          mean(bossAt.get(n)!).toFixed(2),
          median(loopAt.get(n)!),
          mean(ptsAt.get(n)!).toFixed(1),
        ].join(' | '),
      );
    process.exit(0);
  }
  console.log(
    `region ${REGION}, gear ${RARITY}, hero HP ${hero.maxHp} ×${hero.attackMult}, ${RUNS} runs each`,
  );
  console.log(
    'set | loop reached (median) | bosses beaten (mean) | kills (mean) | timer seconds (median) | died % | gold (mean) | drops (mean)',
  );
  for (const [name, ids] of Object.entries(SETS)) {
    const loops: number[] = [];
    const bosses: number[] = [];
    const kills: number[] = [];
    const secs: number[] = [];
    const gold: number[] = [];
    const drops: number[] = [];
    let dead = 0;
    for (let r = 0; r < RUNS; r++) {
      const rng = new Rng(r * 31 + 7);
      const s = newRegionTrace(
        r + 1,
        ids.map((d) => gear(d, rng)),
        REGION,
        hero,
      );
      let sec = 0;
      let guard = 0;
      while (!s.over && guard++ < 5000) {
        const path = longestPath(s);
        sec += moveTime(path.length);
        traceTick(s, moveTime(path.length));
        if (s.over) break;
        traceFire(s, path);
        if (s.offer) takeRelic(s, process.env.RELICS === '0' ? null : s.offer[0]!);
      }
      const run = s.run!;
      loops.push(run.loop);
      bosses.push(run.bosses);
      kills.push(run.kills);
      secs.push(sec);
      gold.push(run.gold);
      drops.push(run.drops.length);
      if (run.reason === 'dead') dead++;
    }
    console.log(
      [
        name,
        median(loops),
        mean(bosses).toFixed(1),
        mean(kills).toFixed(1),
        `${Math.round(median(secs))}s`,
        Math.round((100 * dead) / RUNS),
        mean(gold).toFixed(0),
        mean(drops).toFixed(1),
      ].join(' | '),
    );
  }
  process.exit(0);
}

console.log(
  `diagonal ${TRACE.diagonal}, cascadeMin ${TRACE.cascadeMin}, cascadeMult ${TRACE.cascadeMult}, ${RUNS} runs each`,
);
console.log(
  'set | level reached (median) | play seconds (median) | pieces per trace | cascades per trace | cascade damage % | techniques per run | traces using a boost %',
);
for (const [name, ids] of Object.entries(SETS)) {
  const levels: number[] = [];
  const len: number[] = [];
  const casc: number[] = [];
  const share: number[] = [];
  const techs: number[] = [];
  const boosted: number[] = [];
  const secs: number[] = [];
  for (let r = 0; r < RUNS; r++) {
    const rng = new Rng(r * 31 + 7);
    const s = newTrace(
      r + 1,
      ids.map((d) => gear(d, rng)),
    );
    let guard = 0;
    let sec = 0;
    while (!s.over && guard++ < 5000) {
      const path = longestPath(s);
      sec += moveTime(path.length);
      traceTick(s, moveTime(path.length));
      if (s.over) break;
      traceFire(s, path);
      // RELICS=0: pass every offer; RELICS=<id>: take that one when offered; else the first
      if (s.offer) {
        const want = process.env.RELICS;
        if (want === '0') takeRelic(s, null);
        else takeRelic(s, s.offer.find((id) => id === want) ?? (want ? null : s.offer[0]!));
      }
    }
    const st = s.stats;
    levels.push(s.level);
    secs.push(sec);
    len.push(st.tracedPieces / Math.max(1, st.traces));
    casc.push(st.cascades / Math.max(1, st.traces));
    share.push((100 * st.cascadeDamage) / Math.max(1, st.cascadeDamage + st.traceDamage));
    techs.push(st.techs);
    boosted.push((100 * st.boostedTraces) / Math.max(1, st.traces));
  }
  console.log(
    [
      name,
      median(levels),
      `${Math.round(median(secs))}s`,
      mean(len).toFixed(2),
      mean(casc).toFixed(2),
      mean(share).toFixed(0),
      mean(techs).toFixed(1),
      mean(boosted).toFixed(0),
    ].join(' | '),
  );
}
