// 覚醒 (core/awaken.ts): the detail card's button and its confirm dialog, shared by the warehouse
// and the loadout screen
import type Phaser from 'phaser';
import { awakenBoard, awakenBoardPlan, awakenItem, awakenPlanFor } from '../core/economy';
import { AWAKEN, awakenable, starsOf } from '../core/awaken';
import type { ItemInstance } from '../core/types';
import { RARITY_NAMES, getItemDef } from '../data/items';
import { t } from '../i18n';
import { getSave, persist } from '../platform/store';
import { sfx } from '../audio/sfx';
import type { DetailAction } from './itemInfo';
import { confirmDialog } from './kit/widgets';

type Toast = (msg: string, warn?: boolean) => void;

const times = (stars: number) => Math.round((1 + AWAKEN.perStar * stars) * 10) / 10;

/** The detail card's 「覚醒」 button for a gear, or null for gear that cannot be awakened */
export function awakenAction(
  scene: Phaser.Scene,
  it: ItemInstance,
  toast: Toast,
  /** After the gear grew (the save is already written) */
  done: () => void,
  /** The card closed without anything happening */
  reopen: () => void,
): DetailAction | null {
  if (!awakenable(it)) return null;
  const plan = awakenPlanFor(getSave(), it.uid);
  const ok = plan.feed.length > 0;
  return {
    label:
      plan.block === 'max'
        ? t('覚醒 最大')
        : ok
          ? t('覚醒 +{n}', { n: plan.stars })
          : t('覚醒 0/1'),
    skin: 'green',
    icon: 'up',
    disabled: !ok,
    onTap: () => {
      if (!ok) {
        toast(t(plan.block === 'max' ? 'これ以上は覚醒できません' : '同じ装備がありません'), true);
        reopen();
        return;
      }
      confirmDialog(
        scene,
        t('覚醒'),
        t(
          '同じ{item}（{rarity}）を{n}つ使います。\n覚醒 +{from} → +{to}（強さ ×{x}）\n使った装備はなくなります',
          {
            item: t(getItemDef(it.defId).name),
            rarity: t(RARITY_NAMES[it.rarity]),
            n: plan.feed.length,
            from: starsOf(it),
            to: plan.stars,
            x: times(plan.stars),
          },
        ),
        t('覚醒する'),
        () => {
          const res = awakenItem(getSave(), it.uid);
          if (!res.feed.length) return;
          persist();
          sfx('openEpic');
          toast(t('覚醒 +{n}', { n: res.stars }));
          done();
        },
        'green',
      );
    },
  };
}

/** まとめて覚醒: every gear on the board in use takes the spare copies it can */
export function awakenAll(scene: Phaser.Scene, toast: Toast, done: () => void): void {
  const plan = awakenBoardPlan(getSave());
  if (plan.gears === 0) {
    sfx('error');
    toast(t('覚醒できる装備がありません'), true);
    return;
  }
  confirmDialog(
    scene,
    t('まとめて覚醒'),
    t('今の盤面の装備{g}つを、倉庫の同じ装備{n}つで覚醒させます。\n使った装備はなくなります', {
      g: plan.gears,
      n: plan.copies,
    }),
    t('覚醒する'),
    () => {
      const res = awakenBoard(getSave());
      persist();
      sfx('openEpic');
      toast(t('{g}つの装備が覚醒', { g: res.gears }));
      done();
    },
    'green',
  );
}
