// Trial 「役」 (debug only): a board with no arrows. Tap a piece, tap a cell: 役 light up the moment
// they are made. 「発火」 fires every piece in order against the enemy; a win brings two new pieces.
// Nothing here reads or changes the save (see src/core/yaku.ts and yakuRun.ts)
import Phaser from 'phaser';
import { sfx, sfxChainStep } from '../audio/sfx';
import { shapeBox, shapeOf } from '../core/shapes';
import type { ItemInstance } from '../core/types';
import {
  YAKU_IDS,
  YAKU_MULT,
  basePower,
  evaluateYaku,
  yakuHints,
  type YakuHint,
  type YakuHit,
  type YakuId,
  type YakuScore,
} from '../core/yaku';
import {
  YAKU_RUN,
  newYakuRun,
  yakuEnemyHp,
  yakuFire,
  yakuPut,
  yakuTake,
  type YakuRunState,
} from '../core/yakuRun';
import { getItemDef } from '../data/items';
import { t } from '../i18n';
import { hapticLight, hapticMedium, hapticSuccess } from '../platform/haptics';
import { gameSpeed } from '../platform/store';
import { ItemIcon } from '../ui/itemIcon';
import { Bar, Button, confirmDialog, fitText, panel, ribbon } from '../ui/kit/widgets';
import { ShapedIcon } from '../ui/shapedIcon';
import { COLORS, H, W, textStyle } from '../ui/theme';

const CELL = 120;
const LEFT = (W - YAKU_RUN.board.w * CELL) / 2;
const TOP = 260;
const HAND_Y = 890;
const HAND_SLOT = 112;

export const YAKU_COLOR: Record<YakuId, number> = {
  triple: 0xff7043,
  rainbow: 0x4fc3f7,
  pair: 0xce93d8,
  guard: 0x81c784,
  corners: 0xffd54f,
  full: 0xffffff,
};

/** The run in play: kept while the app is open, so leaving the screen does not lose it */
let run: YakuRunState | null = null;

export function yakuName(id: YakuId): string {
  return id === 'triple'
    ? t('三連')
    : id === 'rainbow'
      ? t('三色')
      : id === 'pair'
        ? t('双子')
        : id === 'guard'
          ? t('守り')
          : id === 'corners'
            ? t('四隅')
            : t('満杯');
}

export function yakuRule(id: YakuId): string {
  return id === 'triple'
    ? t('同じ属性が、縦か横に3つ並ぶ')
    : id === 'rainbow'
      ? t('違う属性が、縦か横に3つ並ぶ')
      : id === 'pair'
        ? t('同じ装備が隣り合う')
        : id === 'guard'
          ? t('攻撃の装備を、防具ではさむ')
          : id === 'corners'
            ? t('四隅が同じ属性')
            : t('盤面を全部埋める');
}

/** A dot in the piece's element color (defense gear: gray), so 役 can be read at a glance */
export const ELEMENT_COLOR: Record<string, number> = {
  fire: 0xff6a30,
  ice: 0x8adcff,
  thunder: 0xffe040,
  wind: 0x6ee08a,
  physical: 0xf0f0f0,
  blunt: 0xc89860,
  water: 0x3a7cff,
  oil: 0x7a4a9a,
  light: 0xfff4b0,
  dark: 0x5a3ad0,
};
export const DEFENSE_COLOR = 0xb0b0c0;

const hitKey = (h: YakuHit) => `${h.id}:${h.uids.slice().sort().join(',')}`;

export function showYakuList(scene: Phaser.Scene): void {
  const root = scene.add.container(0, 0).setDepth(2000);
  const shade = scene.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.7).setInteractive();
  root.add(shade);
  root.add(panel(scene, W / 2, H / 2, W - 60, 760, 'panel'));
  root.add(ribbon(scene, W / 2, H / 2 - 330, t('役の一覧')));
  const ids = Object.keys(YAKU_MULT) as YakuId[];
  ids.forEach((id, i) => {
    const y = H / 2 - 240 + i * 84;
    root.add(
      scene.add.text(
        70,
        y,
        `${yakuName(id)}  ×${YAKU_MULT[id]}`,
        textStyle(28, `#${YAKU_COLOR[id].toString(16).padStart(6, '0')}`),
      ),
    );
    root.add(
      fitText(scene.add.text(70, y + 38, yakuRule(id), textStyle(22, COLORS.textDim)), W - 140),
    );
  });
  root.add(
    fitText(
      scene.add
        .text(W / 2, H / 2 + 280, t('違う種類の役が重なると、掛け算になる'), textStyle(22))
        .setOrigin(0.5),
      W - 120,
    ),
  );
  root.add(
    new Button(scene, W / 2, H / 2 + 340, t('閉じる'), () => root.destroy(), {
      width: 240,
      height: 72,
      skin: 'gray',
    }),
  );
}

/** The color of a piece's element (defense gear: gray) */
export function elementColorOf(it: ItemInstance): number {
  const el = getItemDef(it.defId).element;
  return (el && ELEMENT_COLOR[el]) ?? DEFENSE_COLOR;
}

/** A thick edge in the element's color inside each of a piece's cells: what 役 are read by */
export function pieceEdge(
  g: Phaser.GameObjects.Graphics,
  cells: readonly { x: number; y: number }[],
  cell: number,
  color: number,
): void {
  g.lineStyle(7, color, 1);
  for (const p of cells)
    g.strokeRoundedRect(p.x - cell / 2 + 6, p.y - cell / 2 + 6, cell - 12, cell - 12, 9);
}

/** The 役 as small pictures with their multipliers, always on screen (two rows of three) */
export function yakuLegend(scene: Phaser.Scene, y: number): Phaser.GameObjects.Container {
  const root = scene.add.container(0, 0);
  const g = scene.add.graphics();
  root.add(g);
  const sq = (x: number, cy: number, color: number, size = 18) =>
    g
      .fillStyle(color, 1)
      .fillRoundedRect(x, cy - size / 2, size, size, 4)
      .lineStyle(2, 0x0c0a12, 1)
      .strokeRoundedRect(x, cy - size / 2, size, size, 4);
  const F = ELEMENT_COLOR.fire!;
  const I = ELEMENT_COLOR.ice!;
  const T = ELEMENT_COLOR.thunder!;
  const W_ = ELEMENT_COLOR.wind!;
  const draw: Record<YakuId, (x: number, cy: number) => void> = {
    triple: (x, cy) => [0, 21, 42].forEach((d) => sq(x + d, cy, F)),
    rainbow: (x, cy) => [F, T, I].forEach((c, i) => sq(x + i * 21, cy, c)),
    pair: (x, cy) => {
      sq(x + 8, cy, W_);
      sq(x + 34, cy, W_);
      g.fillStyle(0xffffff, 1).fillRect(x + 24, cy - 2, 12, 4);
    },
    guard: (x, cy) => [DEFENSE_COLOR, F, DEFENSE_COLOR].forEach((c, i) => sq(x + i * 21, cy, c)),
    corners: (x, cy) => {
      g.lineStyle(2, 0x6a6488, 1).strokeRect(x + 4, cy - 10, 52, 20);
      for (const [dx, dy] of [
        [0, -14],
        [48, -14],
        [0, 6],
        [48, 6],
      ] as const)
        g.fillStyle(I, 1).fillRect(x + dx, cy + dy, 10, 10);
    },
    full: (x, cy) => {
      [F, I, T, W_, DEFENSE_COLOR, F].forEach((c, i) =>
        g.fillStyle(c, 1).fillRect(x + (i % 3) * 20, cy - 12 + Math.floor(i / 3) * 12, 19, 11),
      );
    },
  };
  YAKU_IDS.forEach((id, i) => {
    const x = 26 + (i % 3) * 228;
    const cy = y + Math.floor(i / 3) * 40;
    draw[id](x, cy);
    root.add(
      fitText(
        scene.add
          .text(
            x + 70,
            cy,
            `${yakuName(id)} ×${YAKU_MULT[id]}`,
            textStyle(20, `#${YAKU_COLOR[id].toString(16).padStart(6, '0')}`),
          )
          .setOrigin(0, 0.5),
        150,
      ),
    );
  });
  return root;
}

export class YakuScene extends Phaser.Scene {
  private s!: YakuRunState;
  private score!: YakuScore;
  /** The piece picked up (from the hand or the board) */
  private held: string | null = null;
  private busy = false;
  private layer!: Phaser.GameObjects.Container;
  private fx!: Phaser.GameObjects.Container;
  private totalText!: Phaser.GameObjects.Text;
  private enemyText!: Phaser.GameObjects.Text;
  private note!: Phaser.GameObjects.Text;
  private hpBar!: Bar;
  private shown = 0;
  private icons = new Map<string, Phaser.GameObjects.Container>();
  /** The places lit for the held piece */
  private lit: YakuHint[] = [];
  /** The piece the player asked a hint for (the lit places show only while it is held) */
  private hintFor: string | null = null;

  constructor() {
    super('Yaku');
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COLORS.bg);
    run ??= newYakuRun(Date.now() % 100000);
    this.s = run;
    this.held = null;
    this.busy = false;
    this.add.existing(ribbon(this, W / 2, 56, t('試作: 役')));

    panel(this, W / 2, 168, W - 40, 130, 'inset');
    this.enemyText = this.add.text(48, 116, '', textStyle(24));
    this.hpBar = new Bar(this, 48, 172, W - 96, 26, 'red');
    this.totalText = this.add.text(W - 48, 200, '', textStyle(30, COLORS.gold)).setOrigin(1, 0.5);
    this.add.text(48, 200, t('盤面の火力'), textStyle(22, COLORS.textDim)).setOrigin(0, 0.5);

    panel(
      this,
      W / 2,
      TOP + (YAKU_RUN.board.h * CELL) / 2,
      YAKU_RUN.board.w * CELL + 24,
      YAKU_RUN.board.h * CELL + 24,
      'inset',
    );
    panel(this, W / 2, HAND_Y, W - 24, 132, 'inset');
    this.layer = this.add.container(0, 0);
    this.fx = this.add.container(0, 0).setDepth(50);
    this.note = this.add
      .text(W / 2, TOP + YAKU_RUN.board.h * CELL + 44, '', textStyle(22, COLORS.textDim))
      .setOrigin(0.5);

    const zone = this.add
      .zone(LEFT, TOP, YAKU_RUN.board.w * CELL, YAKU_RUN.board.h * CELL)
      .setOrigin(0, 0)
      .setInteractive();
    zone.on('pointerup', (p: Phaser.Input.Pointer) => this.tapBoard(p));
    const handZone = this.add
      .zone(0, HAND_Y - 70, W, 140)
      .setOrigin(0, 0)
      .setInteractive();
    handZone.on('pointerup', (p: Phaser.Input.Pointer) => this.tapHand(p));

    new Button(this, 250, 1008, t('発火'), () => this.fire(), {
      width: 420,
      height: 92,
      fontSize: 40,
      skin: 'gold',
      icon: 'swords',
      silent: true,
    });
    new Button(this, 590, 1008, t('ヒント'), () => this.hint(), {
      width: 200,
      height: 92,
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
    new Button(this, W / 2, 1204, t('役の一覧'), () => this.showList(), {
      width: 220,
      height: 64,
      skin: 'blue',
    });
    new Button(this, W - 130, 1204, t('最初から'), () => this.askRestart(), {
      width: 200,
      height: 64,
      skin: 'gray',
    });

    this.score = evaluateYaku(this.s.board, this.s.items);
    this.shown = this.score.total;
    this.render();
  }

  // ---- Drawing ----

  private cellXY(cell: number): { x: number; y: number } {
    return {
      x: LEFT + (cell % YAKU_RUN.board.w) * CELL + CELL / 2,
      y: TOP + Math.floor(cell / YAKU_RUN.board.w) * CELL + CELL / 2,
    };
  }

  /** The middle of a piece on the board (the middle of its box) */
  private pieceXY(uid: string): { x: number; y: number } {
    const cells = this.s.board.cells.flatMap((c, i) => (c === uid ? [i] : []));
    const pts = cells.map((c) => this.cellXY(c));
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    return {
      x: (Math.min(...xs) + Math.max(...xs)) / 2,
      y: (Math.min(...ys) + Math.max(...ys)) / 2,
    };
  }

  private icon(it: ItemInstance, x: number, y: number, cell: number): Phaser.GameObjects.Container {
    return it.shape ? new ShapedIcon(this, x, y, it, cell) : new ItemIcon(this, x, y, it, cell - 6);
  }

  /** Why a board piece has the power it has: "6 × 三連 2 × 双子 1.5 = 18" (null: no 役) */
  private breakdown(uid: string): string | null {
    const kinds = [
      ...new Set(this.score.hits.filter((h) => h.boost.includes(uid)).map((h) => h.id)),
    ];
    if (kinds.length === 0) return null;
    const base = Number(basePower(this.s.items.get(uid)!).toFixed(1));
    const parts = kinds.map((k) => `${yakuName(k)} ${YAKU_MULT[k]}`);
    return `${base} × ${parts.join(' × ')} = ${Math.round(this.score.power.get(uid) ?? 0)}`;
  }

  /** 「ヒント」: light the best places for the piece in hand */
  private hint(): void {
    if (this.busy || !this.held) {
      sfx('error');
      return;
    }
    sfx('click');
    this.hintFor = this.held;
    this.render();
  }

  private render(): void {
    const { board, items, hand } = this.s;
    this.layer.removeAll(true);
    this.icons.clear();
    const g = this.add.graphics();
    this.layer.add(g);
    // Cells
    for (let c = 0; c < board.cells.length; c++) {
      const p = this.cellXY(c);
      g.fillStyle(COLORS.cell, 1).fillRoundedRect(
        p.x - CELL / 2 + 3,
        p.y - CELL / 2 + 3,
        CELL - 6,
        CELL - 6,
        10,
      );
    }
    // Only when asked for (「ヒント」): where the held piece makes the board stronger (the best few
    // places), gold where it makes a new 役, pale where it only adds power. Finding the place is the
    // game, so nothing is lit otherwise
    const hints = this.held && this.hintFor === this.held ? yakuHints(board, items, this.held) : [];
    const lit = hints.filter((h) => h.delta > 0).slice(0, 3);
    this.lit = lit;
    lit.forEach((h, k) => {
      for (const c of h.cover) {
        const p = this.cellXY(c);
        g.fillStyle(
          h.made.length ? 0xffd54f : 0xa8c8ff,
          h.made.length ? (k === 0 ? 0.42 : 0.24) : 0.14,
        ).fillRoundedRect(p.x - CELL / 2 + 3, p.y - CELL / 2 + 3, CELL - 6, CELL - 6, 10);
      }
    });
    // Pieces, each edged in its element's color
    const edge = this.add.graphics();
    for (const uid of this.score.order) {
      const it = items.get(uid)!;
      const p = this.pieceXY(uid);
      const ic = this.icon(it, p.x, p.y, CELL);
      if (uid === this.held) ic.setAlpha(0.55);
      this.layer.add(ic);
      this.icons.set(uid, ic);
      pieceEdge(
        edge,
        board.cells.flatMap((c, i) => (c === uid ? [this.cellXY(i)] : [])),
        CELL,
        elementColorOf(it),
      );
    }
    this.layer.add(edge);
    // 役: a line through the pieces of each, and each piece's multiplier
    const lines = this.add.graphics();
    this.layer.add(lines);
    for (const h of this.score.hits) {
      if (h.uids.length < 2 || h.id === 'corners') continue;
      const pts = h.uids.map((u) => this.pieceXY(u));
      // A guard's line runs shield – attack – shield
      const path = h.id === 'guard' ? [pts[1]!, pts[0]!, pts[2]!] : pts;
      lines.lineStyle(10, YAKU_COLOR[h.id], 0.55).beginPath();
      path.forEach((p, i) => (i === 0 ? lines.moveTo(p.x, p.y) : lines.lineTo(p.x, p.y)));
      lines.strokePath();
      // Its name, between its first two pieces
      const a = path[0]!;
      const b = path[1]!;
      this.layer.add(
        this.add
          .text(
            (a.x + b.x) / 2,
            (a.y + b.y) / 2 + 30,
            `${yakuName(h.id)} ×${YAKU_MULT[h.id]}`,
            textStyle(18, `#${YAKU_COLOR[h.id].toString(16).padStart(6, '0')}`),
          )
          .setOrigin(0.5),
      );
    }
    for (const uid of this.score.order) {
      const m = this.score.mult.get(uid) ?? 1;
      if (m <= 1) continue;
      const cells = board.cells.flatMap((c, i) => (c === uid ? [i] : []));
      const p = this.cellXY(cells[0]!);
      this.layer.add(
        this.add
          .text(
            p.x + CELL / 2 - 10,
            p.y - CELL / 2 + 8,
            `×${Number(m.toFixed(2))}`,
            textStyle(m >= 4 ? 26 : 22, m >= 4 ? '#ff9a5a' : COLORS.gold),
          )
          .setOrigin(1, 0),
      );
    }
    for (const h of lit.slice(0, 1)) {
      const p = this.cellXY(h.cell);
      this.layer.add(
        this.add
          .text(p.x, p.y, `+${h.delta}`, textStyle(26, '#fff6c0'))
          .setOrigin(0.5)
          .setAlpha(0.95),
      );
    }
    // The hand
    hand.forEach((uid, i) => {
      const it = items.get(uid)!;
      const slot = this.handSlot();
      const x = this.handX(i);
      const { w, h } = shapeBox(shapeOf(it));
      const ic = this.icon(
        it,
        x,
        HAND_Y,
        it.shape ? Math.floor((slot - 8) / Math.max(w, h)) : slot - 16,
      );
      if (uid === this.held) {
        const ring = this.add
          .rectangle(x, HAND_Y, slot - 6, 118, 0xffd54f, 0.18)
          .setStrokeStyle(3, 0xffd54f);
        this.layer.add(ring);
      }
      this.layer.add(ic);
      this.icons.set(uid, ic);
      this.layer.add(
        this.add
          .rectangle(x, HAND_Y + 58, slot - 24, 8, elementColorOf(it))
          .setStrokeStyle(2, 0x0c0a12),
      );
    });
    // Texts
    const hp = yakuEnemyHp(this.s.level);
    this.enemyText.setText(t('敵 {n}体目  HP {hp}', { n: this.s.level, hp }));
    this.totalText.setText(String(this.shown));
    this.totalText.setColor(this.score.total >= hp ? COLORS.gold : COLORS.textWarn);
    this.hpBar.setRatio(1);
    const global = this.score.hits.filter((h) => h.id === 'corners' || h.id === 'full');
    this.note.setText(
      this.held
        ? this.s.board.cells.includes(this.held)
          ? (this.breakdown(this.held) ?? t('置くマスをタップ。手札の枠をタップで外す'))
          : this.hintFor === this.held
            ? t('置くマスをタップ（光るマスは役ができる）')
            : t('置くマスをタップ')
        : global.length
          ? global.map((h) => `${yakuName(h.id)} ×${YAKU_MULT[h.id]}`).join('  ')
          : this.score.order.length === 0
            ? t('手札の装備をタップして、盤面に置く')
            : '',
    );
    fitText(this.note, W - 40);
  }

  // ---- Input ----

  private tapBoard(p: Phaser.Input.Pointer): void {
    if (this.busy) return;
    const x = Math.floor((p.x - LEFT) / CELL);
    const y = Math.floor((p.y - TOP) / CELL);
    if (x < 0 || y < 0 || x >= YAKU_RUN.board.w || y >= YAKU_RUN.board.h) return;
    const cell = y * YAKU_RUN.board.w + x;
    const at = this.s.board.cells[cell] ?? null;
    if (!this.held) {
      if (!at) return;
      this.held = at;
      sfx('click');
      this.render();
      return;
    }
    if (at === this.held) {
      this.held = null;
      this.render();
      return;
    }
    // A tap anywhere on a lit place puts the piece exactly there
    const hint = this.lit.find((h) => h.cover.includes(cell));
    this.put(this.held, hint ? hint.cell : cell);
  }

  /** The hand's slot width: narrower when pieces taken off the board make it longer than usual */
  private handSlot(): number {
    return Math.min(HAND_SLOT, (W - 40) / Math.max(1, this.s.hand.length));
  }

  private handX(i: number): number {
    const n = Math.max(YAKU_RUN.hand, this.s.hand.length);
    return W / 2 + (i - (n - 1) / 2) * this.handSlot();
  }

  private tapHand(p: Phaser.Input.Pointer): void {
    if (this.busy) return;
    const i = Math.round((p.x - this.handX(0)) / this.handSlot());
    const uid = this.s.hand[i];
    if (this.held && this.s.board.cells.includes(this.held)) {
      // A board piece in hand: back to the hand
      yakuTake(this.s, this.held);
      this.held = null;
      sfx('click');
      this.refresh();
      return;
    }
    if (!uid) return;
    this.held = this.held === uid ? null : uid;
    sfx('click');
    this.render();
  }

  private put(uid: string, cell: number): void {
    const before = this.score;
    yakuPut(this.s, uid, cell);
    this.held = null;
    sfx('drop');
    hapticLight();
    this.refresh(before);
  }

  /** Work the board out again and draw it; with `before`, celebrate what is new */
  private refresh(before?: YakuScore): void {
    this.score = evaluateYaku(this.s.board, this.s.items);
    this.render();
    this.rollTotal(this.score.total);
    if (!before) return;
    const had = new Set(before.hits.map(hitKey));
    const fresh = this.score.hits.filter((h) => !had.has(hitKey(h)));
    if (fresh.length === 0) return;
    fresh.forEach((h, k) => this.celebrate(h, k));
    if (before.total > 0 && this.score.total > before.total)
      this.popText(
        W / 2,
        236,
        `+${Math.round((this.score.total / before.total - 1) * 100)}%`,
        '#fff6c0',
        38,
        fresh.length * 140,
      );
  }

  private rollTotal(to: number): void {
    const from = this.shown;
    this.tweens.addCounter({
      from,
      to,
      duration: 350,
      ease: 'Cubic.easeOut',
      onUpdate: (tw) => {
        this.shown = Math.round(tw.getValue() ?? to);
        this.totalText.setText(String(this.shown));
      },
    });
    if (to > from)
      this.tweens.add({ targets: this.totalText, scale: { from: 1.35, to: 1 }, duration: 300 });
  }

  /** A new 役: its pieces pop, its name flies up */
  private celebrate(h: YakuHit, k: number): void {
    this.time.delayedCall(k * 140, () => {
      const uids = h.uids.length ? h.uids : this.score.order;
      for (const u of uids) {
        const ic = this.icons.get(u);
        if (ic) this.tweens.add({ targets: ic, scale: { from: 1.25, to: 1 }, duration: 260 });
      }
      const pts = h.uids.length ? h.uids.map((u) => this.pieceXY(u)) : [this.cellXY(7)];
      const x = pts.reduce((s, p) => s + p.x, 0) / pts.length;
      const y = pts.reduce((s, p) => s + p.y, 0) / pts.length;
      const flash = this.add
        .rectangle(
          W / 2,
          TOP + (YAKU_RUN.board.h * CELL) / 2,
          YAKU_RUN.board.w * CELL,
          YAKU_RUN.board.h * CELL,
          YAKU_COLOR[h.id],
          0.22,
        )
        .setDepth(49);
      this.tweens.add({
        targets: flash,
        alpha: 0,
        duration: 260,
        onComplete: () => flash.destroy(),
      });
      this.popText(
        x,
        y - 30,
        `${yakuName(h.id)}! ×${YAKU_MULT[h.id]}`,
        `#${YAKU_COLOR[h.id].toString(16).padStart(6, '0')}`,
        40,
        0,
      );
      sfxChainStep(4 + k * 3);
      sfx(k === 0 ? 'merge' : 'open');
      hapticMedium();
    });
  }

  private popText(
    x: number,
    y: number,
    text: string,
    color: string,
    size: number,
    delay: number,
  ): void {
    const label = this.add
      .text(Phaser.Math.Clamp(x, 130, W - 130), y, text, textStyle(size, color))
      .setOrigin(0.5)
      .setAlpha(0);
    this.fx.add(label);
    // Pop in, stay readable, then fade
    this.tweens.add({
      targets: label,
      delay,
      y: y - 60,
      scale: { from: 1.5, to: 1 },
      duration: 420,
      ease: 'Back.easeOut',
      onStart: () => label.setAlpha(1),
    });
    this.tweens.add({
      targets: label,
      delay: delay + 800,
      alpha: 0,
      duration: 300,
      onComplete: () => label.destroy(),
    });
  }

  // ---- Firing ----

  private fire(): void {
    if (this.busy) return;
    if (this.score.order.length === 0) {
      sfx('error');
      return;
    }
    this.busy = true;
    this.held = null;
    this.render();
    const hp = yakuEnemyHp(this.s.level);
    const score = this.score;
    const step = Math.max(35, 80 / gameSpeed());
    let sum = 0;
    this.totalText.setText('0');
    sfx('fire');
    score.order.forEach((uid, i) => {
      this.time.delayedCall(120 + i * step, () => {
        const p = this.pieceXY(uid);
        const power = Math.round(score.power.get(uid) ?? 0);
        sum += power;
        const ic = this.icons.get(uid);
        if (ic) this.tweens.add({ targets: ic, scale: { from: 1.22, to: 1 }, duration: 180 });
        const m = score.mult.get(uid) ?? 1;
        this.popText(
          p.x,
          p.y - 20,
          String(power),
          m > 1 ? '#ffe070' : '#ffffff',
          m > 1 ? 34 : 26,
          0,
        );
        this.totalText.setText(String(sum));
        this.hpBar.setRatio(1 - sum / hp);
        sfxChainStep(i);
      });
    });
    this.time.delayedCall(120 + score.order.length * step + 260, () => {
      const r = yakuFire(this.s);
      this.totalText.setText(String(r.score.total));
      if (r.win) {
        sfx('enemyDown');
        hapticSuccess();
        this.popText(W / 2, 170, t('撃破！'), '#ffe070', 54, 0);
      } else {
        sfx('heroHurt');
        this.popText(
          W / 2,
          170,
          t('あと {n}', { n: r.hp - r.score.total }),
          COLORS.textWarn,
          40,
          0,
        );
      }
      this.time.delayedCall(520, () => {
        this.busy = false;
        this.score = evaluateYaku(this.s.board, this.s.items);
        this.shown = this.score.total;
        this.render();
        for (const u of r.drops) {
          const ic = this.icons.get(u);
          if (ic) this.tweens.add({ targets: ic, scale: { from: 0.2, to: 1 }, duration: 260 });
        }
        sfx('drop');
        if (r.lost.length)
          this.popText(
            W / 2,
            HAND_Y - 90,
            t('古い手札が {n}つ あふれた', { n: r.lost.length }),
            COLORS.textDim,
            24,
            0,
          );
      });
    });
  }

  // ---- Dialogs ----

  private showList(): void {
    showYakuList(this);
  }

  private askRestart(): void {
    if (this.busy) return;
    confirmDialog(
      this,
      t('最初から'),
      t('盤面と手札を捨てて、1体目からやり直す'),
      t('やり直す'),
      () => {
        run = newYakuRun(Date.now() % 100000);
        this.scene.restart();
      },
    );
  }
}
