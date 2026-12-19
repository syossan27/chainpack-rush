// 倉庫からあふれた分を、安いものから売る（確認つき）。売ったらシーンを開き直す
import type Phaser from 'phaser';
import { sfx } from '../audio/sfx';
import { overflowSellPlan, sellItems } from '../core/economy';
import { t } from '../i18n';
import { getSave, persist } from '../platform/store';
import { confirmDialog } from './kit/widgets';

export function sellOverflow(scene: Phaser.Scene): void {
  const save = getSave();
  const plan = overflowSellPlan(save);
  if (plan.uids.length === 0) return;
  confirmDialog(
    scene,
    t('あふれた分を売る'),
    t('安いものから{n}個を売って倉庫に収めます\n（+{gold}G）', {
      n: plan.uids.length,
      gold: plan.gold,
    }),
    t('売る'),
    () => {
      sellItems(save, plan.uids);
      persist();
      sfx('drop');
      scene.scene.restart();
    },
  );
}
