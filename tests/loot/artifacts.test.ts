import { describe, expect, it } from 'vitest';
import { ECONOMY, LOOT, RARITY } from '../../src/config/balance';
import {
  canReorient,
  doubleLoot,
  overflowSellPlan,
  rerollCost,
  sellable,
  sellItems,
  sellPrice,
  specifyExits,
} from '../../src/core/economy';
import {
  ARTIFACT_DEFS,
  DEFAULT_LOOT,
  createItem,
  rarityWeights,
  rollLoot,
} from '../../src/core/loot';
import { Rng } from '../../src/core/rng';
import { createInitialSave, deserializeSave, serializeSave } from '../../src/core/save';
import { getItemDef } from '../../src/data/items';
import { REGIONS, getRegion, type RegionDef } from '../../src/data/regions';
import { TRACE, newRegionTrace, traceFire } from '../../src/core/trace';
import { botRun, gear } from '../helpers';

/** An Rng whose first next() is `first` (later draws come from the seed) */
class FirstDraw extends Rng {
  private pending: number | null;
  constructor(first: number, seed = 1) {
    super(seed);
    this.pending = first;
  }
  override next(): number {
    if (this.pending === null) return super.next();
    const v = this.pending;
    this.pending = null;
    return v;
  }
}
describe('アーティファクト', () => {
  describe.each(ARTIFACT_DEFS.map((d) => [d.id, d] as const))('%s', (_, d) => {
    const made = (['common', 'rare', 'legendary'] as const).map((r) =>
      createItem(new Rng(2), d.id, r, 'a'),
    );

    it('どのレアリティで作っても、常にレジェンダリー', () => {
      expect(made.map((it) => it.rarity)).toEqual(made.map(() => 'legendary'));
    });

    it('出口は決まった形', () => {
      expect(made.map((it) => it.exits)).toEqual(made.map(() => d.artifact!.exits));
    });

    it('上乗せは付かない', () => {
      expect(made.map((it) => it.bonus)).toEqual(made.map(() => undefined));
    });

    it('出口が4つでなければ向きを変えられる', () => {
      expect(made.map(canReorient)).toEqual(made.map((it) => it.exits.length < 4));
    });

    it('鍛冶屋の料金はアーティファクトの料金（指定はその倍率）', () => {
      expect(made.map((it) => rerollCost(it, 'reroll'))).toEqual(
        made.map(() => ECONOMY.artifactReroll),
      );
      expect(made.map((it) => rerollCost(it, 'specify'))).toEqual(
        made.map(() => ECONOMY.artifactReroll * ECONOMY.specifyCostMult),
      );
    });

    it('売値はアーティファクトの売値', () => {
      expect(made.map(sellPrice)).toEqual(made.map(() => LOOT.artifactSell));
    });
  });

  it('アーティファクトは5種類以上ある', () => {
    expect(ARTIFACT_DEFS.length).toBeGreaterThanOrEqual(5);
  });

  it('鍛冶屋の料金はレジェンダリーより高い', () => {
    expect(ECONOMY.artifactReroll).toBeGreaterThan(RARITY.legendary.reroll);
  });

  it('売値はレジェンダリーより高い', () => {
    expect(LOOT.artifactSell).toBeGreaterThan(RARITY.legendary.sell);
  });

  /** Whether a drop is an artifact when the artifact roll (rollLoot's first draw) comes out `first` */
  const artifactAt = (first: number, region: RegionDef, boss: boolean) =>
    getItemDef(rollLoot(new FirstDraw(first), 1, 'x', boss, region.loot).defId).artifact !==
    undefined;
  /** The legendary share of a first-loop drop in the region */
  const legendaryShare = (region: RegionDef, boss: boolean) =>
    Object.fromEntries(rarityWeights(1, boss, region.loot)).legendary!;

  it.each(['grassland', 'cave'])('%s ではアーティファクトは出ない', (id) => {
    const region = getRegion(id);
    expect(region.loot.artifactMult).toBe(0);
    expect(artifactAt(0, region, false)).toBe(false);
    expect(artifactAt(0, region, true)).toBe(false);
  });

  const dropping = REGIONS.map((r) => r.id)
    .filter((id) => id !== 'grassland' && id !== 'cave')
    .flatMap(
      (id) =>
        [
          [id, 'ふつうのドロップ', false],
          [id, 'ボス', true],
        ] as const,
    );

  it.each(dropping)('%s の%s: アーティファクトは出るが、レジェンダリーよりまれ', (id, _, boss) => {
    const region = getRegion(id);
    const chance =
      (boss ? LOOT.artifactChanceRare : LOOT.artifactChance) * region.loot.artifactMult;
    expect(chance).toBeGreaterThan(0);
    expect(chance).toBeLessThan(legendaryShare(region, boss));
    // rollLoot gives an artifact right below that chance, and not at it
    expect(artifactAt(chance * 0.99, region, boss)).toBe(true);
    expect(artifactAt(chance, region, boss)).toBe(false);
  });

  it('ボス（レア以上確定）のほうが、ふつうのドロップよりアーティファクトが出やすい', () => {
    expect(LOOT.artifactChanceRare).toBeGreaterThan(LOOT.artifactChance);
    const rampart = getRegion('rampart');
    const between = (LOOT.artifactChance + LOOT.artifactChanceRare) / 2;
    expect(artifactAt(between * rampart.loot.artifactMult, rampart, true)).toBe(true);
    expect(artifactAt(between * rampart.loot.artifactMult, rampart, false)).toBe(false);
  });

  it('読み込み時に出口・レアリティを固定に戻し、追加効果を外す', () => {
    const s = createInitialSave();
    s.inventory.push({
      uid: 'z',
      defId: 'dragon_fang',
      rarity: 'common',
      exits: ['up', 'down'],
      rerollCount: 0,
      bonus: 9,
    });
    const it = deserializeSave(serializeSave(s)).inventory.find((i) => i.uid === 'z')!;
    expect(it.rarity).toBe('legendary');
    expect(it.exits).toEqual(['right']); // 数が合わない出口は決まった形に戻す
    expect(it.bonus).toBeUndefined();
  });

  it('賢者の石は3つの状態（凍結・油・濡れ）をまとめて付ける', () => {
    const set = [gear('sage_stone'), gear('sword'), gear('dagger'), gear('bow')];
    const s = newRegionTrace(1, set, 'grassland', { maxHp: 100, attackMult: 1, runTime: 30 });
    // The sage stone (slot 0) in the bottom left corner, no two neighbours of one weapon
    const W = TRACE.board.w;
    s.cells = Array.from({ length: W * TRACE.board.h }, (_, i) => ({
      id: 1000 + i,
      slot: (i % 2) + 2 * (Math.floor(i / W) % 2),
      boosts: [],
    }));
    s.made = 2000;
    // An enemy too tough to fall, which never attacks
    const f = s.run!.foes[0]!;
    f.hp = f.maxHp = 1e6;
    f.clock = 1e9;
    expect(traceFire(s, [(TRACE.board.h - 1) * W])).not.toBeNull();
    expect([...f.statuses.keys()].sort()).toEqual(['frozen', 'oil', 'wet']);
  });

  it('竜牙の剣はボスに強い', () => {
    expect(getItemDef('dragon_fang').bossMult).toBeGreaterThan(1);
  });
});

describe('廃止したアーティファクト', () => {
  it('時渡りの砂時計は読み込み時に外し、1000G を返す。セットからも外れる', () => {
    const s = createInitialSave();
    s.inventory.push({
      uid: 'cg',
      defId: 'chrono_glass',
      rarity: 'legendary',
      exits: ['right', 'down'],
      rerollCount: 0,
    });
    s.trace.set = ['cg'];
    const loaded = deserializeSave(serializeSave(s));
    expect(loaded.inventory.some((i) => i.uid === 'cg')).toBe(false);
    expect(loaded.gold).toBe(s.gold + 1000);
    expect(loaded.trace.set).not.toContain('cg');
    expect(loaded.inventory.length).toBe(s.inventory.length - 1);
  });
});

describe('アーティファクトの付け直し', () => {
  it('鍛冶屋で向きを変えた分は、読み込み後も残る', () => {
    const s = createInitialSave();
    s.gold = 1e6;
    s.inventory.push({
      uid: 'df',
      defId: 'dragon_fang',
      rarity: 'legendary',
      exits: ['right'],
      rerollCount: 0,
    });
    expect(specifyExits(s, 'df', ['down'])).toBe(true);
    expect(s.gold).toBe(1e6 - ECONOMY.artifactReroll * ECONOMY.specifyCostMult);
    const it = deserializeSave(serializeSave(s)).inventory.find((i) => i.uid === 'df')!;
    expect(it.exits).toEqual(['down']);
  });
});

describe('アーティファクトは1種類につき1つ', () => {
  const always = { ...DEFAULT_LOOT, artifactMult: 1e9 };

  it('持っている種類は出ない', () => {
    const rng = new Rng(9);
    const keep = ARTIFACT_DEFS[0]!.id;
    const owned = new Set(ARTIFACT_DEFS.slice(1).map((d) => d.id));
    const got = Array.from(
      { length: 50 },
      () => rollLoot(rng, 1, 'a', false, always, false, undefined, owned).defId,
    );
    expect(new Set(got)).toEqual(new Set([keep]));
  });

  it('全種類持っていれば、ふつうの装備が出る', () => {
    const rng = new Rng(9);
    const all = new Set(ARTIFACT_DEFS.map((d) => d.id));
    const got = Array.from(
      { length: 50 },
      () => rollLoot(rng, 1, 'b', false, always, false, undefined, all).defId,
    );
    expect(got.filter((id) => getItemDef(id).artifact)).toEqual([]);
  });

  it('ランの中でも、持っている種類と、そのランで出た種類は出ない', () => {
    const region = getRegion('grassland');
    const before = region.loot;
    (region as { loot: typeof before }).loot = always;
    try {
      const owned = ARTIFACT_DEFS.slice(2).map((d) => d.id);
      const set = [
        gear('greatsword', 'legendary', []),
        gear('sword', 'legendary', []),
        gear('axe', 'legendary', []),
      ];
      const s = botRun(4, set, 'grassland', {
        maxHp: 1e9,
        attackMult: 50,
        runTime: 30,
        ownedArtifacts: owned,
      });
      const got = s.run!.drops.map((d) => d.defId).filter((id) => getItemDef(id).artifact);
      expect(got.length).toBe(2);
      expect(new Set(got).size).toBe(2);
      expect(got.filter((id) => owned.includes(id))).toEqual([]);
    } finally {
      (region as { loot: typeof before }).loot = before;
    }
  });

  it('広告の「戦利品2倍」も、倉庫にある種類と、いま出た種類は出さない', () => {
    const region = getRegion('grassland');
    const before = region.loot;
    (region as { loot: typeof before }).loot = always;
    try {
      const s = createInitialSave();
      const rng = new Rng(5);
      s.inventory.push(createItem(rng, ARTIFACT_DEFS[0]!.id, 'legendary', 'have'));
      const added = doubleLoot(s, ARTIFACT_DEFS.length + 3, 'grassland', 1, rng);
      const arts = added.map((i) => i.defId).filter((id) => getItemDef(id).artifact);
      expect(arts).not.toContain(ARTIFACT_DEFS[0]!.id);
      expect(new Set(arts).size).toBe(arts.length);
      expect(arts.length).toBe(ARTIFACT_DEFS.length - 1);
    } finally {
      (region as { loot: typeof before }).loot = before;
    }
  });

  /** One of artifact 1, and two of artifact 0 (an old save) */
  const owning = () => {
    const s = createInitialSave();
    const rng = new Rng(6);
    const id = ARTIFACT_DEFS[0]!.id;
    s.inventory.push(createItem(rng, ARTIFACT_DEFS[1]!.id, 'legendary', 'one'));
    s.inventory.push(
      createItem(rng, id, 'legendary', 'x1'),
      createItem(rng, id, 'legendary', 'x2'),
    );
    return { s, id };
  };

  it('売れない', () => {
    const { s } = owning();
    const one = s.inventory.find((i) => i.uid === 'one')!;
    expect(sellable(s, one)).toBe(false);
    expect(sellItems(s, ['one'])).toBe(0);
    expect(s.inventory.some((i) => i.uid === 'one')).toBe(true);
  });

  it('古いセーブで2つ以上ある種類は、余りの分だけ売れる', () => {
    const { s, id } = owning();
    expect(
      sellable(
        s,
        s.inventory.find((i) => i.uid === 'x1')!,
      ),
    ).toBe(true);
    sellItems(s, ['x1', 'x2']);
    expect(s.inventory.filter((i) => i.defId === id)).toHaveLength(1);
  });

  it('倉庫があふれたときの売る候補にも入らない', () => {
    const s = createInitialSave();
    const rng = new Rng(7);
    s.inventory.push(createItem(rng, ARTIFACT_DEFS[0]!.id, 'legendary', 'art'));
    for (let i = 0; i < 80; i++) s.inventory.push(createItem(rng, 'potion', 'common', `p${i}`));
    for (let i = 0; i < 80; i++) s.inventory.push(createItem(rng, 'sword', 'legendary', `l${i}`));
    expect(overflowSellPlan(s).uids).not.toContain('art');
  });
});
