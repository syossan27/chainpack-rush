// The battle scene: a falling board. Drag across neighbours of the same weapon and let go:
// the path fires. The enemy attacks on its own clock, stopped only while a firing plays.
// Loot, gold and skill points are banked into the save at each boss and when the run ends
import Phaser from 'phaser';
import { sfx, sfxChainStep } from '../audio/sfx';
import type { RunResult } from '../core/runResult';
import { consumableSlots, heroFrom, ownedArtifactIds, rememberConsumables } from '../core/economy';
import { randomSeed } from '../core/rng';
import {
  TRACE,
  canExtend,
  newRegionTrace,
  newTrace,
  reachableTechniques,
  traceConsume,
  takeRelic,
  traceCandidates,
  traceFire,
  traceRetreat,
  traceRevive,
  traceStep,
  TRACE_TICK,
  type Boost,
  type EnemyHit,
  type FoeView,
  type TraceHero,
  type TraceRunConfig,
  type TraceState,
  type TraceWave,
} from '../core/trace';
import type { ItemInstance } from '../core/types';
import { ELITES, MONETIZE } from '../config/balance';
import { DEMO_REGION, DEMO_RELICS, DEMO_SECONDS, demoHero, demoSet } from '../data/demoRun';
import { earnReward, isPremium } from '../platform/monetization';
import { getEnemyDef } from '../data/enemies';
import { STATUS_NAMES, getItemDef } from '../data/items';
import { ENDLESS, REGIONS, getRegion } from '../data/regions';
import { getRelic, type RelicId } from '../data/relics';
import {
  SKILL_ARMS,
  SKILL_NODES,
  buySkill,
  cleanOwned,
  skillBlock,
  skillFx,
  skillSeen,
  skillSpent,
  type SkillNode,
} from '../data/traceSkills';
import { getTechnique } from '../data/techniques';
import { t } from '../i18n';
import { hapticLight, hapticMedium } from '../platform/haptics';
import { demoPending, runTutorial } from '../ui/tutorial';
import { challengeOfPeriod } from '../core/challenge';
import {
  allowedInChallenge,
  buildSubmission,
  endlessSeason,
  rankedHero,
  type HeroBasis,
  type RankMode,
} from '../core/ranking';
import { session, type ChallengeSortie } from '../platform/session';
import { gameSpeed, getSave, persist } from '../platform/store';
import { ItemIcon } from '../ui/itemIcon';
import { Bar, Button, choiceDialog, fitText, panel, ribbon } from '../ui/kit/widgets';
import { COLORS, H, W, textStyle } from '../ui/theme';
import { DEFENSE_COLOR, ELEMENT_COLOR } from '../ui/elementColors';

const CELL = 108;
const LEFT = (W - TRACE.board.w * CELL) / 2;
const TOP = 286;
const POWER_COLOR = 0xffffff;

/** Consumables used in the run in play/** How often each consumable was used in the run in play (uid → times) */
let usedItems = new Map<string, number>();

/** The trial kept the skill web under its own key: carry it over into the save once */
const OLD_SKILL_KEY = 'bp30.trial.traceSkills.v2';

/** The skill web's points and held nodes (in the save) */
function skillTree(): { points: number; owned: string[] } {
  const save = getSave();
  try {
    const raw = localStorage.getItem(OLD_SKILL_KEY);
    if (raw) {
      localStorage.removeItem(OLD_SKILL_KEY);
      const o = JSON.parse(raw) as { points?: unknown; owned?: unknown };
      if (typeof o.points === 'number' && o.points > save.trace.points && Array.isArray(o.owned)) {
        const owned = cleanOwned(o.owned.filter((x): x is string => typeof x === 'string'));
        if (skillSpent(owned) <= o.points) {
          save.trace.points = Math.floor(o.points);
          save.trace.owned = owned;
          persist();
        }
      }
    }
  } catch {
    // No storage, or nothing worth carrying over
  }
  return save.trace;
}

function saveSkillTree(): void {
  persist();
}

function skillText(n: SkillNode): string {
  return t(n.text, {
    v: n.shown ?? '',
    el: n.arm >= 0 ? t(SKILL_ARMS[n.arm]!.label) : '',
  });
}

/** Pixels per step of the web, and where its middle sits in the dialog */
const WEB_STEP = 82;

const hex = (c: number) => `#${c.toString(16).padStart(6, '0')}`;
const cx = (cell: number) => LEFT + (cell % TRACE.board.w) * CELL + CELL / 2;
const cy = (cell: number) => TOP + Math.floor(cell / TRACE.board.w) * CELL + CELL / 2;

function boostColor(b: Boost): number {
  if (b.kind === 'power') return POWER_COLOR;
  if (b.kind === 'guard') return DEFENSE_COLOR;
  return (b.element && ELEMENT_COLOR[b.element]) ?? POWER_COLOR;
}

/**
 * The gear a set is picked from: one piece per kind, the strongest first. A kind already in the set
 * shows the piece that is in it (a stronger copy picked up later does not take its place unseen)
 */
function candidates(): ItemInstance[] {
  const save = getSave();
  const inSet = save.inventory.filter((i) => save.trace.set.includes(i.uid));
  const kinds = new Set(inSet.map((i) => i.defId));
  return traceCandidates(inSet).concat(
    traceCandidates(save.inventory).filter((i) => !kinds.has(i.defId)),
  );
}

/** What a relic pays for in this battle */
function relicLine(id: RelicId, s: TraceState): string {
  const R = TRACE.relic;
  switch (id) {
    case 'bell':
      return t('なぞりの最後の駒が2回発火する');
    case 'fist':
      return t('{n}つ以上なぞるとダメージ ×{v}', { n: R.fistMin, v: R.fist });
    case 'eye':
      return t('斜めにつないだ駒のダメージ ×{v}', { v: R.eye });
    case 'ward':
      return t('勝手に発火するたびに盾 +{v}', { v: Math.round(s.unit * R.ward) });
    case 'fang':
      return t('{n}つ以上なぞると、与えたダメージの{v}%を回復', {
        n: R.fangMin,
        v: Math.round(R.fang * 100),
      });
    default:
      return '';
  }
}

interface Sprite {
  root: Phaser.GameObjects.Container;
  marks: Phaser.GameObjects.Graphics;
  boosts: Boost[];
}

export class TraceScene extends Phaser.Scene {
  private s!: TraceState;
  private busy = false;
  private picking = false;
  private ended = false;
  private path: number[] = [];
  private dragging = false;
  private layer!: Phaser.GameObjects.Container;
  private line!: Phaser.GameObjects.Graphics;
  private fx!: Phaser.GameObjects.Container;
  private sprites = new Map<number, Sprite>();
  private enemyText!: Phaser.GameObjects.Text;
  private enemyHpText!: Phaser.GameObjects.Text;
  private enemyBar!: Bar;
  private heroText!: Phaser.GameObjects.Text;
  private shieldText!: Phaser.GameObjects.Text;
  private heroBar!: Bar;
  private note!: Phaser.GameObjects.Text;
  private historyRow!: Phaser.GameObjects.Container;
  private relicRow!: Phaser.GameObjects.Container;
  private timeText!: Phaser.GameObjects.Text;
  private itemRow!: Phaser.GameObjects.Container;
  private foeSig = '';
  private clockDebt = 0;
  /** A beginner guide is on screen: the clock waits */
  private guiding = false;
  private setRow!: Phaser.GameObjects.Container;

  constructor() {
    super('Trace');
  }

  /** 'set' / 'skills': opened from the stage select only to choose the set or to look at the web */
  private menu: 'set' | 'skills' | null = null;
  private regionId = REGIONS[0]!.id;
  /** Bosses whose skill point is already in the save */
  private banked = 0;
  private seed = 1;
  /** A challenge (the same seed, region and rules for everyone), an endless run, or an ordinary one */
  private challenge: ChallengeSortie | null = null;
  private mode: RankMode | 'normal' = 'normal';
  /** The first sortie: a borrowed, strongest hero. Nothing of it is kept */
  private demo = false;
  /** The revive question is up */
  private asking = false;
  /** What the run started from (a ranked run is sent with it) */
  private cfg: TraceRunConfig | null = null;
  private basis: HeroBasis | null = null;
  private owned: string[] = [];

  /** Where the set and skill dialogs go back to */
  private back: 'Base' | 'StageSelect' = 'StageSelect';

  init(data?: { open?: 'set' | 'skills'; back?: 'Base' }): void {
    this.menu = data?.open ?? null;
    this.back = data?.back ?? 'StageSelect';
  }

  create(): void {
    this.cameras.main.setBackgroundColor(COLORS.bg);
    // A challenge is taken once (the result screen sets it again for 「もう一度」)
    this.challenge = this.menu ? null : session.challenge;
    if (!this.menu) session.challenge = null;
    this.demo = !this.menu && !this.challenge && demoPending();
    this.asking = false;
    const want = this.demo ? DEMO_REGION : (this.challenge?.regionId ?? session.regionId);
    this.regionId =
      want === ENDLESS.id ? ENDLESS.id : (REGIONS.find((r) => r.id === want)?.id ?? REGIONS[0]!.id);
    this.mode = this.challenge ? 'challenge' : this.regionId === ENDLESS.id ? 'endless' : 'normal';
    if (this.mode !== 'normal') this.demo = false;
    this.busy = false;
    this.picking = false;
    this.ended = false;
    this.path = [];
    this.dragging = false;
    this.sprites = new Map();
    this.add.existing(
      ribbon(this, W / 2, 56, t(this.challenge?.name ?? getRegion(this.regionId).name)),
    );

    panel(this, W / 2, 150, W - 40, 104, 'inset');
    this.enemyText = this.add.text(48, 122, '', textStyle(24)).setOrigin(0, 0.5);
    this.enemyHpText = this.add
      .text(W - 48, 122, '', textStyle(22, COLORS.textDim))
      .setOrigin(1, 0.5);
    this.enemyBar = new Bar(this, 48, 166, W - 96, 26, 'red');
    this.historyRow = this.add.container(0, 238);
    this.relicRow = this.add.container(0, 238);
    this.timeText = this.add.text(W - 40, 56, '', textStyle(30, COLORS.gold)).setOrigin(1, 0.5);

    panel(
      this,
      W / 2,
      TOP + (TRACE.board.h * CELL) / 2,
      TRACE.board.w * CELL + 20,
      TRACE.board.h * CELL + 20,
      'inset',
    );
    this.layer = this.add.container(0, 0);
    this.line = this.add.graphics().setDepth(40);
    this.fx = this.add.container(0, 0).setDepth(50);
    this.note = this.add
      .text(W / 2, TOP + TRACE.board.h * CELL + 36, '', textStyle(22, COLORS.textDim))
      .setOrigin(0.5);

    panel(this, W / 2, 940, W - 40, 96, 'inset');
    this.heroText = this.add.text(48, 916, '', textStyle(24)).setOrigin(0, 0.5);
    this.shieldText = this.add.text(W - 48, 916, '', textStyle(24, '#9fd0ff')).setOrigin(1, 0.5);
    this.heroBar = new Bar(this, 48, 956, W - 96, 26, 'green');
    this.setRow = this.add.container(0, 1058);
    this.itemRow = this.add.container(0, 1138);

    new Button(this, 190, 1204, t('撤退'), () => this.retreat(), {
      width: 300,
      height: 64,
      skin: 'gray',
      icon: 'back',
    });
    new Button(this, W - 190, 1204, t('必殺技'), () => this.showTechs(), {
      width: 300,
      height: 64,
      skin: 'blue',
    });

    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => this.onDown(p));
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => this.onMove(p));
    this.input.on('pointerup', () => this.onUp());
    this.input.on('pointerupoutside', () => this.onUp());

    if (this.menu) {
      // Only a board to look at behind the dialog
      this.s = newTrace(1, this.pickedItems());
      this.ended = true;
      this.rebuild();
      if (this.menu === 'set') this.showPicker();
      else this.showSkills(() => this.scene.start(this.back));
    } else this.start();
  }

  /** Leave the run with what it has earned */
  private retreat(): void {
    if (this.picking) return;
    if (this.ended || !this.s.run) {
      this.scene.start('StageSelect');
      return;
    }
    if (this.busy) return;
    traceRetreat(this.s);
    this.finish();
  }

  /** A boss beaten is a skill point at once (leaving the run early loses nothing) */
  private bank(): void {
    const r = this.s.run;
    // A challenge pays nothing: it is the same for everyone
    if (!r || this.demo || this.mode === 'challenge' || r.bosses <= this.banked) return;
    getSave().trace.points += r.bosses - this.banked;
    this.banked = r.bosses;
    persist();
  }

  override update(_time: number, delta: number): void {
    if (this.busy || this.picking || this.ended || this.guiding || this.asking) return;
    // The demo is a short parade: the time its bosses give never carries it past its length
    if (this.demo && this.s.run)
      this.s.run.timeLeft = Math.min(
        this.s.run.timeLeft,
        Math.max(TRACE_TICK, DEMO_SECONDS - this.s.ticks * TRACE_TICK),
      );
    // The clock runs in whole ticks, so that a run can be played again from its inputs
    this.clockDebt += Math.min(delta, 250) / 1000;
    const hits: EnemyHit[] = [];
    while (this.clockDebt >= TRACE_TICK && !this.s.over && !this.s.offer) {
      this.clockDebt -= TRACE_TICK;
      hits.push(...traceStep(this.s));
    }
    this.refreshTime();
    if (this.s.run) {
      // Poison, a goblin running off, a boss beaten by poison: the field may change between firings
      const r = this.s.run;
      const f = r.foes[0];
      const sig = `${r.made}:${r.foes.length}:${f ? Math.ceil(f.hp) : 0}:${f ? [...f.statuses.keys()].join() : ''}`;
      if (sig !== this.foeSig) this.refreshBars();
      this.bank();
      if (this.s.offer) this.showRelics(true);
    }
    if (this.s.over && !hits.length) this.finish();
    if (!hits.length) return;
    for (const h of hits) {
      sfx(h.damage > h.blocked ? 'heroHurt' : 'defense');
      this.float(
        W / 2,
        900,
        h.damage > h.blocked ? `-${h.damage - h.blocked}` : t('ガード'),
        '#ff7060',
        34,
      );
    }
    this.cameras.main.shake(120, 0.006);
    hapticMedium();
    this.refreshBars();
    if (this.s.over) this.finish();
  }

  // ----- the set -----

  /**
   * The set in the save; with none chosen yet, the strongest five kinds. In a challenge: the gear
   * of the set its rules allow, filled up with the strongest other gear they allow
   */
  private pickedItems(): ItemInstance[] {
    const all = candidates();
    const tr = getSave().trace;
    if (!tr.set.length) {
      tr.set = all.slice(0, TRACE.slots).map((i) => i.uid);
      persist();
    }
    const own = tr.set
      .map((u) => all.find((i) => i.uid === u))
      .filter((i): i is ItemInstance => !!i);
    if (!this.challenge) return own;
    const rules = challengeOfPeriod(this.challenge.period).rules;
    // One piece per kind: the strongest the rules allow (a rarer one may be banned)
    const ok = traceCandidates(getSave().inventory.filter((i) => allowedInChallenge(i, rules)));
    const set = own
      .map((i) => ok.find((o) => o.defId === i.defId))
      .filter((i): i is ItemInstance => !!i);
    const max = Math.min(TRACE.slots, rules.maxKinds ?? TRACE.slots);
    for (const i of ok) if (set.length < max && !set.includes(i)) set.push(i);
    return set.slice(0, max);
  }

  private start(): void {
    const save = getSave();
    const set = this.demo ? demoSet() : this.pickedItems();
    const owned = skillTree().owned.slice();
    this.basis = null;
    let hero: TraceHero;
    if (this.demo) {
      this.seed = randomSeed();
      hero = demoHero();
    } else if (this.mode === 'normal') {
      this.seed = randomSeed();
      // The star rewards are gone: the skill web stands in for them
      hero = {
        ...heroFrom(save.upgrades),
        skills: skillFx(owned),
        ownedArtifacts: [...ownedArtifactIds(save)],
        firstRun: save.stats.runs === 0,
      };
    } else {
      // Ranked: the hero is built the way the server builds it again
      this.seed = this.challenge?.seed ?? randomSeed();
      const u = save.upgrades;
      this.basis =
        this.mode === 'endless' ? { maxHp: u.maxHp, attack: u.attack, runTime: u.runTime } : null;
      hero = rankedHero(this.mode, this.basis, owned);
    }
    this.cfg = { seed: this.seed, set, regionId: this.regionId, hero };
    this.owned = owned;
    this.s = newRegionTrace(this.seed, set, this.regionId, hero);
    if (this.demo) this.s.relics = DEMO_RELICS.slice();
    usedItems = new Map();
    this.banked = 0;
    this.ended = false;
    this.busy = false;
    this.path = [];
    this.rebuild();
    if (this.s.offer) this.showRelics(true);
    const boardRect = {
      x: W / 2,
      y: TOP + (TRACE.board.h * CELL) / 2,
      w: TRACE.board.w * CELL + 20,
      h: TRACE.board.h * CELL + 20,
    };
    runTutorial(
      this,
      'run',
      [
        ...(this.demo
          ? [
              {
                rect: null,
                text: t(
                  '最初の出撃は、伝説の装備を借りた体験だよ。\nスキルも強化もぜんぶそろった、\nいちばん強い姿で戦ってみよう！',
                ),
              },
            ]
          : []),
        {
          rect: boardRect,
          text: t(
            '同じ武器を指でなぞって、離すと発火！\nとなり同士なら、ななめにもつながるよ。\n長くつなぐほど強い',
          ),
        },
        {
          rect: { x: W / 2, y: 150, w: W - 40, h: 104 },
          text: t('敵はこちらを待たずに攻撃してくる。\n盾の武器をなぞると、盾で受けられるよ'),
        },
        {
          rect: { x: W - 90, y: 56, w: 170, h: 60 },
          text: t(
            this.demo
              ? '残り時間。0になるか、HPがなくなると終わり'
              : '残り時間。0になるか、HPがなくなると終わり。\n拾った装備は持ち帰れるよ',
          ),
        },
      ],
      { onStart: () => (this.guiding = true), onDone: () => (this.guiding = false) },
    );
  }

  private showPicker(): void {
    if (this.picking) return;
    this.picking = true;
    this.cancelPath();
    const all = candidates().slice(0, 30);
    this.pickedItems();
    const tr = getSave().trace;
    const root = this.add.container(0, 0).setDepth(2000);
    root.add(this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.75).setInteractive());
    root.add(panel(this, W / 2, H / 2, W - 40, 1040, 'panel'));
    root.add(ribbon(this, W / 2, H / 2 - 480, t('セットを選ぶ')));
    root.add(
      fitText(
        this.add
          .text(
            W / 2,
            H / 2 - 420,
            t('落ちてくる武器を5つまで選ぶ。空きは×になって落ちてくる'),
            textStyle(22),
          )
          .setOrigin(0.5),
        W - 100,
      ),
    );
    const count = this.add.text(W / 2, H / 2 + 300, '', textStyle(26, COLORS.gold)).setOrigin(0.5);
    const techs = this.add
      .text(W / 2, H / 2 + 346, '', { ...textStyle(20, COLORS.textDim), align: 'center' })
      .setOrigin(0.5, 0);
    root.add([count, techs]);
    const marks = this.add.graphics();
    const size = 100;
    const perRow = 6;
    const left = (W - perRow * size) / 2 + size / 2;
    const draw = () => {
      marks.clear();
      all.forEach((it, i) => {
        if (!tr.set.includes(it.uid)) return;
        const x = left + (i % perRow) * size;
        const y = H / 2 - 340 + Math.floor(i / perRow) * size;
        marks.lineStyle(6, 0xffd84a, 1);
        marks.strokeRoundedRect(x - size / 2 + 3, y - size / 2 + 3, size - 6, size - 6, 8);
      });
      count.setText(t('{n} / {max}', { n: tr.set.length, max: TRACE.slots }));
      const can = reachableTechniques(this.pickedItems().map((i) => i.defId));
      techs.setText(
        can.length
          ? t('出せる必殺技: {list}', { list: can.map((c) => t(c.name)).join(' / ') })
          : t('このセットで出せる必殺技はない'),
      );
      fitText(techs, W - 100);
    };
    all.forEach((it, i) => {
      const x = left + (i % perRow) * size;
      const y = H / 2 - 340 + Math.floor(i / perRow) * size;
      const ic = new ItemIcon(this, x, y, it, size - 8);
      ic.setSize(size, size).setInteractive();
      ic.on('pointerup', () => {
        if (tr.set.includes(it.uid)) tr.set = tr.set.filter((u) => u !== it.uid);
        else if (tr.set.length < TRACE.slots) tr.set = tr.set.concat(it.uid);
        else return;
        persist();
        hapticLight();
        draw();
      });
      root.add(ic);
    });
    root.add(marks);
    draw();
    // The consumable slots: tap to put one in or take it out
    const save = getSave();
    const slotMax = consumableSlots(save);
    const potions = save.inventory.filter((i) => getItemDef(i.defId).kind === 'consumable');
    const slotText = this.add
      .text(W / 2, H / 2 + 158, '', textStyle(22, COLORS.textDim))
      .setOrigin(0.5);
    const slotMarks = this.add.graphics();
    const shown = potions.slice(0, 8);
    const px = (i: number) => W / 2 + (i - (shown.length - 1) / 2) * 84;
    const drawSlots = () => {
      slotText.setText(
        t('消耗品 {n} / {max}', { n: save.loadout.consumables.length, max: slotMax }),
      );
      slotMarks.clear();
      shown.forEach((it, i) => {
        if (!save.loadout.consumables.includes(it.uid)) return;
        slotMarks.lineStyle(5, 0xffd84a, 1);
        slotMarks.strokeRoundedRect(px(i) - 38, H / 2 + 222 - 38, 76, 76, 8);
      });
    };
    shown.forEach((it, i) => {
      const ic = new ItemIcon(this, px(i), H / 2 + 222, it, 70);
      ic.setSize(80, 80).setInteractive();
      ic.on('pointerup', () => {
        const slots = save.loadout.consumables;
        if (slots.includes(it.uid)) save.loadout.consumables = slots.filter((u) => u !== it.uid);
        else if (slots.length < slotMax) slots.push(it.uid);
        else return;
        rememberConsumables(save);
        persist();
        hapticLight();
        drawSlots();
      });
      root.add(ic);
    });
    root.add([slotText, slotMarks]);
    drawSlots();
    runTutorial(this, 'board', [
      {
        rect: null,
        text: t(
          'ここで「セット」を選ぶよ。\n選んだ武器が、戦闘で上から落ちてくる。\n空いた枠は×になるから、5つ選ぼう',
        ),
      },
    ]);
    root.add(
      new Button(
        this,
        W / 2,
        H / 2 + 450,
        t('決定'),
        () => {
          if (!tr.set.length) return;
          this.scene.start(this.back === 'Base' ? 'Base' : 'StageSelect');
        },
        { width: 300, height: 84, skin: 'gold' },
      ),
    );
  }

  private showTechs(): void {
    if (this.picking) return;
    this.picking = true;
    this.cancelPath();
    const can = reachableTechniques(this.pickedItems().map((i) => i.defId));
    const root = this.add.container(0, 0).setDepth(2000);
    root.add(this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.75).setInteractive());
    root.add(panel(this, W / 2, H / 2, W - 60, 700, 'panel'));
    root.add(ribbon(this, W / 2, H / 2 - 300, t('必殺技')));
    root.add(
      fitText(
        this.add
          .text(W / 2, H / 2 - 236, t('この順番で3回なぞると、3回目が必殺技になる'), textStyle(22))
          .setOrigin(0.5),
        W - 120,
      ),
    );
    if (!can.length)
      root.add(
        this.add
          .text(
            W / 2,
            H / 2 - 100,
            t('このセットで出せる必殺技はない'),
            textStyle(24, COLORS.textDim),
          )
          .setOrigin(0.5),
      );
    can.slice(0, 5).forEach((c, i) => {
      const y = H / 2 - 170 + i * 84;
      root.add(this.add.text(70, y, t(c.name), textStyle(26, COLORS.gold)));
      root.add(
        fitText(this.add.text(70, y + 36, t(c.hint), textStyle(20, COLORS.textDim)), W - 140),
      );
    });
    root.add(
      new Button(
        this,
        W / 2,
        H / 2 + 290,
        t('閉じる'),
        () => {
          root.destroy();
          this.picking = false;
        },
        { width: 240, height: 72, skin: 'gray' },
      ),
    );
  }

  /**
   * The skill web: drag to look around, tap a node to read it. A node shows once it touches a held
   * one; the rest are dim shapes. Opens over anything
   */
  private showSkills(onClose?: () => void): void {
    const root = this.add.container(0, 0).setDepth(3000);
    const viewTop = H / 2 - 400;
    const viewH = 600;
    const midY = viewTop + viewH / 2;
    const web = this.add.container(W / 2, midY);
    const info = this.add.container(0, 0);
    const pointsText = this.add
      .text(W / 2, H / 2 - 440, '', textStyle(30, COLORS.gold))
      .setOrigin(0.5);
    let chosen: SkillNode | null = null;

    const draw = () => {
      web.removeAll(true);
      info.removeAll(true);
      const tr = skillTree();
      const owned = new Set(cleanOwned(tr.owned));
      const free = tr.points - skillSpent(tr.owned);
      pointsText.setText(t('スキルポイント {n}', { n: free }));
      const g = this.add.graphics();
      web.add(g);
      const px = (n: SkillNode) => [n.x * WEB_STEP, n.y * WEB_STEP] as const;
      for (const n of SKILL_NODES)
        for (const l of n.links) {
          if (l < n.id) continue;
          const m = SKILL_NODES.find((x) => x.id === l)!;
          const lit = owned.has(n.id) && owned.has(m.id);
          g.lineStyle(lit ? 6 : 3, lit ? 0xffd84a : 0x4a4458, 1);
          g.lineBetween(...px(n), ...px(m));
        }
      for (const n of SKILL_NODES) {
        const [x, y] = px(n);
        const has = owned.has(n.id);
        const seen = skillSeen(tr.owned, n.id);
        const color = n.arm >= 0 ? SKILL_ARMS[n.arm]!.color : 0xffd84a;
        const r = n.kind === 'big' || n.kind === 'start' ? 30 : n.kind === 'system' ? 28 : 20;
        g.fillStyle(0x15121c, 1);
        g.lineStyle(has ? 5 : 3, has ? 0xffd84a : seen ? color : 0x4a4458, 1);
        if (n.kind === 'system') {
          g.fillRect(x - r, y - r, r * 2, r * 2);
          if (has) g.fillStyle(color, 1).fillRect(x - r + 6, y - r + 6, r * 2 - 12, r * 2 - 12);
          g.strokeRect(x - r, y - r, r * 2, r * 2);
        } else {
          g.fillCircle(x, y, r);
          if (has) g.fillStyle(color, 1).fillCircle(x, y, r - 6);
          g.strokeCircle(x, y, r);
        }
        if (n === chosen) g.lineStyle(4, 0xffffff, 1).strokeCircle(x, y, r + 8);
        if (!has && n.kind !== 'start')
          web.add(
            this.add
              .text(
                x,
                y,
                seen ? `${n.cost}` : '?',
                textStyle(seen ? 20 : 22, seen ? '#ffffff' : '#6a6474'),
              )
              .setOrigin(0.5),
          );
      }
      // The arms' names at their tips
      SKILL_ARMS.forEach((a, i) => {
        const th = ((-90 + i * 60) * Math.PI) / 180;
        web.add(
          this.add
            .text(
              Math.cos(th) * 7.9 * WEB_STEP,
              Math.sin(th) * 7.9 * WEB_STEP,
              t(a.name),
              textStyle(22, hex(a.color)),
            )
            .setOrigin(0.5),
        );
      });
      // The chosen node: what it gives, and the way to it
      if (!chosen) {
        info.add(
          this.add
            .text(
              W / 2,
              H / 2 + 262,
              t('動かして見わたす。タップで中身を見る'),
              textStyle(22, COLORS.textDim),
            )
            .setOrigin(0.5),
        );
        return;
      }
      const seen = skillSeen(tr.owned, chosen.id);
      const block = skillBlock(tr.owned, free, chosen.id);
      const title = !seen ? t('？？？') : chosen.name ? t(chosen.name) : skillText(chosen);
      info.add(
        fitText(
          this.add.text(W / 2, H / 2 + 228, title, textStyle(26, COLORS.gold)).setOrigin(0.5),
          W - 110,
        ),
      );
      if (seen && chosen.name)
        info.add(
          fitText(
            this.add.text(W / 2, H / 2 + 266, skillText(chosen), textStyle(22)).setOrigin(0.5),
            W - 110,
          ),
        );
      const label =
        block === 'owned'
          ? t('覚えている')
          : block === 'far'
            ? t('つながっていない')
            : t('覚える（{n}ポイント）', { n: chosen.cost });
      const node = chosen;
      info.add(
        new Button(
          this,
          W / 2,
          H / 2 + 336,
          label,
          () => {
            const next = buySkill(tr.owned, free, node.id);
            if (!next) return;
            tr.owned = next.filter((id) => id !== 'start');
            saveSkillTree();
            sfx('openLegend');
            hapticMedium();
            draw();
          },
          { width: 380, height: 72, skin: block ? 'gray' : 'gold', fontSize: 26 },
        ),
      );
    };

    root.add(this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.8).setInteractive());
    root.add(panel(this, W / 2, H / 2, W - 30, 1060, 'panel'));
    root.add(panel(this, W / 2, midY, W - 60, viewH, 'inset'));
    // The web shows only inside its window
    const maskShape = this.make.graphics({}, false);
    maskShape.fillStyle(0xffffff).fillRect(34, viewTop + 4, W - 68, viewH - 8);
    web.setMask(maskShape.createGeometryMask());
    root.add(web);
    root.add(ribbon(this, W / 2, H / 2 - 500, t('スキル')));
    root.add(pointsText);
    root.add(info);

    // Drag to look around; a tap (hardly moved) picks the node under it
    const zone = this.add.zone(W / 2, midY, W - 60, viewH).setInteractive();
    root.add(zone);
    const limit = 7.2 * WEB_STEP;
    let from: { x: number; y: number; wx: number; wy: number } | null = null;
    let moved = 0;
    zone.on('pointerdown', (p: Phaser.Input.Pointer) => {
      from = { x: p.worldX, y: p.worldY, wx: web.x, wy: web.y };
      moved = 0;
    });
    zone.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (!from || !p.isDown) return;
      moved = Math.max(moved, Math.hypot(p.worldX - from.x, p.worldY - from.y));
      web.x = Phaser.Math.Clamp(from.wx + p.worldX - from.x, W / 2 - limit, W / 2 + limit);
      web.y = Phaser.Math.Clamp(from.wy + p.worldY - from.y, midY - limit, midY + limit);
    });
    const up = (p: Phaser.Input.Pointer) => {
      if (!from) return;
      from = null;
      if (moved > 12) return;
      const lx = p.worldX - web.x;
      const ly = p.worldY - web.y;
      let best: SkillNode | null = null;
      let bestD = 44;
      for (const n of SKILL_NODES) {
        if (n.kind === 'start') continue;
        const d = Math.hypot(n.x * WEB_STEP - lx, n.y * WEB_STEP - ly);
        if (d < bestD) {
          best = n;
          bestD = d;
        }
      }
      if (best) {
        chosen = best;
        hapticLight();
        draw();
      }
    };
    zone.on('pointerup', up);
    zone.on('pointerout', () => (from = null));

    root.add(
      fitText(
        this.add
          .text(
            W / 2,
            H / 2 + 392,
            t('ボスを倒すたびに1ポイント。次の出撃から効く'),
            textStyle(20, COLORS.textDim),
          )
          .setOrigin(0.5),
        W - 110,
      ),
    );
    root.add(
      new Button(
        this,
        200,
        H / 2 + 456,
        t('振り直す'),
        () => {
          skillTree().owned = [];
          saveSkillTree();
          draw();
        },
        { width: 220, height: 64, skin: 'gray', fontSize: 24 },
      ),
    );
    root.add(
      new Button(
        this,
        W - 200,
        H / 2 + 456,
        t('閉じる'),
        () => {
          maskShape.destroy();
          root.destroy();
          onClose?.();
        },
        { width: 220, height: 64, skin: 'gray', fontSize: 24 },
      ),
    );
    draw();
  }

  /** The relics on offer (pick one or pass), or the ones held (to read) */
  private showRelics(offer: boolean): void {
    if (this.picking) return;
    const list = offer ? (this.s.offer ?? []) : this.s.relics;
    if (!list.length) return;
    this.picking = true;
    this.cancelPath();
    const root = this.add.container(0, 0).setDepth(2000);
    const close = () => {
      root.destroy();
      this.picking = false;
      this.refreshRelics();
    };
    root.add(this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.75).setInteractive());
    root.add(panel(this, W / 2, H / 2, W - 60, 640, 'panel'));
    root.add(ribbon(this, W / 2, H / 2 - 270, offer ? t('レリックを選ぶ') : t('レリック')));
    list.forEach((id, i) => {
      const def = getRelic(id)!;
      const y = H / 2 - 170 + i * 124;
      const card = panel(this, W / 2, y, W - 110, 110, 'inset');
      root.add(card);
      root.add(this.relicBadge(100, y, id, 34));
      root.add(this.add.text(150, y - 34, t(def.name), textStyle(26, COLORS.gold)));
      root.add(fitText(this.add.text(150, y + 4, relicLine(id, this.s), textStyle(20)), W - 220));
      if (offer) {
        const zone = this.add.zone(W / 2, y, W - 110, 110).setInteractive();
        zone.on('pointerup', () => {
          takeRelic(this.s, id);
          sfx('openLegend');
          hapticMedium();
          close();
        });
        root.add(zone);
      }
    });
    root.add(
      new Button(
        this,
        W / 2,
        H / 2 + 250,
        offer ? t('見送る') : t('閉じる'),
        () => {
          if (offer) takeRelic(this.s, null);
          close();
        },
        { width: 240, height: 72, skin: 'gray' },
      ),
    );
  }

  private relicBadge(x: number, y: number, id: RelicId, r: number): Phaser.GameObjects.Container {
    const c = this.add.container(x, y);
    const g = this.add.graphics();
    g.fillStyle(0x3a2c14, 1).fillCircle(0, 0, r);
    g.lineStyle(3, 0xffd84a, 1).strokeCircle(0, 0, r);
    c.add(g);
    c.add(
      this.add
        .text(0, 0, t(getRelic(id)!.mark), textStyle(Math.round(r), '#fff2c0'))
        .setOrigin(0.5),
    );
    return c;
  }

  /** The relics held, at the right of the history row; tap to read them */
  private refreshRelics(): void {
    this.relicRow.removeAll(true);
    const n = this.s.relics.length;
    if (!n) return;
    this.s.relics.forEach((id, i) => {
      const b = this.relicBadge(W - 70 - (n - 1 - i) * 58, 0, id, 24);
      b.setName(id);
      this.relicRow.add(b);
    });
    const zone = this.add.zone(W - 70 - ((n - 1) * 58) / 2, 0, n * 58 + 20, 60).setInteractive();
    zone.on('pointerup', () => this.showRelics(false));
    this.relicRow.add(zone);
  }

  /** Region mode: the consumables of the loadout, one use each per run. Tap to use */
  private refreshItems(): void {
    this.itemRow.removeAll(true);
    if (!this.s.run || this.s.run.noItems) return;
    const save = getSave();
    const items = save.loadout.consumables
      .map((u) => save.inventory.find((i) => i.uid === u))
      .filter((i): i is ItemInstance => !!i);
    items.forEach((it, i) => {
      const x = W / 2 + (i - (items.length - 1) / 2) * 76;
      const ic = new ItemIcon(this, x, 0, it, 60);
      const effect = getItemDef(it.defId).effect;
      const usable = !!effect;
      const uses = 1 + (this.s.skills?.itemTwice ? 1 : 0);
      if ((usedItems.get(it.uid) ?? 0) >= uses || !usable) ic.setAlpha(0.3);
      else {
        ic.setSize(72, 60).setInteractive();
        ic.on('pointerup', () => {
          if (this.busy || this.picking || this.ended || !effect) return;
          if (!traceConsume(this.s, effect)) return;
          usedItems.set(it.uid, (usedItems.get(it.uid) ?? 0) + 1);
          sfx('defense');
          hapticMedium();
          this.refreshBars();
          this.refreshItems();
          if (this.s.offer) this.showRelics(true);
        });
      }
      this.itemRow.add(ic);
    });
  }

  /** A held relic's badge jumps when it pays */
  private flashRelic(id: RelicId): void {
    const b = this.relicRow.getByName(id);
    if (b)
      this.tweens.add({ targets: b, scale: 1.5, duration: 110, yoyo: true, ease: 'Quad.easeOut' });
  }

  // ----- drawing -----

  private makeSprite(id: number, slot: number, x: number, y: number): Sprite {
    const root = this.add.container(x, y);
    const it = slot < 0 ? null : this.s.set[slot];
    if (it) root.add(new ItemIcon(this, 0, 0, it, CELL - 6));
    else {
      const g = this.add.graphics();
      const r = CELL / 2 - 6;
      g.fillStyle(0x2a2632, 1).fillRoundedRect(-r, -r, r * 2, r * 2, 10);
      g.lineStyle(8, 0x6a6474, 1);
      g.lineBetween(-r / 2, -r / 2, r / 2, r / 2).lineBetween(-r / 2, r / 2, r / 2, -r / 2);
      root.add(g);
    }
    const marks = this.add.graphics();
    root.add(marks);
    this.layer.add(root);
    const sp: Sprite = { root, marks, boosts: [] };
    this.sprites.set(id, sp);
    return sp;
  }

  /** A ring in the first boost's color and one dot for each boost */
  private drawMarks(sp: Sprite): void {
    const g = sp.marks;
    g.clear();
    if (!sp.boosts.length) return;
    const r = CELL / 2 - 5;
    g.lineStyle(6, boostColor(sp.boosts[0]!), 1).strokeRoundedRect(-r, -r, r * 2, r * 2, 10);
    sp.boosts.forEach((b, i) => {
      const x = -r + 16 + i * 24;
      g.fillStyle(0x0c0a12, 1).fillCircle(x, r - 14, 12);
      g.fillStyle(boostColor(b), 1).fillCircle(x, r - 14, 9);
    });
  }

  private rebuild(): void {
    for (const sp of this.sprites.values()) sp.root.destroy();
    this.sprites.clear();
    this.s.cells.forEach((p, cell) => {
      const sp = this.makeSprite(p.id, p.slot, cx(cell), cy(cell));
      sp.boosts = p.boosts.slice();
      this.drawMarks(sp);
    });
    this.setRow.removeAll(true);
    this.setRow.add(
      this.add.text(48, -62, t('セット'), textStyle(20, COLORS.textDim)).setOrigin(0, 0.5),
    );
    this.s.set.forEach((it, i) => {
      const x = W / 2 + (i - (TRACE.slots - 1) / 2) * 104;
      if (it) this.setRow.add(new ItemIcon(this, x, 0, it, 92));
      else {
        const g = this.add.graphics();
        g.fillStyle(0x2a2632, 1).fillRoundedRect(x - 42, -42, 84, 84, 10);
        g.lineStyle(7, 0x6a6474, 1);
        g.lineBetween(x - 20, -20, x + 20, 20).lineBetween(x - 20, 20, x + 20, -20);
        this.setRow.add(g);
      }
    });
    this.refreshBars();
    this.refreshHistory();
    this.refreshRelics();
    this.refreshItems();
    this.note.setText(t('同じ武器をなぞって、指を離すと発火'));
  }

  private refreshTime(): void {
    const r = this.s.run;
    this.timeText.setText(r ? t('{s}秒', { s: r.timeLeft.toFixed(1) }) : '');
  }

  /** Region mode: the front enemy and how many stand with it */
  private refreshFoes(v?: FoeView): void {
    const r = this.s.run!;
    const f = v ? v.front : (r.foes[0] ?? null);
    const count = v ? v.count : r.foes.length;
    const loop = v ? v.loop : r.loop;
    const elite = f?.elite ? `${t(ELITES[f.elite].name)} ` : '';
    const name = !f ? '' : f.treasure ? t('黄金ゴブリン') : elite + t(getEnemyDef(f.defId).name);
    const st = f
      ? (Array.isArray(f.statuses) ? f.statuses : [...f.statuses.keys()])
          .map((x) => `[${t(STATUS_NAMES[x] ?? x)}]`)
          .join('')
      : '';
    this.enemyText.setScale(1);
    this.enemyText.setText(
      `${t('{n}周目', { n: loop })} ${name}${st}${count > 1 ? `  ${t('あと{n}体', { n: count - 1 })}` : ''}`,
    );
    if (!v)
      this.foeSig = `${r.made}:${r.foes.length}:${f ? Math.ceil(f.hp) : 0}:${[...(r.foes[0]?.statuses.keys() ?? [])].join()}`;
    fitText(this.enemyText, W - 300);
    this.enemyHpText.setText(f ? `${Math.max(0, Math.ceil(f.hp))} / ${Math.ceil(f.maxHp)}` : '');
    this.enemyBar.setRatio(f ? f.hp / f.maxHp : 0);
  }

  private refreshBars(level = this.s.level, hp = this.s.enemyHp, max = this.s.enemyMax): void {
    if (this.s.run) this.refreshFoes();
    else {
      this.enemyText.setText(t('敵 {n}体目', { n: level }));
      this.enemyHpText.setText(`${Math.max(0, Math.ceil(hp))} / ${max}`);
      this.enemyBar.setRatio(hp / max);
    }
    this.refreshTime();
    this.heroText.setText(`HP ${Math.ceil(this.s.heroHp)} / ${this.s.heroMax}`);
    this.heroBar.setRatio(this.s.heroHp / this.s.heroMax);
    this.shieldText.setText(this.s.shield > 0 ? t('盾 {n}', { n: Math.ceil(this.s.shield) }) : '');
  }

  /** The weapons of the last traces: what the next technique is read from */
  private refreshHistory(list: readonly string[] = this.s.history): void {
    this.historyRow.removeAll(true);
    this.historyRow.add(
      this.add.text(48, 0, t('なぞった順'), textStyle(20, COLORS.textDim)).setOrigin(0, 0.5),
    );
    list.forEach((defId, i) => {
      const it = this.s.set.find((x) => x?.defId === defId);
      if (it) this.historyRow.add(new ItemIcon(this, 210 + i * 60, 0, it, 52));
    });
  }

  private float(x: number, y: number, text: string, color: string, size = 28): void {
    const tx = this.add.text(x, y, text, textStyle(size, color)).setOrigin(0.5);
    this.fx.add(tx);
    this.tweens.add({
      targets: tx,
      y: y - 46,
      alpha: 0,
      duration: 620,
      ease: 'Cubic.easeOut',
      onComplete: () => tx.destroy(),
    });
  }

  private banner(text: string, color: string, size: number): void {
    const tx = this.add
      .text(W / 2, TOP - 30, text, textStyle(size, color))
      .setOrigin(0.5)
      .setScale(0.6);
    fitText(tx, W - 60);
    this.fx.add(tx);
    this.tweens.add({ targets: tx, scale: 1, duration: 140, ease: 'Back.easeOut' });
    this.tweens.add({
      targets: tx,
      alpha: 0,
      delay: 700,
      duration: 260,
      onComplete: () => tx.destroy(),
    });
  }

  // ----- tracing -----

  private cellAt(p: Phaser.Input.Pointer, near: boolean): number {
    const x = Math.floor((p.worldX - LEFT) / CELL);
    const y = Math.floor((p.worldY - TOP) / CELL);
    if (x < 0 || y < 0 || x >= TRACE.board.w || y >= TRACE.board.h) return -1;
    const cell = y * TRACE.board.w + x;
    // While dragging, a cell counts only near its middle, so a diagonal move does not clip a corner
    if (near && Math.hypot(p.worldX - cx(cell), p.worldY - cy(cell)) > CELL * 0.4) return -1;
    return cell;
  }

  private onDown(p: Phaser.Input.Pointer): void {
    // A tap that moves a guide on must not also fire the piece under it
    if (this.busy || this.picking || this.ended || this.guiding || this.asking) return;
    const cell = this.cellAt(p, false);
    if (cell < 0 || !canExtend(this.s, [], cell)) return;
    this.dragging = true;
    this.path = [cell];
    sfxChainStep(0);
    this.drawPath();
  }

  private onMove(p: Phaser.Input.Pointer): void {
    if (!this.dragging || this.busy) return;
    const cell = this.cellAt(p, true);
    if (cell < 0) return;
    const n = this.path.length;
    if (n >= 2 && this.path[n - 2] === cell) {
      this.path.pop();
      this.drawPath();
    } else if (canExtend(this.s, this.path, cell)) {
      this.path.push(cell);
      sfxChainStep(this.path.length - 1);
      hapticLight();
      this.drawPath();
    }
  }

  private onUp(): void {
    if (!this.dragging) return;
    this.dragging = false;
    const path = this.path;
    this.cancelPath();
    if (this.busy || this.picking || this.ended || !path.length) return;
    const level = this.s.level;
    const waves = traceFire(this.s, path);
    if (waves) void this.play(waves, level);
  }

  private cancelPath(): void {
    this.dragging = false;
    this.path = [];
    this.drawPath();
  }

  private drawPath(): void {
    this.line.clear();
    for (const [, sp] of this.sprites) sp.root.setScale(1);
    if (!this.path.length) return;
    this.line.lineStyle(14, 0xffe46a, 0.85);
    this.line.beginPath();
    this.path.forEach((c, i) =>
      i ? this.line.lineTo(cx(c), cy(c)) : this.line.moveTo(cx(c), cy(c)),
    );
    this.line.strokePath();
    for (const c of this.path) {
      this.line.fillStyle(0xffe46a, 0.95).fillCircle(cx(c), cy(c), 12);
      this.sprites.get(this.s.cells[c]!.id)?.root.setScale(1.08);
    }
    this.note.setText(t('{n}つ', { n: this.path.length }));
  }

  // ----- playing a firing -----

  private wait(ms: number): Promise<void> {
    return new Promise((res) => this.time.delayedCall(ms / gameSpeed(), res));
  }

  private pop(id: number): void {
    const sp = this.sprites.get(id);
    if (!sp) return;
    this.sprites.delete(id);
    this.tweens.add({
      targets: sp.root,
      scale: 1.35,
      alpha: 0,
      duration: 150 / gameSpeed(),
      onComplete: () => sp.root.destroy(),
    });
  }

  private async play(waves: TraceWave[], levelBefore: number): Promise<void> {
    this.busy = true;
    let level = levelBefore;
    for (const [n, w] of waves.entries()) {
      if (!this.sys.isActive()) return;
      const tech = w.tech ? getTechnique(w.tech) : undefined;
      if (tech) {
        this.banner(t(tech.name), hex(ELEMENT_COLOR[tech.element] ?? POWER_COLOR), 46);
        const seen = getSave().trace.techs;
        if (!this.demo && this.mode !== 'challenge' && !seen.includes(tech.id)) {
          seen.push(tech.id);
          persist();
        }
        sfx('openLegend');
      } else if (w.kind === 'cascade') {
        this.banner(t('れんさ ×{n}', { n }), '#8ef0ff', 36);
      }
      this.refreshHistory(n === waves.length - 1 ? this.s.history : []);
      // The pieces fire one by one
      for (const [i, h] of w.hits.entries()) {
        sfxChainStep(i);
        this.pop(h.id);
        if (h.damage) this.float(cx(h.cell), cy(h.cell), `${h.damage}`, '#ffe9a0');
        if (h.guard) this.float(cx(h.cell), cy(h.cell) + 24, `+${h.guard}`, '#9fd0ff');
        await this.wait(70);
      }
      for (const id of w.relics) this.flashRelic(id);
      if (w.heal) {
        this.float(W / 2, 900, `+${w.heal}`, '#8cf08c', 30);
        this.heroText.setText(`HP ${Math.ceil(this.s.heroHp)} / ${this.s.heroMax}`);
        this.heroBar.setRatio(this.s.heroHp / this.s.heroMax);
      }
      if (w.damage) {
        this.float(W / 2, 200, `${w.damage}`, tech ? '#ff9a4a' : '#ffffff', tech ? 52 : 40);
        sfx(tech ? 'explode' : 'hit');
        hapticMedium();
      }
      // The arrows' boosts fly to the pieces that stay
      for (const b of w.boosts) {
        const dot = this.add.circle(cx(b.from), cy(b.from), 11, boostColor(b.boost));
        this.fx.add(dot);
        this.tweens.add({
          targets: dot,
          x: cx(b.to),
          y: cy(b.to),
          duration: 160 / gameSpeed(),
          onComplete: () => dot.destroy(),
        });
        const sp = this.sprites.get(b.id);
        if (sp) {
          sp.boosts.push(b.boost);
          this.drawMarks(sp);
        }
      }
      for (const b of w.blocks) this.pop(b.id);
      // The enemy as it was hit (a beaten one shows empty before the next comes)
      if (w.foes) {
        if (w.foes.bossKilled) this.banner(t('ボス撃破！'), '#ffd84a', 46);
        else if (w.kills) this.float(W / 2, 150, `${t('撃破！')} ×${w.kills}`, '#ffd84a', 40);
        if (w.kills) sfx('enemyDown');
        if (w.foes.blocked) this.float(W / 2, 150, t('効かない！'), '#b0b0c0', 36);
        if (w.foes.combos.length && !w.foes.bossKilled)
          this.banner(w.foes.combos.map((c) => t(c)).join(' '), '#ff9a4a', 42);
        this.refreshFoes(w.foes);
      } else if (w.kills) {
        this.refreshBars(level, 0, this.enemyMaxShown(level, w));
        this.float(W / 2, 150, t('撃破！'), '#ffd84a', 40);
        sfx('enemyDown');
      } else this.refreshBars(w.level, w.enemyHp, w.enemyMax);
      await this.wait(w.boosts.length ? 200 : 110);
      // Fall and refill
      const above = new Map<number, number>();
      for (const a of w.after) {
        let sp = this.sprites.get(a.id);
        if (!sp) {
          const col = a.cell % TRACE.board.w;
          const k = (above.get(col) ?? 0) + 1;
          above.set(col, k);
          sp = this.makeSprite(a.id, a.slot, cx(a.cell), TOP - k * CELL + CELL / 2);
          sp.root.setAlpha(0);
        }
        if (sp.root.x !== cx(a.cell) || sp.root.y !== cy(a.cell) || sp.root.alpha < 1)
          this.tweens.add({
            targets: sp.root,
            x: cx(a.cell),
            y: cy(a.cell),
            alpha: 1,
            duration: 170 / gameSpeed(),
            ease: 'Quad.easeIn',
          });
      }
      await this.wait(200);
      level = w.level;
      if (w.foes) this.refreshFoes(w.foes);
      else this.refreshBars(w.level, w.enemyHp, w.enemyMax);
    }
    if (!this.sys.isActive()) return;
    this.busy = false;
    this.bank();
    this.rebuild();
    if (this.s.over) this.finish();
    else if (this.s.offer) this.showRelics(true);
  }

  /** The full HP of the enemy a wave beat (the wave itself carries the next enemy's) */
  private enemyMaxShown(level: number, w: TraceWave): number {
    return Math.round(w.enemyMax / TRACE.enemyHpGrowth ** (w.level - level));
  }

  /** The run is over: hand what it earned to the result screen */
  private finish(): void {
    if (this.ended || this.asking) return;
    // 力尽きたら、1回の出撃に1回だけ「広告を見て再開」を選べる（体験とランキングのある出撃はなし）
    if (this.mode === 'normal' && !this.demo && this.s.run?.reason === 'dead' && !this.s.revived) {
      this.askRevive();
      return;
    }
    this.end();
  }

  /** The hero fell: stop, and ask whether to go on */
  private askRevive(): void {
    this.asking = true;
    this.cancelPath();
    const sec = MONETIZE.reviveSeconds;
    const giveUp = () => {
      this.asking = false;
      this.end();
    };
    choiceDialog(
      this,
      t('力尽きた…'),
      [
        {
          label: isPremium()
            ? t('再開する（HP全回復・+{sec}秒）', { sec })
            : t('▶ 広告を見て再開（HP全回復・+{sec}秒）', { sec }),
          skin: 'gold',
          onPick: () => {
            void earnReward(this).then((ok) => {
              this.asking = false;
              if (ok && traceRevive(this.s, sec)) {
                this.banner(t('復活！'), '#8be06a', 46);
                this.clockDebt = 0;
                this.rebuild();
              } else this.end();
            });
          },
        },
        { label: t('あきらめる'), skin: 'gray', onPick: giveUp },
      ],
      t('1回のランで1回だけ再開できます'),
      undefined,
      true,
    );
  }

  private end(): void {
    if (this.ended) return;
    this.ended = true;
    this.cancelPath();
    const r = this.s.run;
    if (!r) {
      this.scene.start('StageSelect');
      return;
    }
    this.bank();
    sfx('runEnd');
    const st = this.s.stats;
    const result: RunResult = {
      reason: r.reason ?? 'retreat',
      usedConsumables: [...usedItems.keys()],
      reachedLoop: r.loop,
      drops: r.drops,
      stats: {
        fires: st.traces,
        maxStep: r.maxTrace,
        maxDamage: this.s.best,
        totalDamage: r.totalDamage,
        bossesDefeated: r.bosses,
        timeGained: r.timeGained,
        gold: r.gold,
        sweeps: r.sweeps,
      },
    };
    const season = this.mode === 'challenge' ? this.challenge!.period : endlessSeason(Date.now());
    session.lastResult = {
      regionId: this.regionId,
      result,
      seed: this.seed,
      ...(this.demo ? { demo: true } : {}),
      set: this.cfg?.set ?? [],
      ...(this.challenge ? { challenge: this.challenge } : {}),
      ...(this.mode !== 'normal' && this.cfg
        ? {
            submission: buildSubmission(
              this.mode,
              season,
              this.cfg,
              this.basis,
              this.owned,
              this.s,
            ),
          }
        : {}),
    };
    this.time.delayedCall(500, () => this.scene.start('Result'));
  }
}
