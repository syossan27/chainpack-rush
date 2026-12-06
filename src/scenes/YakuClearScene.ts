// Trial 「役」, the clearing rule (debug only): put a piece, and the 役 it completes fire at the
// enemy and leave the board. One placement is one turn; each enemy must fall within a few turns.
// Nothing here reads or changes the save (see src/core/yakuClear.ts)
import Phaser from 'phaser';
import { sfx, sfxChainStep } from '../audio/sfx';
import { shapeBox, shapeOf } from '../core/shapes';
import type { ItemInstance } from '../core/types';
import { boardUids } from '../core/stack';
import { YAKU_MULT, basePower, type YakuId } from '../core/yaku';
import {
  YAKU_CLEAR,
  clearCanPlace,
  clearDeck,
  clearCover,
  clearDiscard,
  clearEnemyHp,
  clearHints,
  clearPreview,
  clearPut,
  newYakuClear,
  type ClearHint,
  type ClearResult,
  type YakuClearState,
} from '../core/yakuClear';
import { t } from '../i18n';
import { hapticLight, hapticMedium, hapticSuccess } from '../platform/haptics';
import { getSave } from '../platform/store';
import { ItemIcon } from '../ui/itemIcon';
import { Bar, Button, fitText, panel, ribbon } from '../ui/kit/widgets';
import { ShapedIcon } from '../ui/shapedIcon';
import { COLORS, H, W, textStyle } from '../ui/theme';
import {
  YAKU_COLOR,
  elementColorOf,
  pieceEdge,
  showYakuList,
  yakuLegend,
  yakuName,
} from './YakuScene';

const CELL = 120;
const LEFT = (W - YAKU_CLEAR.board.w * CELL) / 2;
const TOP = 260;
const HAND_Y = 876;
const HAND_SLOT = 170;

/** The run in play: kept while the app is open */
const runs: Record<'pool' | 'own', YakuClearState | null> = { pool: null, own: null };
/** The furthest enemy reached while the app is open */
const bestLevels: Record<'pool' | 'own', number> = { pool: 1, own: 1 };

/** How many pieces a run with the player's own gear needs at least (the strongest fill the rest) */
const OWN_DECK_MIN = 15;

/**
 * The player's deck: the gear on the board now (with what is stacked under it), filled up with the
 * strongest of the rest. Read only: the save is never changed
 */
function ownDeck(): ItemInstance[] {
  const save = getSave();
  const all = clearDeck(save.inventory);
  const on = new Set(boardUids(save.loadout));
  const deck = all.filter((i) => on.has(i.uid));
  const rest = all.filter((i) => !on.has(i.uid)).sort((a, b) => basePower(b) - basePower(a));
  return deck.concat(rest.slice(0, Math.max(0, OWN_DECK_MIN - deck.length)));
}

const hex = (c: number) => `#${c.toString(16).padStart(6, '0')}`;

export class YakuClearScene extends Phaser.Scene {
  private s!: YakuClearState;
  private held: string | null = null;
  private busy = false;
  private layer!: Phaser.GameObjects.Container;
  private fx!: Phaser.GameObjects.Container;
  private enemyText!: Phaser.GameObjects.Text;
  private turnText!: Phaser.GameObjects.Text;
  private note!: Phaser.GameObjects.Text;
  private bestText!: Phaser.GameObjects.Text;
  private hpBar!: Bar;
  private icons = new Map<string, Phaser.GameObjects.Container>();
  private lit: ClearHint[] = [];
  /** The piece the player asked a hint for */
  private hintFor: string | null = null;
  /** The enemy as it was before the move being shown (null: show the run as it is) */
  private shownEnemy: { level: number; hp: number; turns: number } | null = null;

  /** Played with the player's own gear (the board's pieces as the deck) */
  private own = false;

  constructor() {
    super('YakuClear');
  }

  init(data: { own?: boolean }): void {
    this.own = data.own === true;
  }

  private fresh(): YakuClearState {
    return newYakuClear(Date.now() % 100000, this.own ? ownDeck() : undefined);
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COLORS.bg);
    const mode = this.own ? 'own' : 'pool';
    let run = runs[mode];
    if (!run || run.over) run = runs[mode] = this.fresh();
    this.s = run;
    this.held = null;
    this.busy = false;
    this.shownEnemy = null;
    this.add.existing(
      ribbon(this, W / 2, 56, this.own ? t('試作: 役（自分の装備）') : t('試作: 役（消す）')),
    );

    panel(this, W / 2, 168, W - 40, 130, 'inset');
    this.enemyText = this.add.text(48, 116, '', textStyle(24));
    this.hpBar = new Bar(this, 48, 172, W - 96, 26, 'red');
    this.turnText = this.add.text(W - 48, 204, '', textStyle(30, COLORS.gold)).setOrigin(1, 0.5);
    this.bestText = this.add.text(48, 204, '', textStyle(20, COLORS.textDim)).setOrigin(0, 0.5);

    panel(
      this,
      W / 2,
      TOP + (YAKU_CLEAR.board.h * CELL) / 2,
      YAKU_CLEAR.board.w * CELL + 24,
      YAKU_CLEAR.board.h * CELL + 24,
      'inset',
    );
    panel(this, W / 2, HAND_Y, W - 24, 150, 'inset');
    this.layer = this.add.container(0, 0);
    this.fx = this.add.container(0, 0).setDepth(50);
    this.note = this.add
      .text(W / 2, TOP + YAKU_CLEAR.board.h * CELL + 44, '', textStyle(22, COLORS.textDim))
      .setOrigin(0.5);

    this.add
      .zone(LEFT, TOP, YAKU_CLEAR.board.w * CELL, YAKU_CLEAR.board.h * CELL)
      .setOrigin(0, 0)
      .setInteractive()
      .on('pointerup', (p: Phaser.Input.Pointer) => this.tapBoard(p));
    this.add
      .zone(0, HAND_Y - 75, W, 150)
      .setOrigin(0, 0)
      .setInteractive()
      .on('pointerup', (p: Phaser.Input.Pointer) => this.tapHand(p));

    new Button(this, 250, 1008, t('捨てる（1手使う）'), () => this.discard(), {
      width: 420,
      height: 84,
      fontSize: 26,
      skin: 'gray',
      silent: true,
    });
    new Button(this, 590, 1008, t('ヒント'), () => this.hint(), {
      width: 200,
      height: 84,
      fontSize: 26,
      skin: 'blue',
      silent: true,
    });
    yakuLegend(this, 1084);
    new Button(this, 130, 1204, t('戻る'), () => this.scene.start('Base'), {
      width: 200,
      height: 64,
      skin: 'gray',
      icon: 'back',
    });
    new Button(this, W / 2, 1204, t('役の一覧'), () => showYakuList(this), {
      width: 220,
      height: 64,
      skin: 'blue',
    });
    new Button(this, W - 130, 1204, t('最初から'), () => this.restart(), {
      width: 200,
      height: 64,
      skin: 'gray',
    });
    this.render();
  }

  // ---- Drawing ----

  private cellXY(cell: number): { x: number; y: number } {
    return {
      x: LEFT + (cell % YAKU_CLEAR.board.w) * CELL + CELL / 2,
      y: TOP + Math.floor(cell / YAKU_CLEAR.board.w) * CELL + CELL / 2,
    };
  }

  private boxXY(cells: number[]): { x: number; y: number } {
    const pts = cells.map((c) => this.cellXY(c));
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    return {
      x: (Math.min(...xs) + Math.max(...xs)) / 2,
      y: (Math.min(...ys) + Math.max(...ys)) / 2,
    };
  }

  private cellsOf(uid: string): number[] {
    return this.s.board.cells.flatMap((c, i) => (c === uid ? [i] : []));
  }

  private icon(it: ItemInstance, x: number, y: number, cell: number): Phaser.GameObjects.Container {
    return it.shape ? new ShapedIcon(this, x, y, it, cell) : new ItemIcon(this, x, y, it, cell - 6);
  }

  /** 「ヒント」: light the places where the piece in hand completes a 役 */
  private hint(): void {
    if (this.busy || this.s.over || !this.held) {
      sfx('error');
      return;
    }
    sfx('click');
    this.hintFor = this.held;
    this.render();
    if (this.lit.length === 0) this.pop(W / 2, 960, t('今は役にならない'), COLORS.textDim, 24, 0);
  }

  private render(): void {
    const { board, items, hand } = this.s;
    this.layer.removeAll(true);
    this.icons.clear();
    const g = this.add.graphics();
    this.layer.add(g);
    const tile = (c: number, color: number, alpha: number) => {
      const p = this.cellXY(c);
      g.fillStyle(color, alpha).fillRoundedRect(
        p.x - CELL / 2 + 3,
        p.y - CELL / 2 + 3,
        CELL - 6,
        CELL - 6,
        10,
      );
    };
    for (let c = 0; c < board.cells.length; c++) tile(c, COLORS.cell, 1);
    // Where the held piece completes a 役: the biggest bursts
    // Only when asked for (「ヒント」): finding the place is the game
    this.lit =
      this.held && this.hintFor === this.held
        ? clearHints(this.s, this.held)
            .filter((h) => h.damage > 0)
            .slice(0, 3)
        : [];
    this.lit.forEach((h, k) => h.cover.forEach((c) => tile(c, 0xffd54f, k === 0 ? 0.45 : 0.22)));
    const edge = this.add.graphics();
    const seen = new Set<string>();
    for (const uid of board.cells) {
      if (!uid || seen.has(uid)) continue;
      seen.add(uid);
      const it = items.get(uid)!;
      const cells = this.cellsOf(uid);
      const p = this.boxXY(cells);
      const ic = this.icon(it, p.x, p.y, CELL);
      this.layer.add(ic);
      this.icons.set(uid, ic);
      pieceEdge(
        edge,
        cells.map((c) => this.cellXY(c)),
        CELL,
        elementColorOf(it),
      );
    }
    this.layer.add(edge);
    for (const h of this.lit.slice(0, 1)) {
      const p = this.boxXY(h.cover);
      this.layer.add(
        this.add.text(p.x, p.y, String(h.damage), textStyle(30, '#fff6c0')).setOrigin(0.5),
      );
    }
    hand.forEach((uid, i) => {
      const it = items.get(uid)!;
      const x = W / 2 + (i - (YAKU_CLEAR.hand - 1) / 2) * HAND_SLOT;
      const { w, h } = shapeBox(shapeOf(it));
      if (uid === this.held)
        this.layer.add(
          this.add
            .rectangle(x, HAND_Y, HAND_SLOT - 10, 136, 0xffd54f, 0.18)
            .setStrokeStyle(3, 0xffd54f),
        );
      const ic = this.icon(it, x, HAND_Y, it.shape ? Math.floor(126 / Math.max(w, h)) : 116);
      this.layer.add(ic);
      this.icons.set(uid, ic);
      this.layer.add(
        this.add
          .rectangle(x, HAND_Y + 66, HAND_SLOT - 40, 8, elementColorOf(it))
          .setStrokeStyle(2, 0x0c0a12),
      );
    });
    // While a burst plays, the enemy shown is still the one it was fired at
    const e = this.shownEnemy ?? { level: this.s.level, hp: this.s.hp, turns: this.s.turnsLeft };
    const max = clearEnemyHp(e.level);
    this.enemyText.setText(
      t('敵 {n}体目  HP {hp} / {max}', { n: e.level, hp: Math.max(0, e.hp), max }),
    );
    this.hpBar.setRatio(e.hp / max);
    this.turnText.setText(t('あと {n}手', { n: e.turns }));
    this.turnText.setColor(e.turns <= 2 ? COLORS.textWarn : COLORS.gold);
    this.bestText.setText(
      t('最大の一撃 {n}  最高 {m}体目', {
        n: this.s.bestBurst,
        m: Math.max(bestLevels[this.own ? 'own' : 'pool'], this.s.level),
      }),
    );
    this.note.setText(
      this.held
        ? this.lit.length
          ? t('光るマスに置くと、役ができて発火する')
          : t('置くマスをタップ')
        : !clearCanPlace(this.s)
          ? t('置ける場所がない。手札を選んで捨てる')
          : t('違う種類の役を同時に作ると、種類の数だけ倍になる'),
    );
    fitText(this.note, W - 40);
  }

  // ---- Input ----

  private tapHand(p: Phaser.Input.Pointer): void {
    if (this.busy || this.s.over) return;
    const i = Math.round((p.x - W / 2) / HAND_SLOT + (YAKU_CLEAR.hand - 1) / 2);
    const uid = this.s.hand[i];
    if (!uid) return;
    this.held = this.held === uid ? null : uid;
    sfx('click');
    this.render();
  }

  private tapBoard(p: Phaser.Input.Pointer): void {
    if (this.busy || this.s.over || !this.held) return;
    const x = Math.floor((p.x - LEFT) / CELL);
    const y = Math.floor((p.y - TOP) / CELL);
    if (x < 0 || y < 0 || x >= YAKU_CLEAR.board.w || y >= YAKU_CLEAR.board.h) return;
    const tapped = y * YAKU_CLEAR.board.w + x;
    // A tap anywhere on a lit place puts the piece exactly there
    const cell = this.lit.find((h) => h.cover.includes(tapped))?.cell ?? tapped;
    const level = this.s.level;
    const before = { level, hp: this.s.hp, turns: this.s.turnsLeft };
    const uid = this.held;
    const cover = clearCover(this.s, uid, cell);
    if (!cover) {
      sfx('error');
      return;
    }
    // Where the pieces that fire are now: they are gone from the board once the move is made
    const ghosts = new Map<string, { it: ItemInstance; x: number; y: number }>();
    for (const f of clearPreview(this.s, uid, cell).fired)
      ghosts.set(f.uid, {
        it: this.s.items.get(f.uid)!,
        ...this.boxXY(f.uid === uid ? cover : this.cellsOf(f.uid)),
      });
    const r = clearPut(this.s, uid, cell);
    this.held = null;
    hapticLight();
    if (r.fired.length) this.shownEnemy = before;
    this.play(r, level, ghosts);
  }

  private discard(): void {
    if (this.busy || this.s.over) return;
    if (!this.held) {
      sfx('error');
      this.pop(W / 2, 990, t('捨てる手札を先に選ぶ'), COLORS.textDim, 24, 0);
      return;
    }
    const level = this.s.level;
    const r = clearDiscard(this.s, this.held);
    this.held = null;
    if (!r.ok) return;
    sfx('whiff');
    this.play(r, level);
  }

  /** Show what a move did: the burst (if any), then the board as it is now */
  private play(
    r: ClearResult,
    level: number,
    ghosts = new Map<string, { it: ItemInstance; x: number; y: number }>(),
  ): void {
    if (r.fired.length === 0) {
      sfx('drop');
      this.after(r);
      return;
    }
    this.busy = true;
    const kinds = [...new Set(r.hits.map((h) => h.id))];
    const step = 90;
    // The board without the fired pieces, and those pieces drawn over it until each has fired
    this.render();
    const shown = new Map<string, Phaser.GameObjects.Container>();
    for (const [uid, gh] of ghosts) {
      const ic = this.icon(gh.it, gh.x, gh.y, CELL);
      this.fx.add(ic);
      shown.set(uid, ic);
    }
    kinds.forEach((id, k) => this.banner(id, k));
    if (r.combo > 1)
      this.pop(
        W / 2,
        TOP + 330 + kinds.length * 56,
        t('{n}種類同時！ ×{m}', { n: kinds.length, m: r.combo }),
        '#ffffff',
        46,
        kinds.length * 120,
      );
    r.fired.forEach((f, i) => {
      this.time.delayedCall(260 + i * step, () => {
        const gh = ghosts.get(f.uid);
        const ic = shown.get(f.uid);
        if (ic)
          this.tweens.add({
            targets: ic,
            scale: { from: 1.3, to: 0.2 },
            alpha: { from: 1, to: 0 },
            duration: 260,
            ease: 'Cubic.easeIn',
            onComplete: () => ic.destroy(),
          });
        this.pop(
          gh?.x ?? W / 2,
          (gh?.y ?? TOP + 200) - 10,
          String(f.power),
          f.mult > 1 ? '#ffe070' : '#ffffff',
          f.mult > 2 ? 40 : 30,
          0,
        );
        sfxChainStep(i + kinds.length * 2);
        sfx('hit');
      });
    });
    this.time.delayedCall(260 + r.fired.length * step + 160, () => {
      this.pop(W / 2, 250, `-${r.damage}`, '#ff8a5a', kinds.length >= 2 ? 64 : 48, 0);
      if (kinds.length >= 2) {
        this.cameras.main.shake(180, 0.008);
        hapticSuccess();
      } else hapticMedium();
      // The enemy it was fired at takes the damage; then the board and the enemy as they are now
      if (this.shownEnemy) {
        this.shownEnemy.hp -= r.damage;
        this.render();
      }
      this.time.delayedCall(r.kills > 0 ? 320 : 120, () => {
        this.shownEnemy = null;
        this.busy = false;
        this.after(r, level);
      });
    });
  }

  private after(r: ClearResult, level?: number): void {
    if (r.kills > 0) {
      sfx(r.kills > 1 ? 'bossDown' : 'enemyDown');
      this.pop(
        W / 2,
        210,
        r.kills > 1 ? t('{n}体まとめて撃破！', { n: r.kills }) : t('撃破！'),
        '#ffe070',
        r.kills > 1 ? 56 : 50,
        0,
      );
      const mode = this.own ? 'own' : 'pool';
      bestLevels[mode] = Math.max(bestLevels[mode], this.s.level);
    }
    this.render();
    if (r.over) this.gameOver(level ?? this.s.level);
  }

  /** A 役's name across the board */
  private banner(id: YakuId, k: number): void {
    const flash = this.add
      .rectangle(
        W / 2,
        TOP + (YAKU_CLEAR.board.h * CELL) / 2,
        YAKU_CLEAR.board.w * CELL,
        YAKU_CLEAR.board.h * CELL,
        YAKU_COLOR[id],
        0.25,
      )
      .setDepth(49);
    this.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 300,
      delay: k * 120,
      onComplete: () => flash.destroy(),
    });
    this.pop(
      W / 2,
      TOP + 330 + k * 56,
      `${yakuName(id)}! ×${YAKU_MULT[id]}`,
      hex(YAKU_COLOR[id]),
      44,
      k * 120,
    );
    this.time.delayedCall(k * 120, () => sfx(k === 0 ? 'merge' : 'open'));
  }

  private pop(
    x: number,
    y: number,
    text: string,
    color: string,
    size: number,
    delay: number,
  ): void {
    const label = this.add
      .text(Phaser.Math.Clamp(x, 110, W - 110), y, text, textStyle(size, color))
      .setOrigin(0.5)
      .setAlpha(0);
    this.fx.add(label);
    this.tweens.add({
      targets: label,
      delay,
      y: y - 50,
      scale: { from: 1.5, to: 1 },
      duration: 380,
      ease: 'Back.easeOut',
      onStart: () => label.setAlpha(1),
    });
    this.tweens.add({
      targets: label,
      delay: delay + 750,
      alpha: 0,
      duration: 280,
      onComplete: () => label.destroy(),
    });
  }

  // ---- The end of a run ----

  private gameOver(level: number): void {
    sfx('runEnd');
    const root = this.add.container(0, 0).setDepth(2000);
    root.add(this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.72).setInteractive());
    root.add(panel(this, W / 2, H / 2, W - 100, 420, 'panel'));
    root.add(ribbon(this, W / 2, H / 2 - 160, t('手数切れ')));
    root.add(
      this.add
        .text(W / 2, H / 2 - 60, t('{n}体目まで', { n: level }), textStyle(44, COLORS.gold))
        .setOrigin(0.5),
    );
    root.add(
      this.add
        .text(W / 2, H / 2 + 10, t('最大の一撃 {n}', { n: this.s.bestBurst }), textStyle(28))
        .setOrigin(0.5),
    );
    root.add(
      new Button(this, W / 2, H / 2 + 120, t('もう1回'), () => this.restart(), {
        width: 320,
        height: 96,
        fontSize: 36,
        skin: 'gold',
      }),
    );
  }

  private restart(): void {
    if (this.busy) return;
    runs[this.own ? 'own' : 'pool'] = this.fresh();
    this.scene.restart({ own: this.own });
  }
}
