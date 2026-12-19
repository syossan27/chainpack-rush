// Between-run choices of the growing bots (tools/tracePlaytest.ts): what to sell, which upgrades to
// buy, what to fuse. A bot does not play like a person: read its results as a rough guide.
import type { UpgradeId } from '../src/config/balance';
import { starsOf } from '../src/core/awaken';
import {
  buyUpgrade,
  equippedUids,
  sellItems,
  storageCapacity,
  storageCount,
  synthPlan,
  synthesize,
  upgradeCost,
  upgradeMaxLevel,
} from '../src/core/economy';
import type { Rng } from '../src/core/rng';
import type { SaveData } from '../src/core/save';
import type { ItemInstance } from '../src/core/types';
import { getItemDef } from '../src/data/items';

const RARITY_RANK = { common: 0, rare: 1, epic: 2, legendary: 3 } as const;

/** 売却: 装備中と、種類ごとに価値の高い上位だけ残す。倉庫に余裕を持たせる */
export function sellJunk(save: SaveData): number {
  const eq = equippedUids(save);
  const keepPerDef = 3;
  const byDef = new Map<string, ItemInstance[]>();
  for (const it of save.inventory) {
    if (eq.has(it.uid)) continue;
    const list = byDef.get(it.defId) ?? [];
    list.push(it);
    byDef.set(it.defId, list);
  }
  const sell: string[] = [];
  for (const [defId, list] of byDef) {
    const kind = getItemDef(defId).kind;
    list.sort(
      (a, b) =>
        starsOf(b) - starsOf(a) ||
        RARITY_RANK[b.rarity] - RARITY_RANK[a.rarity] ||
        b.exits.length - a.exits.length,
    );
    const keep = kind === 'consumable' ? 4 : keepPerDef;
    sell.push(...list.slice(keep).map((i) => i.uid));
  }
  let gold = sellItems(save, sell);
  // それでもあふれていたら、価値の低い順に売る
  const cap = storageCapacity(save) - 4;
  if (storageCount(save) > cap) {
    const eq2 = equippedUids(save);
    const rest = save.inventory
      .filter((i) => !eq2.has(i.uid))
      .sort((a, b) => starsOf(a) - starsOf(b) || RARITY_RANK[a.rarity] - RARITY_RANK[b.rarity]);
    gold += sellItems(
      save,
      rest.slice(0, storageCount(save) - cap).map((i) => i.uid),
    );
  }
  return gold;
}

/** 強化: 優先順に、買えるものを買えるだけ */
const UPGRADE_PRIORITY: UpgradeId[] = ['attack', 'maxHp', 'runTime', 'consumableSlots', 'storage'];

export function buyUpgrades(save: SaveData): UpgradeId[] {
  const bought: UpgradeId[] = [];
  for (;;) {
    const options = UPGRADE_PRIORITY.map((id) => ({
      id,
      cost: upgradeCost(id, save.upgrades[id], upgradeMaxLevel(save, id)),
    }))
      .filter((o): o is { id: UpgradeId; cost: number } => o.cost !== null && o.cost <= save.gold)
      .sort((a, b) => a.cost - b.cost);
    const pick = options[0];
    if (!pick || !buyUpgrade(save, pick.id)) break;
    bought.push(pick.id);
  }
  return bought;
}

/** 合成: 同じ装備・同じレアリティが3つ揃っていて、お金が足りれば合成する（レジェンダリー未満） */
export function synthAll(save: SaveData, rng: Rng): { tries: number; success: number } {
  let tries = 0;
  let success = 0;
  for (let guard = 0; guard < 20; guard++) {
    const target = save.inventory.find((i) => {
      const p = synthPlan(save, i.uid);
      return p.reason === null && p.to !== null;
    });
    if (!target) break;
    const res = synthesize(save, target.uid, rng);
    if (!res) break;
    tries++;
    if (res.success) success++;
  }
  return { tries, success };
}
