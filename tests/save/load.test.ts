import { describe, expect, it } from 'vitest';
import { RARITY } from '../../src/config/balance';
import { sortieBlock, storageCapacity, storageCount } from '../../src/core/economy';
import {
  SAVE_VERSION,
  createInitialSave,
  deserializeSave,
  serializeSave,
} from '../../src/core/save';

describe('セーブの読み書き', () => {
  it('初期所持品はすべてコモン', () => {
    const s = createInitialSave();
    expect(s.inventory.map((i) => i.rarity)).toEqual(s.inventory.map(() => 'common'));
  });

  it('初期の装備はすべて右向き1方向', () => {
    const gear = createInitialSave().inventory.filter((i) => i.defId !== 'potion');
    expect(gear.map((i) => i.exits)).toEqual(gear.map(() => ['right']));
  });

  it('書き出して読み直すと同じセーブになる', () => {
    const s = createInitialSave();
    s.gold = 123;
    expect(deserializeSave(serializeSave(s))).toEqual(s);
  });

  it('壊れたデータは初期値で読み込む', () => {
    expect(deserializeSave('{oops').gold).toBe(0);
  });

  it('知らないバージョンのデータは初期値で読み込む', () => {
    const s = createInitialSave();
    s.gold = 123;
    expect(deserializeSave(JSON.stringify({ ...s, version: SAVE_VERSION + 1 })).gold).toBe(0);
  });

  it('データがなければ今の版の初期値', () => {
    expect(deserializeSave(null).version).toBe(SAVE_VERSION);
  });

  it('版3のセーブ: 最大HP・攻撃倍率の段は2倍になる（1段の効き目が半分になったので、強さは同じ）', () => {
    const s = createInitialSave();
    s.upgrades = { ...s.upgrades, maxHp: 3, attack: 7, storage: 2 };
    const old = JSON.parse(serializeSave(s)) as Record<string, unknown>;
    const v3 = deserializeSave(JSON.stringify({ ...old, version: 3 }));
    expect(v3.upgrades).toMatchObject({ maxHp: 6, attack: 14, storage: 2 });
  });

  it('版3から移したセーブを読み直しても、段は2倍にならない', () => {
    const s = createInitialSave();
    s.upgrades = { ...s.upgrades, attack: 7 };
    const old = JSON.parse(serializeSave(s)) as Record<string, unknown>;
    const v3 = deserializeSave(JSON.stringify({ ...old, version: 3 }));
    expect(deserializeSave(serializeSave(v3)).upgrades.attack).toBe(14);
  });

  it('版5のセーブ: 版6に移す（起点石と攻撃間隔の強化はゴールドで返し、盤面・形・呼応は外す）', () => {
    // A raw version-5 save, as an older build wrote it (not the shape of today's SaveData)
    const old = JSON.parse(serializeSave(createInitialSave())) as Record<string, unknown> & {
      inventory: Record<string, unknown>[];
      upgrades: Record<string, number>;
    };
    const potion = old.inventory.find((i) => i.defId === 'potion')!.uid as string;
    old.version = 5;
    old.gold = 100;
    delete old.trace;
    old.inventory.push(
      {
        uid: 'o1',
        defId: 'origin_stone',
        rarity: 'rare',
        exits: ['right', 'down'],
        rerollCount: 0,
      },
      {
        uid: 'g1',
        defId: 'spear',
        rarity: 'common',
        exits: ['right'],
        rerollCount: 0,
        shape: 'L3',
        calls: [{ on: 'prev', what: 'same', damage: 20 }],
      },
    );
    old.upgrades = { ...old.upgrades, atb: 2, attack: 3 };
    old.loadout = {
      width: 6,
      height: 5,
      board: 'standard',
      cells: ['o1', 'g1', ...new Array<null>(28).fill(null)],
      under: Array.from({ length: 30 }, () => []),
      originOrder: ['o1'],
      consumables: [potion],
      consumableAuto: ['potion'],
    };
    old.boards = { active: 'standard', owned: ['standard'], layouts: {} };
    old.charms = { owned: [], slots: [] };
    old.mastery = { fire: 3 };

    const s = deserializeSave(JSON.stringify(old));
    expect(s.version).toBe(6);
    // The stone's selling price, and the two steps of the attack-interval upgrade
    expect(s.gold).toBe(100 + RARITY.rare.sell + Math.round(120) + Math.round(120 * 1.265));
    expect(s.inventory.filter((i) => i.defId === 'origin_stone')).toEqual([]);
    expect(s.inventory.filter((i) => 'shape' in i || 'calls' in i)).toEqual([]);
    expect(s.inventory.find((i) => i.uid === 'g1')).toEqual({
      uid: 'g1',
      defId: 'spear',
      rarity: 'common',
      exits: ['right'],
      rerollCount: 0,
    });
    // Only the consumable slots are left of the loadout
    expect(s.loadout).toEqual({ consumables: [potion], consumableAuto: ['potion'] });
    expect('atb' in s.upgrades).toBe(false);
    expect(s.upgrades.attack).toBe(3);
    expect(s.trace).toEqual({ set: [], points: 0, owned: [], techs: [] });
  });

  it('版5のセーブ: 倉庫からあふれる分の枠を足し、戦闘の案内と前の戦闘の記録を戻す', () => {
    const old = JSON.parse(serializeSave(createInitialSave())) as Record<string, unknown> & {
      inventory: Record<string, unknown>[];
      stats: Record<string, number>;
    };
    old.version = 5;
    delete old.trace;
    delete old.storageBonus;
    const before = old.inventory.length;
    // Gear that sat on the boards: more than the storage holds
    for (let i = 0; i < 80; i++)
      old.inventory.push({
        uid: `b${i}`,
        defId: 'axe',
        rarity: 'common',
        exits: ['right'],
        rerollCount: 0,
      });
    old.tutorialSeen = ['home', 'run', 'board', 'loadoutGo', 'result'];
    old.stats = { ...old.stats, maxStep: 24, maxDamage: 999 };
    old.endless = { bestLoop: 9, bestDamage: 5000 };
    old.challenge = { period: 3, best: 7000, bestLoop: 4 };
    old.rankSent = { 'endless-2': 9000 };

    const s = deserializeSave(JSON.stringify(old));
    // The potion is in a consumable slot: it is not counted
    expect(storageCount(s)).toBe(before + 79);
    expect(storageCapacity(s)).toBe(before + 79);
    expect(sortieBlock(s)).toBeNull();
    expect(s.tutorialSeen).toEqual(['home', 'result']);
    expect(s.stats.maxStep).toBe(0);
    expect(s.stats.maxDamage).toBe(0);
    expect(s.endless).toEqual({ bestLoop: 0, bestDamage: 0 });
    expect(s.challenge.best).toBe(0);
    expect(s.rankSent).toEqual({});
    // Reading it again keeps the room and what was seen since
    s.tutorialSeen.push('run');
    s.stats.maxStep = 7;
    const again = deserializeSave(serializeSave(s));
    expect(again.storageBonus).toBe(s.storageBonus);
    expect(again.tutorialSeen).toEqual(['home', 'result', 'run']);
    expect(again.stats.maxStep).toBe(7);
  });
});

describe('読み込み時の出口の直し', () => {
  it('出口0の装備（末端）は読み込み後も出口0のまま', () => {
    const s = createInitialSave();
    const sword = s.inventory.find((i) => i.defId === 'sword')!;
    sword.exits = [];
    const loaded = deserializeSave(serializeSave(s));
    expect(loaded.inventory.find((i) => i.uid === sword.uid)!.exits).toEqual([]);
  });
});

describe('設定: ゲームスピード', () => {
  const withSpeed = (gameSpeed: number) => {
    const s = createInitialSave();
    return deserializeSave(JSON.stringify({ ...s, settings: { ...s.settings, gameSpeed } }))
      .settings.gameSpeed;
  };

  it('ゲームスピードは既定で×1', () => {
    expect(createInitialSave().settings.gameSpeed).toBe(1);
  });

  it('ゲームスピードが欠けたセーブは×1で読み込む', () => {
    const old = JSON.parse(serializeSave(createInitialSave()));
    delete old.settings.gameSpeed;
    expect(deserializeSave(JSON.stringify(old)).settings.gameSpeed).toBe(1);
  });

  it('範囲外のゲームスピードは×1に戻す', () => {
    expect(withSpeed(99)).toBe(1);
  });

  it('範囲内のゲームスピードは保存した値のまま', () => {
    expect(withSpeed(2)).toBe(2);
  });
});

describe('設定: 消耗品ボタンの位置', () => {
  const withSide = (consumableSide: unknown) => {
    const s = createInitialSave();
    return deserializeSave(JSON.stringify({ ...s, settings: { ...s.settings, consumableSide } }))
      .settings.consumableSide;
  };

  it('既定は右', () => {
    expect(createInitialSave().settings.consumableSide).toBe('right');
  });

  it('左を選んだら、読み直しても左', () => {
    expect(withSide('left')).toBe('left');
  });

  it('位置が欠けた・壊れたセーブは右で読み込む', () => {
    expect(withSide(undefined)).toBe('right');
    expect(withSide('up')).toBe('right');
  });
});
