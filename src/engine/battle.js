import { CONSTANTS } from '../data/constants.js';
import { GENERALS, GENERAL_MAP, GROUP_MAP } from '../data/generals.js';
import { MAPS, MAP_DATA, BOSSES, MID_BOSSES } from '../data/maps.js';
import { STORY_CHAPTER_MAP } from '../data/storyChapters.js';
import { STORY_BOSSES } from '../data/storyBosses.js';
import { IRON_WEAPONS, FINE_WEAPONS, FINE_AFFIXES, FAMED_MAP } from '../data/weapons.js';
import { KITS } from '../data/kits.js';
import { SeededRNG } from './rng.js';
import {
  canPlaceTile,
  canMergeTiles,
  mergeTiles,
  resolveFormations,
  syncFormedTileLevels,
  canFeedTileToGeneral,
  computeFedLevel,
  evaluateBonds,
  findBondHintChars,
  evaluateHeritage,
  areGeneralsAdjacent,
} from './formation.js';
import {
  getGeneralEquippedWeapon,
  getWeaponStats,
  addWeaponToInventory,
  unlockAchievement,
  recordCodexGeneral,
  recordCodexBond,
  recordStoryClear,
  writeSave,
  writeBattleSave,
  clearBattleSave,
} from './save.js';

const TROOP_KEYS = ['blade', 'spear', 'bow', 'cannon'];

function dist(x1, y1, x2, y2) {
  return Math.hypot(x1 - x2, y1 - y2);
}

// Compute distance from point (px, py) to segment (ax, ay)-(bx, by)
function pointToSegmentDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return dist(px, py, ax, ay);
  let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return dist(px, py, ax + t * dx, ay + t * dy);
}

function buildRouteData(waypoints) {
  const segs = [];
  let totalLen = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const [x1, y1] = waypoints[i];
    const [x2, y2] = waypoints[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    segs.push({ x1: x1 + 0.5, y1: y1 + 0.5, x2: x2 + 0.5, y2: y2 + 0.5, len, startDist: totalLen });
    totalLen += len;
  }
  return { waypoints, segs, totalLen };
}

function sampleRoute(routeData, progressDist) {
  const clamped = Math.max(0, Math.min(routeData.totalLen, progressDist));
  for (let i = 0; i < routeData.segs.length; i++) {
    const s = routeData.segs[i];
    if (clamped <= s.startDist + s.len || i === routeData.segs.length - 1) {
      const local = s.len > 0 ? (clamped - s.startDist) / s.len : 0;
      return {
        x: s.x1 + (s.x2 - s.x1) * local,
        y: s.y1 + (s.y2 - s.y1) * local,
        angle: Math.atan2(s.y2 - s.y1, s.x2 - s.x1),
      };
    }
  }
  const last = routeData.segs[routeData.segs.length - 1];
  return { x: last.x2, y: last.y2, angle: 0 };
}

export class BattleEngine {
  constructor({ mapId, mode = 'campaign', difficulty = 'normal', trainingWave = 1, chapterId = null, metaSave, seed = Date.now(), onEvent = null }) {
    this.metaSave = metaSave;
    this.chapterId = chapterId;
    this.chapter = (mode === 'story' && chapterId) ? STORY_CHAPTER_MAP[chapterId] : null;
    this.mapId = this.chapter ? this.chapter.mapId : mapId;
    this.map = MAP_DATA[this.mapId];
    this.mode = mode; // 'campaign' | 'endless' | 'training' | 'story'
    this.difficulty = difficulty;
    this.trainingWave = trainingWave;
    this.rng = new SeededRNG(seed);
    this.onEvent = onEvent || (() => {});

    this.routeDatas = this.map.routes.map(buildRouteData);

    this.formationGroups = (this.mode === 'story' && this.chapter)
      ? [...(this.chapter.charPool || []), ...(this.chapter.guests || [])]
      : ((metaSave.formation && metaSave.formation.length)
        ? [...metaSave.formation]
        : ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin']);

    this.maxHp = CONSTANTS.BASE_MAX_HP;
    this.hp = CONSTANTS.BASE_MAX_HP;
    this.tookDamage = false;

    if (mode === 'endless') {
      this.food = CONSTANTS.ENDLESS_INITIAL_FOOD;
    } else if (mode === 'training') {
      this.food = 999;
    } else if (mode === 'story' && this.chapter) {
      this.food = CONSTANTS.INITIAL_FOOD_BASE + 18 * (this.chapter.chapterNum - 1);
    } else {
      this.food = CONSTANTS.INITIAL_FOOD_BASE + CONSTANTS.INITIAL_FOOD_PER_MAP * this.map.index;
    }

    this.wave = mode === 'training' ? trainingWave : 1;
    this.maxWaves = mode === 'endless' ? 9999 : (this.chapter ? this.chapter.maxWaves : CONSTANTS.MAX_WAVES);
    this.phase = 'prep'; // 'prep' | 'wave' | 'kit' | 'ended'
    this.prepTimer = mode === 'training' ? 9999 : CONSTANTS.PREP_FIRST_WAVE;
    this.battleTime = 0;
    this.waveTime = 0;

    this.recruitCount = 0;
    this.nextTileUid = 1;
    this.nextEnemyUid = 1;

    // 7x10 board & 7 bench slots
    this.board = Array.from({ length: CONSTANTS.BOARD_ROWS }, () => Array(CONSTANTS.BOARD_COLS).fill(null));
    this.bench = Array(CONSTANTS.BENCH_SIZE).fill(null);

    // Starter tiles: 刀, 槍, 弓
    this.bench[0] = this._makeTile('刀', 'troop', 'blade', 1, true);
    this.bench[1] = this._makeTile('槍', 'troop', 'spear', 1, true);
    this.bench[2] = this._makeTile('弓', 'troop', 'bow', 1, true);

    // Land reclamation: 8 connected road-adjacent cells initially (all unlocked in training)
    this.reclaimedCells = this._initReclaimedCells();
    this.hoes = 0;

    this.overlapOverrides = {};
    this.formedGenerals = []; // [{ key, generalId, cells, orientation, isMain, length, level, ultCd, ultMaxCd, atkTimer, heritage, ... }]
    this.activeBonds = []; // [{ bond, members }]
    this.bondHintChars = new Set();
    this.generalExp = {}; // generalId -> { exp, level }
    this.unitStates = {}; // formedKey -> { ultCd, atkTimer, atkAnimTimer, atkAnimDur, atkAngle, ... }
    this.troopAtkTimers = {}; // `${c},${r}` -> timer
    this.troopAnimStates = {}; // `${c},${r}` -> { timer, dur, angle }

    // Kits & persistent battle buffs
    this.kits = {
      discountStacks: 0,
      drumStacks: 0,
      whetstoneStacks: 0,
      galeStacks: 0,
      seekCharges: 0,
      nextWaveFire: false,
      nextBossAmbush: false,
    };
    this.pendingKitChoices = null; // [kitId, kitId, kitId]
    this.kitRerollsUsed = 0;
    this.pickingCharModal = false;

    // Bonds one-time triggers
    this.bondHpGranted = {}; // bondId -> true
    this.sacrificeUsed = false;
    this.shingenBingfaTimer = 0;

    // Map gimmicks
    this.gimmick = {
      fogTimer: 0,
      fogCells: [], // [{ c, r, remaining }]
      wuchaoHp: this.map.gimmick === 'wuchao' ? this.map.wuchaoHp : 0,
      wuchaoBurnt: false,
      windCycle: 0,
      rainCycle: 0,
      mistTimer: 0,
      fences: [], // [{ c, r, hp, maxHp }]
      fencesRemaining: this.map.gimmick === 'fence' ? this.map.maxFences : 0,
      kobayakawaSpawned: false,
    };

    // Wave spawning & active combat entities
    this.spawnQueue = [];
    this.enemies = [];
    this.projectiles = [];
    this.fireZones = []; // { routeIdx, centerDist, halfLen, remaining, dps }
    this.walls = []; // Hideyoshi walls: { routeIdx, dist, remaining, dps }
    this.pendingActions = []; // Delayed effects (danqi, yoshihiro pull, nobunaga 3-volley, kenshin spin, etc.)
    this.pendingLightning = []; // Boss lightning warnings
    this.pendingCharge = null; // Katsuyori charge
    this.pendingGlobalShield = null; // Mitsunari shield warn

    // Buff timers
    this.liubeiUltTimer = 0;
    this.liubeiUltAtkBonus = 0;
    this.ieyasuShieldCharges = 0;
    this.ieyasuUsedThisWave = false;
    this.shingenMountainUsed = false;

    // Story mode state
    this.storyState = this._initStoryState();
    if (this.chapter?.mechanics?.fences) {
      this.gimmick.fencesRemaining = this.chapter.mechanics.fences;
    }

    // Pre-rolled next recruit char (for Zhuge Liang preview)
    this.nextPreviewChar = null;
    this.nextPreviewChar = this._rollNextChar();

    // Settlement & loot tracking
    this.droppedWeapons = [];
    this.result = null; // 'win' | 'lose' | null
    this.battleAchievements = [];
    this.bossIntroTimer = 0; // pauses logic briefly for UI boss banner if desired
    this.freezeTimer = 0; // Huang Zhong 0.5s freeze
    this.caocaoHuarongUsed = false;

    // Auto-check initial board state
    if (this.chapter?.mechanics?.startGeneral) {
      this._placeStartStoryGeneral(this.chapter.mechanics.startGeneral);
    }
    this.refreshFormations(false);
  }

  _initStoryState() {
    if (this.mode !== 'story' || !this.chapter) return null;
    const ch = this.chapter;
    const endPos = this.routeDatas[0] ? sampleRoute(this.routeDatas[0], this.routeDatas[0].totalLen) : { x: 3, y: 5 };
    const gateMaxHp = ch.mechanics?.siegeGate ? Math.round(1200 * (1 + 0.1 * (ch.chapterNum - 1))) : 0;
    return {
      activePool: [...(ch.charPool || []), ...(ch.guests || [])],
      removedGenerals: [],
      giftedGenerals: [],
      noNameStreak: 0,
      tempTile: null,
      siegeGate: {
        active: !!ch.mechanics?.siegeGate,
        hp: gateMaxHp,
        maxHp: gateMaxHp,
        x: endPos.x,
        y: endPos.y,
        vulnerable: false,
        destroyed: false,
        gourdFlank: false,
      },
      convoy: {
        active: !!ch.mechanics?.escortConvoy,
        routeIdx: 0,
        dist: this.routeDatas[0] ? Math.min(10, this.routeDatas[0].totalLen * 0.35) : 0,
        hp: CONSTANTS.BASE_MAX_HP,
        maxHp: CONSTANTS.BASE_MAX_HP,
        x: this.routeDatas[0] ? sampleRoute(this.routeDatas[0], Math.min(10, this.routeDatas[0].totalLen * 0.35)).x : 0.5,
        y: this.routeDatas[0] ? sampleRoute(this.routeDatas[0], Math.min(10, this.routeDatas[0].totalLen * 0.35)).y : 0.5,
        invulnTimer: 0,
        arrived: false,
      },
      sevenStarLamp: {
        active: !!ch.mechanics?.sevenStarLamp,
        litCount: 0,
        weiyanPrompted: false,
        weiyanBlocked: false,
      },
      escapePath: {
        active: !!ch.mechanics?.honnojiEscape,
        segments: 0,
      },
      specialAction: null,
      nightDarkness: false,
      highlandCells: (ch.mechanics?.highlandCells || []).map(([c, r]) => `${c},${r}`),
      hillCells: [],
      hillWaterCut: false,
      ironcladCells: [],
      lureCharge: 0,
      eastWindActive: false,
      rainExtinguish: false,
      globalAtkMod: 0,
      globalAtkTimer: 0,
      globalAtkSpdMod: 0,
      globalAtkSpdTimer: 0,
      generalAtkBonus: {},
      generalAtkSpdBonus: {},
      generalUltHalf: {},
      foodProdMult: 1,
      enemyHpMult: 1,
      enemySpeedMult: 1,
      enemyCountMult: 1,
      foodHalveWaves: 0,
      doubleTopSpawn: false,
      cannonVolley: !!ch.mechanics?.cannonVolley,
      cannonBowDuel: false,
      narrowPassSpearBonus: 0,
      stopEnemyHeal: false,
      campFireActive: false,
      campFireTimer: 0,
      floodBackActive: false,
      floodBackTimer: 0,
      arrowRainActive: false,
      arrowRainTimer: 0,
      fireArrowActive: !!ch.mechanics?.fireArrowInterval,
      fireArrowTimer: 0,
      templeFireActive: false,
      templeFireTimer: 0,
      toshiieKills: 0,
      toshiiePardoned: !ch.mechanics?.toshiieProbationKills,
      pangtongReboundWave: 0,
      huangzhongExpireWave: 0,
      triggeredDialogues: [],
      telegraphs: [],
      bossPauseTimer: 0,
      storyQuotes: [],
    };
  }

  _placeStartStoryGeneral(spec) {
    const gen = GENERAL_MAP[spec.generalId];
    if (!gen) return;
    const cells = [...this.reclaimedCells].map(k => k.split(',').map(Number));
    for (const [c, r] of cells) {
      const right = `${c + 1},${r}`;
      if (this.reclaimedCells.has(right) && !this.board[r][c] && !this.board[r][c + 1]) {
        this.board[r][c] = this._makeTile(gen.glyphs[0], 'name', null, spec.level || 2, true);
        this.board[r][c + 1] = this._makeTile(gen.glyphs[1], 'name', null, spec.level || 2, true);
        return;
      }
    }
  }

  _initReclaimedCells() {
    const reclaimed = new Set();
    const grid = this.map.grid;
    const isRoad = (c, r) => {
      const ch = grid[r]?.[c];
      return ch === '#' || ch === 'S' || ch === 'Z';
    };
    const allBuild = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (grid[r][c] === '.') {
          if (this.mode === 'training') {
            reclaimed.add(`${c},${r}`);
          } else {
            const adjRoad = isRoad(c - 1, r) || isRoad(c + 1, r) || isRoad(c, r - 1) || isRoad(c, r + 1);
            allBuild.push({ c, r, adjRoad, key: `${c},${r}` });
          }
        }
      }
    }
    if (this.mode === 'training' || allBuild.length === 0) return reclaimed;

    const adjCells = allBuild.filter(p => p.adjRoad);
    const seedPool = adjCells.length > 0 ? adjCells : allBuild;
    const buildSet = new Set(allBuild.map(p => p.key));
    const adjSet = new Set(adjCells.map(p => p.key));
    const cellMap = new Map(allBuild.map(p => [p.key, p]));
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const targetCount = Math.min(CONSTANTS.INITIAL_RECLAIMED_LAND, allBuild.length);

    // Compute connected component size of each buildable cell so we pick a >= 8 island when available
    const compSizeMap = new Map();
    for (const p of allBuild) {
      if (compSizeMap.has(p.key)) continue;
      const comp = [p];
      const seen = new Set([p.key]);
      for (let i = 0; i < comp.length; i++) {
        const cur = comp[i];
        for (const [dc, dr] of dirs) {
          const nk = `${cur.c + dc},${cur.r + dr}`;
          if (buildSet.has(nk) && !seen.has(nk)) {
            seen.add(nk);
            comp.push(cellMap.get(nk));
          }
        }
      }
      for (const m of comp) compSizeMap.set(m.key, comp.length);
    }

    // Prefer seeds in components with size >= targetCount, else largest component, then closest to center
    seedPool.sort((a, b) => {
      const sA = compSizeMap.get(a.key) || 0;
      const sB = compSizeMap.get(b.key) || 0;
      const okA = sA >= targetCount ? 1 : 0;
      const okB = sB >= targetCount ? 1 : 0;
      if (okA !== okB) return okB - okA;
      if (!okA && sA !== sB) return sB - sA;
      const dA = Math.abs(a.c - 3) + Math.abs(a.r - 3.5);
      const dB = Math.abs(b.c - 3) + Math.abs(b.r - 3.5);
      return dA - dB;
    });

    const seed = seedPool[0];
    const queue = [seed];
    reclaimed.add(seed.key);

    while (queue.length > 0 && reclaimed.size < targetCount) {
      const cur = queue.shift();
      // Prefer road-adjacent neighbors first so initial 8 tiles border the enemy path
      const nextRoad = [];
      const nextOther = [];
      for (const [dc, dr] of dirs) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        const nKey = `${nc},${nr}`;
        if (!buildSet.has(nKey) || reclaimed.has(nKey)) continue;
        if (adjSet.has(nKey)) nextRoad.push({ c: nc, r: nr, key: nKey });
        else nextOther.push({ c: nc, r: nr, key: nKey });
      }
      for (const nxt of [...nextRoad, ...nextOther]) {
        if (reclaimed.size >= targetCount) break;
        reclaimed.add(nxt.key);
        queue.push(nxt);
      }
    }

    // Fallback top-up if river/walls split every buildable island under targetCount
    if (reclaimed.size < targetCount) {
      const remaining = [...allBuild]
        .filter(p => !reclaimed.has(p.key))
        .sort((a, b) => {
          if (a.adjRoad !== b.adjRoad) return a.adjRoad ? -1 : 1;
          return (Math.abs(a.c - seed.c) + Math.abs(a.r - seed.r)) - (Math.abs(b.c - seed.c) + Math.abs(b.r - seed.r));
        });
      for (const p of remaining) {
        if (reclaimed.size >= targetCount) break;
        reclaimed.add(p.key);
      }
    }
    return reclaimed;
  }

  isCellReclaimed(col, row) {
    return this.reclaimedCells.has(`${col},${row}`);
  }

  canPlaceAt(col, row) {
    return canPlaceTile(this.map.grid, col, row) && this.isCellReclaimed(col, row);
  }

  hasUntilledLand() {
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (this.map.grid[r][c] === '.' && !this.reclaimedCells.has(`${c},${r}`)) {
          return true;
        }
      }
    }
    return false;
  }

  buyHoe() {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false, reason: 'phase' };
    if (!this.hasUntilledLand()) return { ok: false, reason: 'all_reclaimed' };
    const cost = this.mode === 'training' ? 0 : CONSTANTS.HOE_BUY_COST;
    if (this.food < cost) return { ok: false, reason: 'no_food' };
    this.food -= cost;
    this.hoes += 1;
    this._emit('hoe_gain', { hoes: this.hoes, cost });
    this.saveProgress();
    return { ok: true, hoes: this.hoes };
  }

  tillCell(col, row) {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false, reason: 'phase' };
    if (!canPlaceTile(this.map.grid, col, row)) return { ok: false, reason: 'blocked' };
    if (this.isCellReclaimed(col, row)) return { ok: false, reason: 'already_reclaimed' };
    if (this.hoes <= 0) return { ok: false, reason: 'no_hoes' };
    this.hoes -= 1;
    this.reclaimedCells.add(`${col},${row}`);
    this._emit('till_land', { col, row, hoes: this.hoes });
    this.saveProgress();
    return { ok: true, col, row, hoes: this.hoes };
  }

  _makeTile(char, kind, troopType = null, level = 1, hasLevel = false) {
    return {
      id: this.nextTileUid++,
      char,
      kind,
      troopType,
      level,
      hasLevel,
    };
  }

  _emit(type, payload = {}) {
    try {
      this.onEvent(type, payload);
    } catch (_) {}
  }

  // ---------- Save & Resume Serialization ----------

  serialize() {
    return {
      version: 1,
      mapId: this.mapId,
      mode: this.mode,
      chapterId: this.chapterId,
      difficulty: this.difficulty,
      trainingWave: this.trainingWave,
      rngState: this.rng.getState(),
      formationGroups: this.formationGroups,
      maxHp: this.maxHp,
      hp: this.hp,
      tookDamage: this.tookDamage,
      food: this.food,
      wave: this.wave,
      maxWaves: this.maxWaves,
      phase: this.phase,
      prepTimer: this.prepTimer,
      battleTime: this.battleTime,
      waveTime: this.waveTime,
      recruitCount: this.recruitCount,
      nextTileUid: this.nextTileUid,
      nextEnemyUid: this.nextEnemyUid,
      board: this.board,
      bench: this.bench,
      reclaimedCells: [...this.reclaimedCells],
      hoes: this.hoes,
      overlapOverrides: this.overlapOverrides,
      generalExp: this.generalExp,
      unitStates: this.unitStates,
      troopAtkTimers: this.troopAtkTimers,
      activeBondIds: this.activeBonds.map(b => b.bond.id),
      kits: this.kits,
      pendingKitChoices: this.pendingKitChoices,
      kitRerollsUsed: this.kitRerollsUsed,
      pickingCharModal: this.pickingCharModal,
      bondHpGranted: this.bondHpGranted,
      sacrificeUsed: this.sacrificeUsed,
      shingenBingfaTimer: this.shingenBingfaTimer,
      gimmick: this.gimmick,
      spawnQueue: this.spawnQueue,
      enemies: this.enemies,
      projectiles: this.projectiles,
      fireZones: this.fireZones,
      walls: this.walls,
      pendingActions: this.pendingActions,
      pendingLightning: this.pendingLightning,
      pendingCharge: this.pendingCharge,
      pendingGlobalShield: this.pendingGlobalShield,
      liubeiUltTimer: this.liubeiUltTimer,
      liubeiUltAtkBonus: this.liubeiUltAtkBonus,
      ieyasuShieldCharges: this.ieyasuShieldCharges,
      ieyasuUsedThisWave: this.ieyasuUsedThisWave,
      shingenMountainUsed: this.shingenMountainUsed,
      nextPreviewChar: this.nextPreviewChar,
      droppedWeapons: this.droppedWeapons,
      result: this.result,
      caocaoHuarongUsed: this.caocaoHuarongUsed,
      storyState: this.storyState,
    };
  }

  static deserialize(snap, metaSave, onEvent = null) {
    const engine = new BattleEngine({
      mapId: snap.mapId,
      mode: snap.mode || 'campaign',
      chapterId: snap.chapterId || null,
      difficulty: snap.difficulty || 'normal',
      trainingWave: snap.trainingWave || 1,
      metaSave,
      seed: snap.rngState || Date.now(),
      onEvent,
    });
    engine.rng.setState(snap.rngState || 1);
    engine.formationGroups = snap.formationGroups || engine.formationGroups;
    engine.maxHp = snap.maxHp ?? 3;
    engine.hp = snap.hp ?? 3;
    engine.tookDamage = !!snap.tookDamage;
    engine.food = snap.food ?? 50;
    engine.wave = snap.wave ?? 1;
    engine.maxWaves = snap.maxWaves ?? 10;
    engine.phase = snap.phase || 'prep';
    engine.prepTimer = snap.prepTimer ?? 12;
    engine.battleTime = snap.battleTime ?? 0;
    engine.waveTime = snap.waveTime ?? 0;
    engine.recruitCount = snap.recruitCount ?? 0;
    engine.nextTileUid = snap.nextTileUid ?? 10;
    engine.nextEnemyUid = snap.nextEnemyUid ?? 1;
    engine.board = snap.board;
    engine.bench = snap.bench;
    if (Array.isArray(snap.reclaimedCells)) {
      engine.reclaimedCells = new Set(snap.reclaimedCells);
    } else {
      // Legacy save migration: unlock all buildable cells
      engine.reclaimedCells = new Set();
      for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          if (engine.map.grid[r][c] === '.') engine.reclaimedCells.add(`${c},${r}`);
        }
      }
    }
    engine.hoes = snap.hoes ?? 0;
    engine.overlapOverrides = snap.overlapOverrides || {};
    engine.generalExp = snap.generalExp || {};
    engine.unitStates = snap.unitStates || {};
    engine.troopAtkTimers = snap.troopAtkTimers || {};
    engine.kits = { ...engine.kits, ...(snap.kits || {}) };
    engine.pendingKitChoices = snap.pendingKitChoices || null;
    engine.kitRerollsUsed = snap.kitRerollsUsed || 0;
    engine.pickingCharModal = !!snap.pickingCharModal;
    engine.bondHpGranted = snap.bondHpGranted || {};
    engine.sacrificeUsed = !!snap.sacrificeUsed;
    engine.shingenBingfaTimer = snap.shingenBingfaTimer || 0;
    engine.gimmick = { ...engine.gimmick, ...(snap.gimmick || {}) };
    engine.spawnQueue = snap.spawnQueue || [];
    engine.enemies = snap.enemies || [];
    engine.projectiles = snap.projectiles || [];
    engine.fireZones = snap.fireZones || [];
    engine.walls = snap.walls || [];
    engine.pendingActions = snap.pendingActions || [];
    engine.pendingLightning = snap.pendingLightning || [];
    engine.pendingCharge = snap.pendingCharge || null;
    engine.pendingGlobalShield = snap.pendingGlobalShield || null;
    engine.liubeiUltTimer = snap.liubeiUltTimer || 0;
    engine.liubeiUltAtkBonus = snap.liubeiUltAtkBonus || 0;
    engine.ieyasuShieldCharges = snap.ieyasuShieldCharges || 0;
    engine.ieyasuUsedThisWave = !!snap.ieyasuUsedThisWave;
    engine.shingenMountainUsed = !!snap.shingenMountainUsed;
    engine.nextPreviewChar = snap.nextPreviewChar || engine._rollNextChar();
    engine.droppedWeapons = snap.droppedWeapons || [];
    engine.result = snap.result || null;
    engine.caocaoHuarongUsed = !!snap.caocaoHuarongUsed;
    if (snap.storyState) {
      engine.storyState = { ...engine._initStoryState(), ...snap.storyState };
    }

    engine.refreshFormations(false, snap.activeBondIds || []);
    return engine;
  }

  saveProgress() {
    if (this.phase === 'ended') {
      clearBattleSave();
    } else {
      writeBattleSave(this.serialize());
    }
    writeSave(this.metaSave);
  }

  // ---------- Economy & Recruiting ----------

  getRecruitCost() {
    if (this.mode === 'training') return 0;
    let cost = CONSTANTS.RECRUIT_BASE_COST + CONSTANTS.RECRUIT_COST_INC * this.recruitCount;
    cost -= 3 * this.kits.discountStacks;
    if (this.hasBond('fish_water')) cost -= 2;
    return Math.max(CONSTANTS.RECRUIT_MIN_COST, cost);
  }

  isBenchFull() {
    return this.bench.every(slot => slot !== null);
  }

  hasBond(bondId) {
    return this.activeBonds.some(b => b.bond.id === bondId);
  }

  hasGeneralOnBoard(generalId) {
    return this.formedGenerals.some(f => f.generalId === generalId);
  }

  _collectHandChars(excludeFormed = false) {
    const formedSet = new Set();
    if (excludeFormed) {
      for (const f of this.formedGenerals) {
        for (const [c, r] of f.cells) formedSet.add(`${c},${r}`);
      }
    }
    const counts = {};
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (excludeFormed && formedSet.has(`${c},${r}`)) continue;
        const t = this.board[r][c];
        if (t && t.kind === 'name') counts[t.char] = (counts[t.char] || 0) + 1;
      }
    }
    for (const t of this.bench) {
      if (t && t.kind === 'name') counts[t.char] = (counts[t.char] || 0) + 1;
    }
    return counts;
  }

  _getNamePoolAndPity() {
    const allowedGenerals = [];
    if (this.mode === 'story' && this.storyState) {
      const removed = new Set(this.storyState.removedGenerals || []);
      for (const gid of this.storyState.activePool) {
        if (removed.has(gid)) continue;
        if (GENERAL_MAP[gid]) allowedGenerals.push(GENERAL_MAP[gid]);
      }
    } else {
      for (const gid of this.formationGroups) {
        const grp = GROUP_MAP[gid];
        if (grp) {
          allowedGenerals.push(GENERAL_MAP[grp.mainId]);
          allowedGenerals.push(GENERAL_MAP[grp.juniorId]);
        }
      }
    }

    const formedIds = new Set(this.formedGenerals.map(f => f.generalId));
    const handCounts = this._collectHandChars(true);

    const charWeights = {};
    const pityChars = new Set();

    for (const gen of allowedGenerals) {
      if (formedIds.has(gen.id)) continue;

      const baseW = gen.isMain ? CONSTANTS.MAIN_GLYPH_WEIGHT : CONSTANTS.JUNIOR_GLYPH_WEIGHT;
      // Count how many distinct positions of gen.glyphs the player already holds (unformed)
      const tempCounts = { ...handCounts };
      const missing = [];
      let have = 0;
      for (const ch of gen.glyphs) {
        if ((tempCounts[ch] || 0) > 0) {
          tempCounts[ch]--;
          have++;
        } else {
          missing.push(ch);
        }
      }
      if (missing.length === 0) continue;

      for (const mCh of missing) {
        charWeights[mCh] = (charWeights[mCh] || 0) + baseW;
      }

      const halfNeed = Math.ceil(gen.glyphs.length / 2);
      if (have >= halfNeed) {
        const isThreeLast = gen.glyphs.length === 3 && missing.length === 1;
        const mult = this.mode === 'story'
          ? CONSTANTS.STORY_PITY_HALF_MULT
          : (isThreeLast ? CONSTANTS.PITY_THREE_CHAR_LAST_MULT : CONSTANTS.PITY_HALF_MULT);
        for (const mCh of missing) {
          charWeights[mCh] = (charWeights[mCh] || 0) + baseW * (mult - 1);
          pityChars.add(mCh);
        }
      }
    }

    return { charWeights, pityChars };
  }

  _rollNextChar() {
    const { charWeights, pityChars } = this._getNamePoolAndPity();
    const nameChars = Object.keys(charWeights);

    if (this.kits.seekCharges > 0 && pityChars.size > 0) {
      const list = Array.from(pityChars);
      const ch = this.rng.pick(list);
      return { char: ch, kind: 'name' };
    }

    if (this.mode === 'story' && this.storyState) {
      const removed = this.storyState.removedGenerals || [];
      const activeGenCount = this.storyState.activePool.filter(gid => !removed.includes(gid)).length;
      const smallPool = activeGenCount < 6;
      const storyTroopRate = smallPool ? 0.80 : 0.62;
      const pityStreak = smallPool ? 4 : CONSTANTS.STORY_PITY_NO_NAME_STREAK;
      if (nameChars.length > 0 && this.storyState.noNameStreak >= pityStreak) {
        this.storyState.noNameStreak = 0;
        const ch = this.rng.weightedPick(nameChars, c => charWeights[c] || 1);
        return { char: ch, kind: 'name' };
      }
      if (this.rng.next() < storyTroopRate || nameChars.length === 0) {
        const troopType = this.rng.pick(TROOP_KEYS);
        this.storyState.noNameStreak++;
        return { char: CONSTANTS.TROOPS[troopType].glyph, kind: 'troop', troopType };
      }
      this.storyState.noNameStreak = 0;
      const ch = this.rng.weightedPick(nameChars, c => charWeights[c] || 1);
      return { char: ch, kind: 'name' };
    }

    const troopRate = this.recruitCount < CONSTANTS.EARLY_RECRUIT_COUNT
      ? CONSTANTS.EARLY_TROOP_RATE
      : CONSTANTS.LATE_TROOP_RATE;

    if (this.rng.next() < troopRate || nameChars.length === 0) {
      const troopType = this.rng.pick(TROOP_KEYS);
      return { char: CONSTANTS.TROOPS[troopType].glyph, kind: 'troop', troopType };
    }

    const ch = this.rng.weightedPick(nameChars, c => charWeights[c] || 1);
    return { char: ch, kind: 'name' };
  }

  recruit() {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false, reason: 'phase' };
    if (this.isBenchFull()) return { ok: false, reason: 'bench_full' };
    const cost = this.getRecruitCost();
    if (this.food < cost) return { ok: false, reason: 'no_food' };

    this.food -= cost;
    this.recruitCount++;
    if (this.kits.seekCharges > 0) this.kits.seekCharges--;

    const rolled = this.nextPreviewChar || this._rollNextChar();
    const tile = this._makeTile(
      rolled.char,
      rolled.kind,
      rolled.troopType || null,
      1,
      rolled.kind === 'troop'
    );
    const emptyIdx = this.bench.findIndex(s => s === null);
    this.bench[emptyIdx] = tile;

    this.nextPreviewChar = this._rollNextChar();
    this._emit('recruit', { tile, benchIdx: emptyIdx });
    this.saveProgress();
    return { ok: true, tile, benchIdx: emptyIdx };
  }

  giveStoryTile(char, kind = 'name', troopType = null) {
    const tile = this._makeTile(char, kind, troopType, 1, kind === 'troop');
    const emptyIdx = this.bench.findIndex(s => s === null);
    if (emptyIdx >= 0) {
      this.bench[emptyIdx] = tile;
      this._emit('story_gift_tile', { tile, slot: 'bench', index: emptyIdx });
    } else if (this.storyState) {
      this.storyState.tempTile = tile;
      this._emit('story_gift_tile', { tile, slot: 'temp' });
    }
    this.saveProgress();
    return tile;
  }

  sellTile(source) {
    let tile = null;
    if (source.type === 'bench') {
      tile = this.bench[source.index];
      if (!tile) return 0;
      this.bench[source.index] = null;
    } else if (source.type === 'board') {
      tile = this.board[source.row]?.[source.col];
      if (!tile) return 0;
      this.board[source.row][source.col] = null;
    }
    if (!tile) return 0;
    const lv = tile.hasLevel ? tile.level : 1;
    const price = CONSTANTS.SELL_BASE_PRICE * Math.pow(2, lv - 1);
    this.food += price;
    this.refreshFormations(true);
    this._emit('sell', { tile, price });
    this.saveProgress();
    return price;
  }

  // Auto-merge matching troop tiles across the entire field (board + bench, chain merges Lv1->Lv2->Lv3...)
  autoMergeAllTroops() {
    let merged = 0;
    let changed = true;
    while (changed) {
      changed = false;

      // 1. Board + Board
      const boardTroops = [];
      for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          const t = this.board[r]?.[c];
          if (t && t.kind === 'troop' && t.level < CONSTANTS.MAX_LEVEL && !this.getFormedAt(c, r)) {
            boardTroops.push({ c, r, t });
          }
        }
      }
      for (let i = 0; i < boardTroops.length && !changed; i++) {
        for (let j = i + 1; j < boardTroops.length; j++) {
          const a = boardTroops[i];
          const b = boardTroops[j];
          if (a.t.char === b.t.char && a.t.level === b.t.level) {
            const res = this.moveTile({ type: 'board', col: b.c, row: b.r }, { type: 'board', col: a.c, row: a.r });
            if (res.ok) { merged++; changed = true; break; }
          }
        }
      }
      if (changed) continue;

      // 2. Bench -> Board
      for (let bi = 0; bi < this.bench.length && !changed; bi++) {
        const bt = this.bench[bi];
        if (!bt || bt.kind !== 'troop' || bt.level >= CONSTANTS.MAX_LEVEL) continue;
        for (const a of boardTroops) {
          if (a.t.char === bt.char && a.t.level === bt.level) {
            const res = this.moveTile({ type: 'bench', index: bi }, { type: 'board', col: a.c, row: a.r });
            if (res.ok) { merged++; changed = true; break; }
          }
        }
      }
      if (changed) continue;

      // 3. Bench + Bench
      for (let i = 0; i < this.bench.length && !changed; i++) {
        const t1 = this.bench[i];
        if (!t1 || t1.kind !== 'troop' || t1.level >= CONSTANTS.MAX_LEVEL) continue;
        for (let j = i + 1; j < this.bench.length; j++) {
          const t2 = this.bench[j];
          if (t2 && t2.kind === 'troop' && t2.char === t1.char && t2.level === t1.level) {
            const res = this.moveTile({ type: 'bench', index: j }, { type: 'bench', index: i });
            if (res.ok) { merged++; changed = true; break; }
          }
        }
      }
    }
    return { merged };
  }

  autoMergeBenchTroops() {
    return this.autoMergeAllTroops();
  }

  // Wave-end Prep outlet: spend food during prep to reroll a bench tile or swap a troop type
  prepRerollBenchTile(benchIdx) {
    if (this.phase !== 'prep') return { ok: false, reason: 'phase' };
    const tile = this.bench[benchIdx];
    if (!tile) return { ok: false, reason: 'empty' };
    const cost = this.mode === 'training' ? 0 : CONSTANTS.PREP_REROLL_COST;
    if (this.food < cost) return { ok: false, reason: 'no_food' };
    this.food -= cost;
    const rolled = this._rollNextChar();
    this.bench[benchIdx] = this._makeTile(
      rolled.char,
      rolled.kind,
      rolled.troopType || null,
      1,
      rolled.kind === 'troop'
    );
    this._emit('prep_reroll', { benchIdx, cost });
    this.saveProgress();
    return { ok: true, tile: this.bench[benchIdx] };
  }

  prepSwapTroopTile(benchIdx) {
    if (this.phase !== 'prep') return { ok: false, reason: 'phase' };
    const tile = this.bench[benchIdx];
    if (!tile || tile.kind !== 'troop') return { ok: false, reason: 'not_troop' };
    const cost = this.mode === 'training' ? 0 : CONSTANTS.PREP_REROLL_COST;
    if (this.food < cost) return { ok: false, reason: 'no_food' };
    this.food -= cost;
    const others = TROOP_KEYS.filter(k => k !== tile.troopType);
    const nextType = this.rng.pick(others);
    this.bench[benchIdx] = this._makeTile(
      CONSTANTS.TROOPS[nextType].glyph,
      'troop',
      nextType,
      tile.level || 1,
      true
    );
    this._emit('prep_swap', { benchIdx, cost, troopType: nextType });
    this.saveProgress();
    return { ok: true, tile: this.bench[benchIdx] };
  }

  rerollKits() {
    if (this.phase !== 'kit' || !this.pendingKitChoices) return false;
    if (this.kitRerollsUsed >= CONSTANTS.KIT_REROLL_MAX) return false;
    const cost = this.mode === 'training' ? 0 : CONSTANTS.KIT_REROLL_COST;
    if (this.food < cost) return false;
    this.food -= cost;
    this.kitRerollsUsed++;
    const available = KITS.filter(k => !(k.id === 'pick' && this.isBenchFull()) && !(this.mode === 'story' && k.id === 'seek'));
    const pool = [...available];
    const picks = [];
    for (let i = 0; i < 3 && pool.length > 0; i++) {
      const idx = Math.floor(this.rng.next() * pool.length);
      picks.push(pool.splice(idx, 1)[0].id);
    }
    this.pendingKitChoices = picks;
    this._emit('kit_offer', { choices: picks });
    this.saveProgress();
    return true;
  }

  // ---------- Tile Placement, Swapping, Merging, Feeding ----------

  getFormedAt(col, row) {
    return this.formedGenerals.find(f => f.cells.some(([c, r]) => c === col && r === row)) || null;
  }

  /**
   * Move or interact tile from source ({type:'bench', index} or {type:'board', col, row})
   * to target ({type:'bench', index} or {type:'board', col, row}).
   */
  moveTile(source, target) {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false };
    if (source.type === target.type) {
      if (source.type === 'bench' && source.index === target.index) return { ok: false };
      if (source.type === 'board' && source.col === target.col && source.row === target.row) return { ok: false };
    }

    const srcTile = source.type === 'temp'
      ? this.storyState?.tempTile
      : (source.type === 'bench' ? this.bench[source.index] : this.board[source.row]?.[source.col]);
    if (!srcTile) return { ok: false };

    if (target.type === 'board' && !this.canPlaceAt(target.col, target.row)) {
      return { ok: false, reason: canPlaceTile(this.map.grid, target.col, target.row) ? 'untilled' : 'blocked' };
    }

    const dstTile = target.type === 'bench' ? this.bench[target.index] : this.board[target.row]?.[target.col];

    // Case 1: Empty target -> move
    if (!dstTile) {
      if (source.type === 'temp') this.storyState.tempTile = null;
      else if (source.type === 'bench') this.bench[source.index] = null;
      else this.board[source.row][source.col] = null;

      if (target.type === 'bench') this.bench[target.index] = srcTile;
      else this.board[target.row][target.col] = srcTile;

      this.refreshFormations(true);
      this._emit('place', { target, tile: srcTile });
      this.saveProgress();
      return { ok: true, action: 'move' };
    }

    // Case 2: Target is on board and part of a formed general -> check feed (Section 2.7.4)
    if (target.type === 'board') {
      const targetGen = this.getFormedAt(target.col, target.row);
      if (targetGen) {
        const isSelfCell = source.type === 'board' && targetGen.cells.some(([c, r]) => c === source.col && r === source.row);
        const curLv = this._getGeneralLevel(targetGen.generalId, targetGen);
        if (!isSelfCell && canFeedTileToGeneral(srcTile, targetGen, curLv)) {
          // Consume srcTile & level up target general!
          if (source.type === 'bench') this.bench[source.index] = null;
          else this.board[source.row][source.col] = null;

          const newLv = computeFedLevel(curLv, srcTile.level);
          this._setGeneralLevel(targetGen.generalId, targetGen, newLv, newLv >= CONSTANTS.MAX_LEVEL);
          if (newLv >= CONSTANTS.MAX_LEVEL) {
            unlockAchievement(this.metaSave, 'max_tile');
          }
          this.refreshFormations(false);
          this._emit('feed', { generalId: targetGen.generalId, cells: targetGen.cells, newLv });
          this.saveProgress();
          return { ok: true, action: 'feed', newLv };
        }
      }
    }

    // Case 3: Merge two identical-char same-level tiles (troop or unformed name tile)
    // Note: if either tile is in a formed general, feeding already took priority if valid; otherwise don't merge away part of formed general unless both are unformed or same char merge
    const srcFormed = source.type === 'board' ? this.getFormedAt(source.col, source.row) : null;
    const dstFormed = target.type === 'board' ? this.getFormedAt(target.col, target.row) : null;

    if (!srcFormed && !dstFormed && canMergeTiles(srcTile, dstTile)) {
      const merged = mergeTiles(srcTile, dstTile, this.nextTileUid++);
      if (source.type === 'bench') this.bench[source.index] = null;
      else this.board[source.row][source.col] = null;

      if (target.type === 'bench') this.bench[target.index] = merged;
      else this.board[target.row][target.col] = merged;

      if (merged.level >= CONSTANTS.MAX_LEVEL) {
        unlockAchievement(this.metaSave, 'max_tile');
      }
      this.refreshFormations(true);
      this._emit('merge', { target, tile: merged });
      this.saveProgress();
      return { ok: true, action: 'merge', tile: merged };
    }

    // Case 4: Swap
    if (source.type === 'bench') this.bench[source.index] = dstTile;
    else this.board[source.row][source.col] = dstTile;

    if (target.type === 'bench') this.bench[target.index] = srcTile;
    else this.board[target.row][target.col] = srcTile;

    this.refreshFormations(true);
    this._emit('swap', { source, target });
    this.saveProgress();
    return { ok: true, action: 'swap' };
  }

  cycleOverlapAt(col, row) {
    const formed = this.getFormedAt(col, row);
    if (!formed || !formed.hasOverlapChoice) return false;
    const alts = formed.alternatives;
    const curIdx = alts.indexOf(formed.key);
    const nextKey = alts[(curIdx + 1) % alts.length];
    const sig = formed.cells.map(p => `${p[0]},${p[1]}`).join('|');
    this.overlapOverrides[sig] = nextKey;
    this.refreshFormations(true);
    this._emit('switch_spell', { col, row });
    this.saveProgress();
    return true;
  }

  _getGeneralLevel(generalId, formedItem = null) {
    if (formedItem) {
      let maxLv = 1;
      for (const [c, r] of formedItem.cells) {
        const t = this.board[r][c];
        if (t && t.level > maxLv) maxLv = t.level;
      }
      return maxLv;
    }
    return this.generalExp[generalId]?.level || 1;
  }

  _setGeneralLevel(generalId, formedItem, newLv, resetExp = false) {
    if (!this.generalExp[generalId]) this.generalExp[generalId] = { exp: 0, level: newLv };
    this.generalExp[generalId].level = newLv;
    if (resetExp || newLv >= CONSTANTS.MAX_LEVEL) {
      this.generalExp[generalId].exp = 0;
    }
    if (formedItem) {
      formedItem.level = newLv;
      for (const [c, r] of formedItem.cells) {
        const t = this.board[r][c];
        if (t) {
          t.level = newLv;
          t.hasLevel = true;
        }
      }
    }
  }

  refreshFormations(triggerEvents = true, forcedPrevBonds = null) {
    const prevMap = new Map(this.formedGenerals.map(f => [f.key, f]));
    const prevBondIds = forcedPrevBonds || this.activeBonds.map(b => b.bond.id);

    const { formed, switchableCells } = resolveFormations(this.board, this.formationGroups, this.overlapOverrides);
    this.switchableCells = switchableCells;

    const heritageKeys = evaluateHeritage(formed);

    for (const f of formed) {
      // Sync tile levels (Section 2.7.2)
      const lv = syncFormedTileLevels(this.board, f);
      f.level = lv;
      if (!this.generalExp[f.generalId]) {
        this.generalExp[f.generalId] = { exp: 0, level: lv };
      } else {
        this.generalExp[f.generalId].level = lv;
      }
      if (lv >= CONSTANTS.MAX_LEVEL) {
        this.generalExp[f.generalId].exp = 0;
      }
      f.heritage = heritageKeys.has(f.key);

      if (!this.unitStates[f.key]) {
        this.unitStates[f.key] = {
          ultCd: CONSTANTS.ULT_INITIAL_CD,
          atkTimer: 0,
          zhangfeiStacks: 0,
          zhangfeiIdle: 0,
          masamuneTarget: null,
          masamuneStacks: 0,
          guanpingHits: 0,
          firstHitEnemies: {},
          wavesSurvived: 0,
        };
      }

      if (triggerEvents && !prevMap.has(f.key)) {
        const gen = GENERAL_MAP[f.generalId];
        recordCodexGeneral(this.metaSave, f.generalId);
        if (unlockAchievement(this.metaSave, 'first_general')) {
          this.battleAchievements.push('first_general');
        }
        if (gen.glyphs.length >= 3 && unlockAchievement(this.metaSave, 'three_char')) {
          this.battleAchievements.push('three_char');
        }
        if (lv >= 5 && unlockAchievement(this.metaSave, 'max_tile')) {
          this.battleAchievements.push('max_tile');
        }
        this._emit('form_general', { formed: f });
      }
    }

    if (triggerEvents) {
      const newKeys = new Set(formed.map(f => f.key));
      for (const oldF of prevMap.values()) {
        if (!newKeys.has(oldF.key)) {
          this._emit('split_general', { formed: oldF });
        }
      }
    }

    this.formedGenerals = formed;

    // Evaluate Bonds
    const allowCrossEra = this.mapId === '07_ranse' || this.mode === 'endless';
    const nextBonds = evaluateBonds(this.formedGenerals, prevBondIds, allowCrossEra);
    const oldBondSet = new Set(prevBondIds);

    for (const b of nextBonds) {
      if (triggerEvents && !oldBondSet.has(b.bond.id)) {
        recordCodexBond(this.metaSave, b.bond.id);
        if (unlockAchievement(this.metaSave, 'first_bond')) {
          this.battleAchievements.push('first_bond');
        }
        if (this.metaSave.codexSeen.bonds.length >= 21 && unlockAchievement(this.metaSave, 'all_bonds')) {
          this.battleAchievements.push('all_bonds');
        }
        this._emit('bond_activate', { bond: b.bond, members: b.members });
      }
      // Once-per-battle HP bonds
      if (b.bond.oncePerBattleHp && !this.bondHpGranted[b.bond.id]) {
        this.bondHpGranted[b.bond.id] = true;
        this.maxHp += 1;
        this.hp += 1;
      }
    }

    this.activeBonds = nextBonds;
    this.bondHintChars = findBondHintChars(this.formedGenerals, allowCrossEra);
  }

  // ---------- Nagashino Fences ----------

  placeFence(col, row) {
    const canFence = this.map.gimmick === 'fence' || !!this.chapter?.mechanics?.fences;
    if (!canFence || this.gimmick.fencesRemaining <= 0) return false;
    const cellChar = this.map.grid[row]?.[col];
    if (cellChar !== '#') return false;
    if (this.gimmick.fences.some(f => f.c === col && f.r === row)) return false;

    let maxHp = 10 + 1.2 * this.wave;
    if (this.hasGeneralOnBoard('nagahide')) maxHp = Math.round(maxHp * 1.5);
    this.gimmick.fences.push({ c: col, r: row, hp: maxHp, maxHp });
    this.gimmick.fencesRemaining--;
    this._emit('place_fence', { col, row });
    this.saveProgress();
    return true;
  }

  // ---------- Wave Control & Spawning ----------

  startWaveEarly() {
    if (this.phase !== 'prep') return false;
    this._beginWave();
    this.saveProgress();
    return true;
  }

  _beginWave() {
    this.phase = 'wave';
    this.waveTime = 0;
    this.ieyasuUsedThisWave = false;
    this.ieyasuShieldCharges = 0;
    this.shingenMountainUsed = false;
    this.gimmick.kobayakawaSpawned = false;

    if (this.map.gimmick === 'mist') {
      this.gimmick.mistTimer = 10;
    }

    // Build spawn queue
    this.spawnQueue = [];
    let count = this.mode === 'endless'
      ? Math.min(CONSTANTS.ENDLESS_COUNT_CAP, Math.round(CONSTANTS.ENDLESS_COUNT_BASE + 1.5 * this.wave))
      : Math.round(CONSTANTS.WAVE_COUNT_BASE + CONSTANTS.WAVE_COUNT_PER_WAVE * this.wave);
    if (this.mode === 'story' && this.storyState) {
      count = Math.max(3, Math.round(count * (this.storyState.enemyCountMult || 1)));
    }

    let t = 0;
    const allowed = (this.mode === 'story' && this.chapter?.allowedEnemies?.length)
      ? this.chapter.allowedEnemies
      : this.map.allowedEnemies;
    const weights = {
      zoku: 6,
      shield: Math.min(3, 0.5 * this.wave),
      cav: Math.min(3, 0.45 * this.wave),
      ninja: Math.min(3, 0.45 * this.wave),
      crossbow: Math.min(3, 0.45 * this.wave),
    };

    for (let i = 0; i < count; i++) {
      let type = 'zoku';
      if (i >= 2) {
        type = this.rng.weightedPick(allowed, k => weights[k] || 1);
      }
      const routeIdx = i % this.routeDatas.length;
      this.spawnQueue.push({ time: t, type, routeIdx, role: 'normal' });
      if (this.mode === 'story' && this.storyState?.doubleTopSpawn && routeIdx === 0) {
        this.spawnQueue.push({ time: t + 0.35, type, routeIdx: 0, role: 'normal' });
      }
      t += CONSTANTS.SPAWN_BASE_INTERVAL * this.rng.range(CONSTANTS.SPAWN_JITTER_MIN, CONSTANTS.SPAWN_JITTER_MAX);
    }

    const totalWaveDuration = Math.max(1, t);

    // Elite on Wave 5 & 15 (or Endless multiples of 5 except 10); Campaign Wave 5 spawns named Wave-5 mini-boss
    const isEliteWave = this.mode === 'endless'
      ? (this.wave % 5 === 0 && this.wave % 10 !== 0)
      : (this.wave === 5 || this.wave === 15);
    if (isEliteWave) {
      if (this.mode === 'campaign' && this.wave === 5 && this.map.wave5BossId) {
        this.spawnQueue.push({
          time: totalWaveDuration * 0.45,
          type: 'midboss',
          bossId: this.map.wave5BossId,
          routeIdx: 0,
          role: 'midboss',
        });
      } else {
        let longestIdx = 0;
        for (let i = 1; i < this.routeDatas.length; i++) {
          if (this.routeDatas[i].totalLen > this.routeDatas[longestIdx].totalLen) longestIdx = i;
        }
        this.spawnQueue.push({ time: totalWaveDuration * 0.5, type: 'elite', routeIdx: longestIdx, role: 'elite' });
      }
    }

    // Sekigahara Wave 6: 6 Kobayakawa troops (campaign/endless only)
    if (this.mode !== 'story' && this.map.gimmick === 'mist' && this.wave === 6) {
      for (let k = 0; k < 6; k++) {
        this.spawnQueue.push({
          time: totalWaveDuration * 0.35 + k * 0.55,
          type: 'zoku',
          routeIdx: k % this.routeDatas.length,
          role: 'kobayakawa',
        });
      }
    }

    // Wave 10 & 20: Campaign / Endless Bosses
    if (this.mode !== 'story') {
      if (this.mode !== 'endless' && this.wave === CONSTANTS.MID_BOSS_WAVE && this.map.midBossId) {
        this.spawnQueue.push({
          time: totalWaveDuration * 0.45,
          type: 'midboss',
          bossId: this.map.midBossId,
          routeIdx: 0,
          role: 'midboss',
        });
      }

      const isBossWave = this.mode === 'endless' ? (this.wave % 10 === 0) : (this.wave === CONSTANTS.GRAND_BOSS_WAVE);
      if (isBossWave) {
        let bossId = this.map.bossId;
        if (this.mode === 'endless') {
          const cycle = Math.floor((this.wave / 10) - 1) % MAPS.length;
          bossId = MAPS[cycle].bossId;
        }
        const bossTime = totalWaveDuration * 0.45;
        this.spawnQueue.push({ time: bossTime, type: 'boss', bossId, routeIdx: 0, role: 'boss' });

        if (bossId === 'yuanshao') {
          this.spawnQueue.push({ time: bossTime + 0.1, type: 'elite', routeIdx: 0, role: 'guard', guardId: 'yanliang' });
          this.spawnQueue.push({ time: bossTime + 0.1, type: 'elite', routeIdx: Math.min(1, this.routeDatas.length - 1), role: 'guard', guardId: 'wenchou' });
        } else if (bossId === 'mitsunari') {
          this.spawnQueue.push({ time: bossTime + 0.1, type: 'elite', routeIdx: Math.min(1, this.routeDatas.length - 1), role: 'guard', guardId: 'sakon' });
        }
        if (this.mode === 'endless') {
          this.spawnQueue.push({ time: bossTime + 0.5, type: 'elite', routeIdx: 0, role: 'elite' });
        }
      }
    } else if (this.storyState && this.chapter) {
      if (this.storyState.siegeGate.active) {
        this.storyState.siegeGate.vulnerable = (this.wave % 5 === 0 || this.wave >= this.maxWaves);
      }
      if (this.storyState.sevenStarLamp.active && this.wave >= 21 && this.wave <= 27) {
        this.storyState.sevenStarLamp.litCount = Math.min(7, this.wave - 20);
      }
      if (this.storyState.escapePath.active && this.wave >= 21 && this.wave <= 28) {
        this.storyState.escapePath.segments = Math.min(8, this.wave - 20);
      }
      this._processStoryWaveEvents(totalWaveDuration);
    }

    this.spawnQueue.sort((a, b) => a.time - b.time);
    this._emit('wave_start', { wave: this.wave });
  }

  _spawnEnemy(entry) {
    const diff = CONSTANTS.DIFFICULTY[this.difficulty] || CONSTANTS.DIFFICULTY.normal;
    const waveScale = this.mode === 'story'
      ? Math.pow(CONSTANTS.STORY_WAVE_HP_GROWTH, this.wave - 1)
      : Math.pow(CONSTANTS.WAVE_HP_GROWTH || 1.14, this.wave - 1);
    const waveSpeedScale = 1 + Math.min(this.mode === 'endless' ? 0.60 : 0.35, (CONSTANTS.WAVE_SPEED_GROWTH || 0.015) * (this.wave - 1));
    const mapScale = (this.mode === 'story' && this.chapter)
      ? (1 + CONSTANTS.STORY_CHAPTER_HP_INC * (this.chapter.chapterNum - 1)) * (this.storyState?.enemyHpMult || 1)
      : 1 + 0.25 * this.map.index;

    let hp = 100;
    let speed = 1.0;
    let block = 0;
    let dodge = 0;
    let leakDmg = 1;
    let immuneKnockback = false;
    let immuneStun = false;
    let immuneRoot = false;
    let food = 2;
    let exp = 1;
    let shield = 0;
    let maxShield = 0;
    let bossForm = 0;
    let dmgRed = 0;
    let isStoryBoss = false;

    if (this.mode === 'story' && (entry.type === 'boss' || entry.type === 'midboss') && STORY_BOSSES[entry.bossId]) {
      const bSpec = STORY_BOSSES[entry.bossId];
      isStoryBoss = true;
      const baseZokuHp = CONSTANTS.ENEMIES.zoku.hp * waveScale * mapScale;
      const mult = entry.type === 'midboss'
        ? CONSTANTS.STORY_MIDBOSS_MULT
        : (bSpec.hpMult >= 60 ? CONSTANTS.STORY_FINAL_BOSS_MULT : CONSTANTS.STORY_BOSS_MULT);
      hp = Math.round(baseZokuHp * mult);
      speed = bSpec.speed * (this.storyState?.enemySpeedMult || 1);
      leakDmg = entry.type === 'boss' ? 3 : 2;
      immuneKnockback = true;
      food = entry.type === 'boss' ? 20 : 12;
      exp = entry.type === 'boss' ? CONSTANTS.KILL_EXP.boss : 12;
      this.bossIntroTimer = entry.type === 'boss' ? 1.5 : 1.1;
      this._emit(entry.type === 'boss' ? 'boss_spawn' : 'midboss_spawn', { bossId: entry.bossId, isStory: true });
    } else if (entry.type === 'boss') {
      const bSpec = BOSSES[entry.bossId];
      const bMap = MAP_DATA[bSpec.mapId];
      let baseHp = bSpec.hp;
      if (this.mode === 'endless') {
        baseHp *= Math.pow(1.25, Math.max(0, this.wave - 10)) * (1 + 0.25 * bMap.index);
      } else {
        // Boss table values are final wave base HPs scaled by difficulty
      }
      hp = Math.round(baseHp * diff.hpMult);
      if (this.kits.nextBossAmbush) {
        hp = Math.round(hp * 0.8);
        this.kits.nextBossAmbush = false;
      }
      speed = bSpec.speed * diff.speedMult;
      leakDmg = 3;
      immuneKnockback = true;
      immuneStun = !!bSpec.immuneStun;
      food = 20;
      exp = CONSTANTS.KILL_EXP.boss;
      if (bSpec.shieldRatio) {
        shield = Math.round(hp * bSpec.shieldRatio);
        maxShield = shield;
      }
      if (entry.bossId === 'lubu') {
        bossForm = 1;
        dmgRed = 0.30;
      }
      this.bossIntroTimer = 1.8;
      this._emit('boss_spawn', { bossId: entry.bossId });
    } else if (entry.type === 'midboss') {
      const mSpec = MID_BOSSES[entry.bossId];
      hp = Math.round(mSpec.hp * diff.hpMult);
      if (this.kits.nextBossAmbush) {
        hp = Math.round(hp * 0.8);
        this.kits.nextBossAmbush = false;
      }
      speed = mSpec.speed * diff.speedMult;
      block = mSpec.initBlock || 0;
      leakDmg = 2;
      immuneKnockback = true;
      immuneStun = !!mSpec.immuneStun;
      food = 12;
      exp = 12;
      if (mSpec.shieldRatio) {
        shield = Math.round(hp * mSpec.shieldRatio);
        maxShield = shield;
      }
      this.bossIntroTimer = 1.3;
      this._emit('midboss_spawn', { bossId: entry.bossId });
    } else if (entry.role === 'guard') {
      const bossHp = Math.round(BOSSES[this.map.bossId].hp * diff.hpMult);
      const ratio = entry.guardId === 'sakon' ? 0.4 : 0.3;
      hp = Math.round(bossHp * ratio);
      speed = CONSTANTS.ENEMIES.elite.speed * diff.speedMult;
      immuneKnockback = true;
      food = 6;
      exp = CONSTANTS.KILL_EXP.guard;
    } else {
      const tpl = CONSTANTS.ENEMIES[entry.type];
      hp = Math.round(tpl.hp * waveScale * mapScale * diff.hpMult);
      if (entry.hpMult) hp = Math.round(hp * entry.hpMult);
      if (entry.type === 'elite' && this.kits.nextBossAmbush) {
        hp = Math.round(hp * 0.8);
        this.kits.nextBossAmbush = false;
      }
      speed = tpl.speed * diff.speedMult * waveSpeedScale;
      block = tpl.block > 0 ? tpl.block + Math.floor((this.wave - 1) / 5) : 0;
      dodge = tpl.dodge;
      leakDmg = tpl.leakDmg;
      immuneKnockback = !!tpl.immuneKnockback;
      food = tpl.food;
      exp = entry.type === 'elite' ? CONSTANTS.KILL_EXP.elite : CONSTANTS.KILL_EXP.normal;
      if (entry.type === 'elite') {
        this._emit('elite_spawn', { mapId: this.mapId });
      }
    }

    const rData = this.routeDatas[entry.routeIdx] || this.routeDatas[0];
    const pos = sampleRoute(rData, 0);

    const enemy = {
      id: this.nextEnemyUid++,
      type: entry.type,
      role: entry.role || 'normal',
      bossId: entry.bossId || null,
      guardId: entry.guardId || null,
      routeIdx: entry.routeIdx,
      dist: entry.startDist || 0,
      x: pos.x,
      y: pos.y,
      hp,
      maxHp: hp,
      shield,
      maxShield,
      baseSpeed: speed,
      block,
      dodge,
      leakDmg,
      immuneKnockback,
      immuneStun,
      immuneRoot,
      food,
      exp,
      bossForm,
      dmgRed,
      isStoryBoss,
      bossPhaseIdx: 0,
      crossbowCd: 0,
      burnTimer: 0,
      burnDps: 0,
      stunTimer: 0,
      slowTimer: 0,
      slowAmount: 0,
      rootTimer: 0,
      vulnTimer: 0,
      vulnPct: 0,
      skillTimer: 0,
      skill2Timer: 0,
      defected: false,
      hitFlash: 0,
      caocaoFleeing: false,
      yoshimotoUnmounted: false,
    };

    if (this.kits.nextWaveFire) {
      enemy.burnTimer = 6;
      enemy.burnDps = enemy.maxHp * 0.04;
    }

    this.enemies.push(enemy);
    if (!this.metaSave.codexSeen.enemies.includes(entry.type) && entry.type !== 'boss') {
      this.metaSave.codexSeen.enemies.push(entry.type);
    }
    if (entry.bossId && !this.metaSave.codexSeen.bosses.includes(entry.bossId)) {
      this.metaSave.codexSeen.bosses.push(entry.bossId);
    }
  }

  // ---------- Fixed-Timestep Simulation ----------

  step(dt) {
    if (this.phase === 'ended' || this.phase === 'kit') return;

    if (this.bossIntroTimer > 0) {
      this.bossIntroTimer = Math.max(0, this.bossIntroTimer - dt);
      return;
    }
    if (this.storyState?.bossPauseTimer > 0) {
      this.storyState.bossPauseTimer = Math.max(0, this.storyState.bossPauseTimer - dt);
      return;
    }
    if (this.freezeTimer > 0) {
      this.freezeTimer = Math.max(0, this.freezeTimer - dt);
      // Only update visual projectiles during Huang Zhong freeze
      this._updateProjectiles(dt);
      return;
    }

    this.battleTime += dt;

    if (this.phase === 'prep') {
      if (this.mode !== 'training') {
        this.prepTimer -= dt;
        if (this.prepTimer <= 0) {
          this._beginWave();
          this.saveProgress();
        }
      }
      return;
    }

    // Wave phase
    this.waveTime += dt;

    // 1. Spawn enemies
    while (this.spawnQueue.length > 0 && this.spawnQueue[0].time <= this.waveTime) {
      const entry = this.spawnQueue.shift();
      this._spawnEnemy(entry);
    }
    if (this.spawnQueue.length === 0) {
      this.kits.nextWaveFire = false;
    }

    // 2. Map gimmicks & Story mode
    this._updateGimmicks(dt);
    if (this.mode === 'story' && this.storyState) {
      this._updateStoryMode(dt);
    }

    // 3. Timers (buffs, delayed skills, fire zones, walls)
    if (this.liubeiUltTimer > 0) {
      this.liubeiUltTimer = Math.max(0, this.liubeiUltTimer - dt);
      if (this.liubeiUltTimer === 0) this.liubeiUltAtkBonus = 0;
    }
    if (this.shingenBingfaTimer > 0) {
      this.shingenBingfaTimer = Math.max(0, this.shingenBingfaTimer - dt);
    }
    this._updateFireZones(dt);
    this._updateWalls(dt);
    this._updatePendingActions(dt);

    // 4. Units (Formed Generals & Troops)
    this._updateUnits(dt);

    // 5. Projectiles
    this._updateProjectiles(dt);

    // 6. Enemies & Bosses
    this._updateEnemies(dt);

    // Check wave clear
    if (this.phase === 'wave' && this.spawnQueue.length === 0 && this.enemies.length === 0 && this.pendingActions.length === 0) {
      this._onWaveClear();
    }
  }

  _processStoryWaveEvents(totalWaveDuration) {
    const ss = this.storyState;
    if (!ss || !this.chapter?.waveEvents) return;
    const events = this.chapter.waveEvents.filter(e => e.wave === this.wave);
    for (const ev of events) {
      if (ev.dialogueKey && !ss.triggeredDialogues.includes(ev.dialogueKey)) {
        ss.triggeredDialogues.push(ev.dialogueKey);
        this._emit('story_dialogue', { chapterId: this.chapterId, key: ev.dialogueKey, midWave: true });
      }
      switch (ev.type) {
        case 'taoyuan_gift': {
          const pool = ['liubei', 'guanyu', 'zhangfei'];
          const formedSet = new Set(this.formedGenerals.map(f => f.generalId));
          const missingGen = pool.find(id => !formedSet.has(id)) || 'liubei';
          for (const ch of GENERAL_MAP[missingGen].glyphs) this.giveStoryTile(ch, 'name');
          break;
        }
        case 'gift_general': {
          const gen = GENERAL_MAP[ev.generalId];
          if (gen && !ss.giftedGenerals.includes(ev.generalId)) {
            ss.giftedGenerals.push(ev.generalId);
            if (!ss.activePool.includes(ev.generalId)) ss.activePool.push(ev.generalId);
            for (const ch of gen.glyphs) this.giveStoryTile(ch, 'name');
          }
          break;
        }
        case 'spawn_midboss':
          this.spawnQueue.push({ time: totalWaveDuration * 0.45, type: 'midboss', bossId: ev.bossId, routeIdx: 0, role: 'midboss' });
          break;
        case 'spawn_boss':
          this.spawnQueue.push({ time: totalWaveDuration * 0.45, type: 'boss', bossId: ev.bossId, routeIdx: 0, role: 'boss' });
          break;
        case 'food_halve':
          ss.foodHalveWaves = ev.waves || 3;
          break;
        case 'food_delta': {
          const amt = ev.amount || 0;
          this.food += amt > 0 ? Math.max(5, Math.round(amt * 0.65)) : amt;
          break;
        }
        case 'food_prod_buff':
          ss.foodProdMult = 1 + (ev.mult || 0.5);
          break;
        case 'stun_all':
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              if (this.board[r][c]) this.gimmick.fogCells.push({ c, r, remaining: ev.duration || 2, isLightning: true });
            }
          }
          break;
        case 'stun_low_troops':
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              const t = this.board[r][c];
              if (t && t.kind === 'troop' && t.level <= 2) {
                this.gimmick.fogCells.push({ c, r, remaining: ev.duration || 3, isLightning: true });
              }
            }
          }
          break;
        case 'stun_enemies':
          for (const e of this.enemies) this._applyStun(e, ev.duration || 3);
          this.pendingActions.push({ timer: 1.5, fn: () => { for (const e of this.enemies) this._applyStun(e, ev.duration || 3); } });
          break;
        case 'double_top_spawn':
          ss.doubleTopSpawn = true;
          break;
        case 'buff_general_ult_half':
          ss.generalUltHalf[ev.generalId] = true;
          break;
        case 'buff_general':
          if (ev.atkBuff) ss.generalAtkBonus[ev.generalId] = (ss.generalAtkBonus[ev.generalId] || 0) + ev.atkBuff;
          if (ev.atkSpeedBuff) ss.generalAtkSpdBonus[ev.generalId] = (ss.generalAtkSpdBonus[ev.generalId] || 0) + ev.atkSpeedBuff;
          break;
        case 'all_atk_buff':
          ss.globalAtkMod += ev.amount || 0.2;
          break;
        case 'all_atkspd_buff':
          ss.globalAtkSpdMod += ev.amount || 0.3;
          ss.globalAtkSpdTimer = ev.duration || 15;
          break;
        case 'unlock_action':
          ss.specialAction = { id: ev.actionId, label: ev.label, cost: ev.cost || 0, used: false };
          this._emit('story_action_ready', ss.specialAction);
          break;
        case 'east_wind':
          ss.eastWindActive = true;
          for (const e of this.enemies) this._applyBurn(e, e.maxHp * 0.06, 6);
          break;
        case 'burn_all_enemies':
          if (!ss.rainExtinguish) {
            for (const e of this.enemies) this._applyBurn(e, e.maxHp * 0.08, 6);
          }
          break;
        case 'rain_extinguish':
          ss.rainExtinguish = true;
          for (const e of this.enemies) { e.burnTimer = 0; e.burnDps = 0; }
          break;
        case 'arrow_rain':
          ss.arrowRainActive = true;
          break;
        case 'remove_general_from_pool':
          if (ev.generalId && !ss.removedGenerals.includes(ev.generalId)) {
            ss.removedGenerals.push(ev.generalId);
          }
          if (ev.debuffAtk) {
            ss.globalAtkMod += ev.debuffAtk;
            ss.pangtongReboundWave = this.wave + (ev.debuffWaves || 2);
          }
          break;
        case 'night_darkness':
          ss.nightDarkness = true;
          ss.specialAction = {
            id: 'light_torch',
            label: { zh: `点亮火把(${ev.torchCost || 20}糧)`, ja: `松明点灯(${ev.torchCost || 20}糧)` },
            cost: ev.torchCost || 20,
            torchAtkSpdBuff: ev.torchAtkSpdBuff || 0,
            used: false,
          };
          this._emit('story_action_ready', ss.specialAction);
          break;
        case 'unlock_hill_cells':
          for (const [c, r] of (this.chapter.mechanics?.hillCells || [])) {
            this.reclaimedCells.add(`${c},${r}`);
            ss.hillCells.push(`${c},${r}`);
          }
          break;
        case 'hill_water_cut':
          ss.hillWaterCut = true;
          if (ev.midBossId) {
            this.spawnQueue.push({ time: totalWaveDuration * 0.45, type: 'midboss', bossId: ev.midBossId, routeIdx: 0, role: 'midboss' });
          }
          break;
        case 'morale_collapse': {
          const lowTroops = [];
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              const t = this.board[r][c];
              if (t && t.kind === 'troop' && t.level <= 2) lowTroops.push({ c, r });
            }
          }
          if (lowTroops.length > 0) {
            const p = this.rng.pick(lowTroops);
            this.board[p.r][p.c] = null;
            this.refreshFormations(true);
          }
          break;
        }
        case 'huangzhong_last_stand':
          ss.generalAtkBonus.huangzhong = (ss.generalAtkBonus.huangzhong || 0) + 0.5;
          ss.huangzhongExpireWave = ev.endWave || 12;
          break;
        case 'enable_camp_fire':
          ss.campFireActive = true;
          break;
        case 'enable_flood_back':
          ss.floodBackActive = true;
          break;
        case 'enable_temple_fire':
          ss.templeFireActive = true;
          break;
        case 'weiyan_lamp_check':
          if (this.hp >= this.maxHp) {
            ss.specialAction = { id: 'guard_lamp', label: { zh: '护灯(拦魏延)', ja: '七星灯守護' }, cost: 0, used: false };
            this._emit('story_action_ready', ss.specialAction);
          }
          break;
        case 'cannon_volley_unlock':
          ss.cannonVolley = true;
          if (ev.foodDelta) this.food += ev.foodDelta > 0 ? Math.max(5, Math.round(ev.foodDelta * 0.65)) : ev.foodDelta;
          break;
        case 'cannon_bow_duel_buff':
          ss.cannonBowDuel = true;
          break;
        case 'mud_rain':
          ss.globalAtkSpdMod += ev.atkSpdPenalty || -0.1;
          break;
        case 'enemy_count_up':
          ss.enemyCountMult += ev.mult || 0.2;
          break;
        case 'enemy_hp_debuff':
          ss.enemyHpMult = Math.max(0.5, ss.enemyHpMult - (ev.amount || 0.15));
          break;
        case 'enemy_hp_buff':
          ss.enemyHpMult += ev.amount || 0.1;
          break;
        case 'enemy_speed_buff':
          ss.enemySpeedMult += ev.mult || 0.25;
          break;
        case 'gourd_flank':
          if (ss.siegeGate.active) ss.siegeGate.gourdFlank = true;
          break;
        case 'azai_betrayal':
          ss.doubleTopSpawn = true;
          break;
        case 'nobunaga_retreat_rearguard':
          ss.removedGenerals.push('nobunaga');
          ss.generalAtkBonus.hideyoshi = (ss.generalAtkBonus.hideyoshi || 0) + 0.5;
          break;
        case 'ieyasu_flank':
          ss.enemyHpMult = Math.max(0.6, ss.enemyHpMult - 0.2);
          break;
        case 'stop_enemy_heal':
          ss.stopEnemyHeal = true;
          break;
        case 'ironclad_cells':
          ss.ironcladCells = (ev.cells || []).map(([c, r]) => `${c},${r}`);
          break;
        case 'narrow_pass_spear_buff':
          ss.narrowPassSpearBonus = ev.bonus || 0.5;
          break;
        case 'clear_one_lane':
          for (const e of this.enemies) {
            if (e.routeIdx === 0 && e.type !== 'boss' && e.type !== 'midboss') e.hp = 0;
          }
          break;
        case 'okehazama_storm':
          ss.generalAtkBonus.nobunaga = (ss.generalAtkBonus.nobunaga || 0) + 0.4;
          for (const e of this.enemies) { e.dodge = 0; }
          break;
        case 'toshiie_pardon':
          ss.toshiiePardoned = true;
          break;
        case 'ranmaru_last_stand':
          ss.generalAtkBonus.ranmaru = (ss.generalAtkBonus.ranmaru || 0) + 0.5;
          break;
      }
    }
  }

  triggerStoryAction() {
    const ss = this.storyState;
    if (!ss || !ss.specialAction || ss.specialAction.used) return false;
    const act = ss.specialAction;
    if (act.cost > 0 && this.food < act.cost) return false;
    if (act.cost > 0) this.food -= act.cost;
    act.used = true;

    if (act.id === 'lure_fire') {
      const mult = Math.max(0.4, (ss.lureCharge || 5) / 10);
      for (const e of [...this.enemies]) {
        if (!e.defected && e.hp > 0) {
          this._applyBurn(e, e.maxHp * 0.12 * mult, 6);
          this._applyDamage(e, e.maxHp * 0.25 * mult, { isUlt: true });
        }
      }
    } else if (act.id === 'empty_camp') {
      for (const e of this.enemies) this._applySlow(e, 0.5, 8);
      ss.globalAtkMod += 1.0;
      ss.globalAtkTimer = 8;
    } else if (act.id === 'empty_camp_paid') {
      for (const e of this.enemies) this._applyStun(e, 6);
    } else if (act.id === 'light_torch') {
      ss.nightDarkness = false;
      if (act.torchAtkSpdBuff) {
        ss.globalAtkSpdMod += act.torchAtkSpdBuff;
        ss.globalAtkSpdTimer = 20;
      }
    } else if (act.id === 'nobunaga_roar') {
      for (const e of this.enemies) {
        this._applyStun(e, 3);
        e.dmgRed = Math.min(0, e.dmgRed);
      }
    } else if (act.id === 'guard_lamp') {
      ss.sevenStarLamp.weiyanBlocked = true;
    }
    this._emit('story_action_used', { id: act.id });
    this.saveProgress();
    return true;
  }

  _updateStoryMode(dt) {
    const ss = this.storyState;
    if (!ss) return;

    if (ss.globalAtkTimer > 0) {
      ss.globalAtkTimer = Math.max(0, ss.globalAtkTimer - dt);
      if (ss.globalAtkTimer === 0) ss.globalAtkMod = 0;
    }
    if (ss.globalAtkSpdTimer > 0) {
      ss.globalAtkSpdTimer = Math.max(0, ss.globalAtkSpdTimer - dt);
      if (ss.globalAtkSpdTimer === 0) ss.globalAtkSpdMod = 0;
    }

    // Update 1.5s red telegraphs
    for (let i = ss.telegraphs.length - 1; i >= 0; i--) {
      const tg = ss.telegraphs[i];
      tg.remaining -= dt;
      if (tg.remaining <= 0) {
        this._executeBossSkill(tg);
        ss.telegraphs.splice(i, 1);
      }
    }

    // Escort convoy movement along route 0
    if (ss.convoy.active && !ss.convoy.arrived && this.routeDatas[0]) {
      const rData = this.routeDatas[0];
      if (ss.convoy.invulnTimer > 0) ss.convoy.invulnTimer = Math.max(0, ss.convoy.invulnTimer - dt);
      const convoySpeed = rData.totalLen / Math.max(60, this.maxWaves * 12);
      ss.convoy.dist = Math.min(rData.totalLen, ss.convoy.dist + convoySpeed * dt);
      const pos = sampleRoute(rData, ss.convoy.dist);
      ss.convoy.x = pos.x;
      ss.convoy.y = pos.y;
      if (ss.convoy.dist >= rData.totalLen) ss.convoy.arrived = true;

      if (ss.convoy.invulnTimer <= 0 && !ss.convoy.arrived) {
        for (const e of this.enemies) {
          if (e.defected || e.hp <= 0 || e.convoyHit) continue;
          if (dist(e.x, e.y, ss.convoy.x, ss.convoy.y) <= 0.48) {
            e.convoyHit = true;
            ss.convoy.invulnTimer = 2.0;
            this._knockback(e, 1.5);
            ss.convoy.hp = Math.max(0, ss.convoy.hp - 1);
            this.hp = ss.convoy.hp;
            this.tookDamage = true;
            this._emit('hq_damage', { hp: this.hp, maxHp: this.maxHp });
            if (this.hp <= 0) {
              this._finishBattle('lose');
              return;
            }
            break;
          }
        }
      }
    }

    // Periodic environmental hazards (arrow rain / camp fire / flood / temple fire)
    if (ss.arrowRainActive) {
      ss.arrowRainTimer += dt;
      if (ss.arrowRainTimer >= 6) {
        ss.arrowRainTimer -= 6;
        this._stunRandomOccupiedCells(2, 2);
      }
    }
    if (ss.campFireActive) {
      ss.campFireTimer += dt;
      if (ss.campFireTimer >= 8) {
        ss.campFireTimer -= 8;
        this._stunRandomOccupiedCells(1, 3);
      }
    }
    if (ss.floodBackActive) {
      ss.floodBackTimer += dt;
      if (ss.floodBackTimer >= 8) {
        ss.floodBackTimer -= 8;
        this._stunRandomOccupiedCells(1, 4);
      }
    }
    if (ss.templeFireActive) {
      ss.templeFireTimer += dt;
      if (ss.templeFireTimer >= 10) {
        ss.templeFireTimer -= 10;
        this._stunRandomOccupiedCells(1, 3);
      }
    }
  }

  _stunRandomOccupiedCells(count, duration) {
    const occ = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (this.board[r][c]) occ.push({ c, r });
      }
    }
    for (let i = 0; i < count && occ.length > 0; i++) {
      const idx = Math.floor(this.rng.next() * occ.length);
      const p = occ.splice(idx, 1)[0];
      this.gimmick.fogCells.push({ c: p.c, r: p.r, remaining: duration, isLightning: true });
    }
  }

  _damageSiegeGate(dmg) {
    const sg = this.storyState?.siegeGate;
    if (!sg || !sg.active || !sg.vulnerable || sg.destroyed) return;
    const mult = sg.gourdFlank ? 2 : 1;
    sg.hp = Math.max(0, sg.hp - dmg * mult);
    if (sg.hp <= 0) {
      sg.destroyed = true;
      this._emit('siege_gate_broken', {});
    }
  }

  _updateGimmicks(dt) {
    // Yellow Turban fog: every 16s cover 2 occupied cells for 6s
    if (this.map.gimmick === 'fog') {
      for (const fc of this.gimmick.fogCells) fc.remaining -= dt;
      this.gimmick.fogCells = this.gimmick.fogCells.filter(fc => fc.remaining > 0);
      this.gimmick.fogTimer += dt;
      if (this.gimmick.fogTimer >= 16) {
        this.gimmick.fogTimer -= 16;
        const occupied = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occupied.push({ c, r });
          }
        }
        for (let k = 0; k < 2 && occupied.length > 0; k++) {
          const idx = Math.floor(this.rng.next() * occupied.length);
          const pick = occupied.splice(idx, 1)[0];
          this.gimmick.fogCells.push({ c: pick.c, r: pick.r, remaining: 6 });
        }
        this._emit('fog', { cells: this.gimmick.fogCells });
      }
    }

    // Chibi SE wind: 30s cycle, last 8s active (22..30)
    if (this.map.gimmick === 'wind') {
      const prevWind = this._isWindActive();
      this.gimmick.windCycle = (this.gimmick.windCycle + dt) % 30;
      const nowWind = this._isWindActive();
      if (!prevWind && nowWind) this._emit('wind_start', {});
    }

    // Okehazama heavy rain: 30s cycle, first 15s active (0..15)
    if (this.map.gimmick === 'rain') {
      this.gimmick.rainCycle = (this.gimmick.rainCycle + dt) % 30;
    }

    // Sekigahara morning mist
    if (this.map.gimmick === 'mist' && this.gimmick.mistTimer > 0) {
      this.gimmick.mistTimer = Math.max(0, this.gimmick.mistTimer - dt);
    }

    // Boss lightning warnings
    for (let i = this.pendingLightning.length - 1; i >= 0; i--) {
      const pl = this.pendingLightning[i];
      pl.timer -= dt;
      if (pl.timer <= 0) {
        this.gimmick.fogCells.push({ c: pl.c, r: pl.r, remaining: pl.stunDur, isLightning: true });
        this._emit('lightning_hit', { c: pl.c, r: pl.r });
        this.pendingLightning.splice(i, 1);
      }
    }

    // Mitsunari global block shield warn
    if (this.pendingGlobalShield) {
      this.pendingGlobalShield.timer -= dt;
      if (this.pendingGlobalShield.timer <= 0) {
        for (const e of this.enemies) {
          if (!e.defected) e.block += 4;
        }
        this._emit('global_shield', {});
        this.pendingGlobalShield = null;
      }
    }

    // Katsuyori charge warn
    if (this.pendingCharge) {
      this.pendingCharge.timer -= dt;
      if (this.pendingCharge.timer <= 0) {
        const boss = this.enemies.find(e => e.id === this.pendingCharge.bossEnemyId);
        if (boss) boss.chargeTimer = 2.0;
        this.pendingCharge = null;
      }
    }
  }

  _isWindActive() {
    return this.map.gimmick === 'wind' && this.gimmick.windCycle >= 22;
  }

  _isRainActive() {
    return this.map.gimmick === 'rain' && this.gimmick.rainCycle < 15;
  }

  _isMistActive() {
    return this.map.gimmick === 'mist' && this.gimmick.mistTimer > 0;
  }

  _isCellDisabled(c, r, formedGeneral = null) {
    // Tadakatsu immune to lightning/fog/stun
    if (formedGeneral && formedGeneral.generalId === 'tadakatsu') return false;
    return this.gimmick.fogCells.some(fc => fc.c === c && fc.r === r && fc.remaining > 0);
  }

  // ---------- Shingen Wind/Forest/Fire/Mountain ----------

  _getShingenElements() {
    if (this.shingenBingfaTimer > 0) {
      return { wind: true, forest: true, fire: true, mountain: true };
    }
    const idx = (this.wave - 1) % 4;
    return {
      wind: idx === 0,
      forest: idx === 1,
      fire: idx === 2,
      mountain: idx === 3,
    };
  }

  // ---------- Unit Stat Computation ----------

  _getUnitStats(formed) {
    const gen = GENERAL_MAP[formed.generalId];
    const st = this.unitStates[formed.key] || {};
    const lv = formed.level || 1;
    const troopSpec = CONSTANTS.TROOPS[gen.troop];
    const weapon = getGeneralEquippedWeapon(this.metaSave, gen.id);
    const wStats = getWeaponStats(weapon, gen.id);
    const shingenEl = this.hasGeneralOnBoard('shingen') ? this._getShingenElements() : {};

    // Attack % additives
    let atkBonus = 0;
    atkBonus += wStats.atkPct;
    if (formed.heritage && !gen.isMain) atkBonus += CONSTANTS.HERITAGE_JUNIOR_ATK;

    // Liu Bei passive: adjacent other generals +15% (+exclusive aura)
    for (const other of this.formedGenerals) {
      if (other.generalId === 'liubei' && areGeneralsAdjacent(formed, other)) {
        const lbWeapon = getGeneralEquippedWeapon(this.metaSave, 'liubei');
        const lbStats = getWeaponStats(lbWeapon, 'liubei');
        atkBonus += 0.15 + (lbStats.extraAura || 0);
      }
    }
    if (gen.id === 'huangzhong') atkBonus += 0.03 * (st.wavesSurvived || 0);
    if (gen.id === 'simayi') atkBonus += 0.04 * (st.wavesSurvived || 0);
    if (gen.id === 'nobunaga') {
      atkBonus += Math.min(0.50, 0.01 * (st.kills || 0));
      if (this._isRainActive()) atkBonus += 0.30;
    }
    if (gen.id === 'shingen' && shingenEl.fire) atkBonus += 0.30;
    if (this.hasGeneralOnBoard('ieyasu') && this.tookDamage) atkBonus += 0.10;
    if (this.liubeiUltTimer > 0) atkBonus += this.liubeiUltAtkBonus;

    // Bonds
    if (this.hasBond('taoyuan')) atkBonus += 0.28;
    if (this.hasBond('three_unifiers')) atkBonus += 0.28;
    if (this.hasBond('young_lords') && !gen.isMain) atkBonus += 0.32;
    if (this.hasBond('demon_tiger') && gen.id === 'nobunaga') atkBonus += 0.50;

    const baseAtk = troopSpec.atk * CONSTANTS.GENERAL_POWER_BASE_MULT * (gen.power / 100) * Math.pow(CONSTANTS.GENERAL_ATK_PER_LEVEL, lv - 1);
    const atk = baseAtk * (1 + atkBonus);

    // Attack Speed % additives (solo capped at +60% above base; bonds break past cap)
    let soloSpdBonus = 0;
    soloSpdBonus += wStats.spd;
    soloSpdBonus += 0.15 * this.kits.drumStacks;
    if (this.liubeiUltTimer > 0) soloSpdBonus += 0.50;
    if (gen.id === 'zhangfei') soloSpdBonus += Math.min(0.50, 0.05 * (st.zhangfeiStacks || 0));
    if (gen.id === 'shingen' && shingenEl.wind) soloSpdBonus += 0.30;
    if (gen.id === 'nobuyuki' && this.tookDamage) soloSpdBonus += 0.30;
    if (gen.id === 'toyohisa' && this.hp === 1) soloSpdBonus += 1.00;

    let bondSpdBonus = 0;
    if (this.hasBond('taoyuan')) bondSpdBonus += 0.15;
    if (this.hasBond('three_unifiers')) bondSpdBonus += 0.15;
    if (this.hasBond('tiger_sons') && (gen.id === 'guanping' || gen.id === 'zhangbao')) bondSpdBonus += 0.28;
    if (this.hasBond('kawanakajima') && (gen.id === 'shingen' || gen.id === 'kenshin')) bondSpdBonus += 0.40;
    if (this.hasBond('demon_tiger') && gen.id === 'shingen') bondSpdBonus -= 0.15;
    if (this.hasBond('xin_banner')) bondSpdBonus += 0.22;

    const lvSpd = CONSTANTS.GENERAL_BASE_ATK_SPEED * (1 + CONSTANTS.GENERAL_ATK_SPEED_PER_LV * (lv - 1));
    const cappedSoloSpd = Math.min(
      CONSTANTS.GENERAL_BASE_ATK_SPEED * (1 + CONSTANTS.MAX_SINGLE_ATK_SPEED_BONUS),
      lvSpd * (1 + Math.max(CONSTANTS.MIN_ATTACK_SPEED_MOD, soloSpdBonus))
    );
    const interval = 1 / Math.max(0.15, cappedSoloSpd * (1 + bondSpdBonus));

    // Range
    let range = gen.range + wStats.range;
    if (gen.id === 'shingen' && shingenEl.forest) range += 1;
    if (gen.troop === 'bow' && this._isRainActive()) range -= 1;
    if (this._isMistActive()) range -= 1;
    range = Math.max(1, range);

    // Crit
    let crit = CONSTANTS.BASE_CRIT_CHANCE + wStats.crit;
    if (gen.id === 'kenshin') crit += 0.20;
    if (gen.id === 'kagekatsu') crit += 0.10;
    for (const other of this.formedGenerals) {
      if (other.generalId === 'kagetsuna' && areGeneralsAdjacent(formed, other)) crit += 0.10;
    }

    // Ult Max CD
    let ultMaxCd = gen.ultCd - (lv - 1) - (wStats.ultCdRed || 0);
    if (gen.isMain && formed.heritage) ultMaxCd -= CONSTANTS.HERITAGE_MAIN_CD_RED;
    if (this.hasBond('five_tigers') && ['guanyu', 'zhangfei', 'zhaoyun', 'huangzhong', 'machao'].includes(gen.id)) {
      ultMaxCd -= 2;
    }
    if (this.hasBond('wolong_zhonghu') && (gen.id === 'zhugeliang' || gen.id === 'simayi')) {
      ultMaxCd -= 3;
    }
    ultMaxCd = ultMaxCd * Math.pow(0.85, this.kits.galeStacks);
    if (this.hasBond('entrust') && this.hp === 1 && (gen.id === 'yukimura' || gen.id === 'masamune')) {
      ultMaxCd *= 0.5;
    }
    ultMaxCd = Math.max(CONSTANTS.ULT_MIN_CD, ultMaxCd);

    const hasFamed = !!(weapon && weapon.quality === 'famed' && weapon.templateId === gen.famedWeaponId);

    return {
      atk,
      interval,
      range,
      crit,
      ultMaxCd,
      hasFamed,
      weapon,
      exclusiveActive: wStats.exclusiveActive,
      burnMult: wStats.burnMult,
    };
  }

  _getTroopStats(tile, c, r) {
    const spec = CONSTANTS.TROOPS[tile.troopType];
    let atk = spec.atk * Math.pow(CONSTANTS.ATTACK_PER_LEVEL, tile.level - 1);
    let atkBonus = 0.25 * this.kits.whetstoneStacks;
    if (this.liubeiUltTimer > 0) atkBonus += this.liubeiUltAtkBonus;
    if (this.hasBond('taoyuan')) atkBonus += 0.20;
    if (this.hasBond('three_unifiers')) atkBonus += 0.20;
    if (this.hasGeneralOnBoard('ieyasu') && this.tookDamage) atkBonus += 0.10;
    atk *= (1 + atkBonus);

    let spdBonus = 0.15 * this.kits.drumStacks;
    if (this.liubeiUltTimer > 0) spdBonus += 0.50;
    if (this.hasBond('xin_banner')) spdBonus += 0.15;
    spdBonus = Math.max(CONSTANTS.MIN_ATTACK_SPEED_MOD, spdBonus);
    const interval = spec.interval / (1 + spdBonus);

    let range = spec.range;
    if (tile.troopType === 'bow' && this._isRainActive()) range -= 1;
    if (this._isMistActive()) range -= 1;
    range = Math.max(1, range);

    return { atk, interval, range, crit: CONSTANTS.BASE_CRIT_CHANCE, spec };
  }

  _distToUnit(unitCells, ex, ey) {
    let minD = Infinity;
    let closestCell = unitCells[0];
    for (const [c, r] of unitCells) {
      const d = dist(c + 0.5, r + 0.5, ex, ey);
      if (d < minD) {
        minD = d;
        closestCell = [c, r];
      }
    }
    return { dist: minD, cx: closestCell[0] + 0.5, cy: closestCell[1] + 0.5 };
  }

  _selectTarget(unitCells, range, preferredId = null) {
    const valid = [];
    for (const e of this.enemies) {
      if (e.defected || e.hp <= 0) continue;
      const dInfo = this._distToUnit(unitCells, e.x, e.y);
      if (dInfo.dist <= range) {
        valid.push({ enemy: e, dInfo });
      }
    }
    if (valid.length === 0) return null;
    if (preferredId) {
      const pref = valid.find(v => v.enemy.id === preferredId);
      if (pref) return pref;
    }
    // Furthest along the road (highest route progress ratio / remaining distance lowest)
    valid.sort((a, b) => {
      const rA = a.enemy.dist / (this.routeDatas[a.enemy.routeIdx]?.totalLen || 1);
      const rB = b.enemy.dist / (this.routeDatas[b.enemy.routeIdx]?.totalLen || 1);
      return rB - rA;
    });
    return valid[0];
  }

  _updateUnits(dt) {
    const formedCellSet = new Set();
    for (const f of this.formedGenerals) {
      for (const [c, r] of f.cells) formedCellSet.add(`${c},${r}`);
    }

    // 1. Update Formed Generals
    for (const f of this.formedGenerals) {
      const gen = GENERAL_MAP[f.generalId];
      const st = this.unitStates[f.key];
      const stats = this._getUnitStats(f);
      f.ultMaxCd = stats.ultMaxCd;
      f.hasFamed = stats.hasFamed;

      // Ult CD ticks even when stunned/fogged (Section 5.3)
      if (st.ultCd > 0) {
        st.ultCd = Math.max(0, st.ultCd - dt);
      }

      // Check auto-release ult
      const ultEnabled = gen.isMain || f.level >= CONSTANTS.MAX_LEVEL;
      if (ultEnabled && st.ultCd <= 0 && this.metaSave.settings.ultMode === 'auto') {
        const canReleaseNoEnemy = gen.id === 'liubei' || gen.id === 'ieyasu';
        const hasHostile = this.enemies.some(e => !e.defected && e.hp > 0);
        const ieyasuBlocked = gen.id === 'ieyasu' && this.ieyasuUsedThisWave;
        if (!ieyasuBlocked && (hasHostile || canReleaseNoEnemy)) {
          this.triggerUlt(f.key);
        }
      }

      // Check if any cell is disabled (fog / lightning)
      const disabled = f.cells.some(([c, r]) => this._isCellDisabled(c, r, f));
      if (disabled) continue;

      if (gen.id === 'zhangfei') {
        st.zhangfeiIdle += dt;
        if (st.zhangfeiIdle >= 2.0) st.zhangfeiStacks = 0;
      }

      if (st.atkAnimTimer > 0) {
        st.atkAnimTimer = Math.max(0, st.atkAnimTimer - dt);
      }

      st.atkTimer -= dt;
      if (st.atkTimer <= 0) {
        const pref = gen.id === 'masamune' ? st.masamuneTarget : null;
        const targetInfo = this._selectTarget(f.cells, stats.range, pref);
        if (targetInfo) {
          st.atkTimer = stats.interval;
          st.atkAnimDur = Math.min(0.32, stats.interval * 0.65);
          st.atkAnimTimer = st.atkAnimDur;
          st.atkAngle = Math.atan2(targetInfo.enemy.y - targetInfo.dInfo.cy, targetInfo.enemy.x - targetInfo.dInfo.cx);
          this._performGeneralAttack(f, stats, targetInfo.enemy, targetInfo.dInfo);
        } else if (this.map.gimmick === 'wuchao' && !this.gimmick.wuchaoBurnt) {
          // Attack Wuchao if in range and no enemies
          const [wc, wr] = this.map.wuchaoPos;
          const dInfo = this._distToUnit(f.cells, wc + 0.5, wr + 0.5);
          if (dInfo.dist <= stats.range) {
            st.atkTimer = stats.interval;
            st.atkAnimDur = Math.min(0.32, stats.interval * 0.65);
            st.atkAnimTimer = st.atkAnimDur;
            st.atkAngle = Math.atan2(wr + 0.5 - dInfo.cy, wc + 0.5 - dInfo.cx);
            this._attackWuchao(gen, stats.atk, dInfo);
          } else {
            st.atkTimer = 0;
          }
        } else if (this.storyState?.siegeGate?.active && this.storyState.siegeGate.vulnerable && !this.storyState.siegeGate.destroyed) {
          const sg = this.storyState.siegeGate;
          const dInfo = this._distToUnit(f.cells, sg.x, sg.y);
          if (dInfo.dist <= stats.range + 0.5) {
            st.atkTimer = stats.interval;
            st.atkAnimDur = Math.min(0.32, stats.interval * 0.65);
            st.atkAnimTimer = st.atkAnimDur;
            st.atkAngle = Math.atan2(sg.y - dInfo.cy, sg.x - dInfo.cx);
            this._damageSiegeGate(stats.atk);
          } else {
            st.atkTimer = 0;
          }
        } else {
          st.atkTimer = 0;
        }
      }
    }

    // 2. Update Standalone Troop Tiles
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (formedCellSet.has(`${c},${r}`)) continue;
        const tile = this.board[r][c];
        if (!tile || tile.kind !== 'troop') continue;
        const key = `${c},${r}`;
        if (this.troopAnimStates[key]?.timer > 0) {
          this.troopAnimStates[key].timer = Math.max(0, this.troopAnimStates[key].timer - dt);
        }
        if (this._isCellDisabled(c, r, null)) continue;

        let timer = (this.troopAtkTimers[key] || 0) - dt;
        if (timer <= 0) {
          const tStats = this._getTroopStats(tile, c, r);
          const targetInfo = this._selectTarget([[c, r]], tStats.range, null);
          if (targetInfo) {
            timer = tStats.interval;
            const animDur = Math.min(0.34, tStats.interval * 0.65);
            this.troopAnimStates[key] = {
              timer: animDur,
              dur: animDur,
              angle: Math.atan2(targetInfo.enemy.y - (r + 0.5), targetInfo.enemy.x - (c + 0.5)),
            };
            this._performTroopAttack(tile, c, r, tStats, targetInfo.enemy);
          } else if (this.map.gimmick === 'wuchao' && !this.gimmick.wuchaoBurnt) {
            const [wc, wr] = this.map.wuchaoPos;
            const d = dist(c + 0.5, r + 0.5, wc + 0.5, wr + 0.5);
            if (d <= tStats.range) {
              timer = tStats.interval;
              const animDur = Math.min(0.34, tStats.interval * 0.65);
              this.troopAnimStates[key] = {
                timer: animDur,
                dur: animDur,
                angle: Math.atan2(wr - r, wc - c),
              };
              this._attackWuchao({ troop: tile.troopType, id: null }, tStats.atk, { cx: c + 0.5, cy: r + 0.5 });
            } else {
              timer = 0;
            }
          } else if (this.storyState?.siegeGate?.active && this.storyState.siegeGate.vulnerable && !this.storyState.siegeGate.destroyed) {
            const sg = this.storyState.siegeGate;
            const d = dist(c + 0.5, r + 0.5, sg.x, sg.y);
            if (d <= tStats.range + 0.5) {
              timer = tStats.interval;
              const animDur = Math.min(0.34, tStats.interval * 0.65);
              this.troopAnimStates[key] = {
                timer: animDur, dur: animDur,
                angle: Math.atan2(sg.y - (r + 0.5), sg.x - (c + 0.5)),
              };
              this._damageSiegeGate(tStats.atk);
            } else {
              timer = 0;
            }
          } else {
            timer = 0;
          }
        }
        this.troopAtkTimers[key] = timer;
      }
    }
  }

  _attackWuchao(unitOrTroop, atk, dInfo) {
    let dmg = atk;
    if (unitOrTroop.troop === 'cannon' || unitOrTroop.id === 'zhouyu' || unitOrTroop.id === 'zhugezhan') {
      dmg *= 2;
    }
    this.gimmick.wuchaoHp = Math.max(0, this.gimmick.wuchaoHp - dmg);
    const [wc, wr] = this.map.wuchaoPos;
    this._emit('attack_wuchao', { fromX: dInfo.cx, fromY: dInfo.cy, x: wc + 0.5, y: wr + 0.5, dmg: Math.round(dmg) });
    if (this.gimmick.wuchaoHp <= 0 && !this.gimmick.wuchaoBurnt) {
      this.gimmick.wuchaoBurnt = true;
      this._emit('wuchao_burnt', {});
    }
  }

  _performTroopAttack(tile, c, r, stats, target) {
    const cx = c + 0.5;
    const cy = r + 0.5;
    const isCrit = this.rng.next() < stats.crit;
    const dmg = stats.atk * (isCrit ? CONSTANTS.CRIT_MULT : 1);

    if (tile.troopType === 'blade') {
      this._applyDamage(target, dmg, { isCrit, isNormal: true, sourceGeneralId: null });
      this._emit('atk_fx', { kind: 'blade', fromX: cx, fromY: cy, toX: target.x, toY: target.y, level: tile.level, isCrit });
    } else if (tile.troopType === 'spear') {
      const ang = Math.atan2(target.y - cy, target.x - cx);
      const ex = cx + Math.cos(ang) * stats.range;
      const ey = cy + Math.sin(ang) * stats.range;
      for (const e of [...this.enemies]) {
        if (e.defected || e.hp <= 0) continue;
        if (pointToSegmentDist(e.x, e.y, cx, cy, ex, ey) <= CONSTANTS.TROOPS.spear.lineHalfWidth) {
          this._applyDamage(e, dmg, { isCrit, isNormal: true, sourceGeneralId: null });
        }
      }
      this._emit('atk_fx', { kind: 'spear', fromX: cx, fromY: cy, toX: ex, toY: ey, level: tile.level, isCrit });
    } else if (tile.troopType === 'bow') {
      this.projectiles.push({
        kind: 'bow', x: cx, y: cy, targetId: target.id, toX: target.x, toY: target.y,
        speed: CONSTANTS.TROOPS.bow.projSpeed, dmg, isCrit, level: tile.level, sourceKey: null,
      });
    } else if (tile.troopType === 'cannon') {
      this.projectiles.push({
        kind: 'cannon', x: cx, y: cy, startX: cx, startY: cy, toX: target.x, toY: target.y,
        progress: 0, duration: 0.28, aoeRadius: 1.0, dmg, isCrit, level: tile.level, sourceKey: null,
      });
    }
  }

  _performGeneralAttack(formed, stats, target, dInfo) {
    const gen = GENERAL_MAP[formed.generalId];
    const st = this.unitStates[formed.key];
    const cx = dInfo.cx;
    const cy = dInfo.cy;

    // Update attack state stacks
    if (gen.id === 'zhangfei') {
      st.zhangfeiIdle = 0;
      st.zhangfeiStacks = Math.min(10, (st.zhangfeiStacks || 0) + 1);
    }
    if (gen.id === 'masamune') {
      if (st.masamuneTarget === target.id) {
        st.masamuneStacks = Math.min(8, (st.masamuneStacks || 0) + 1);
      } else {
        st.masamuneTarget = target.id;
        st.masamuneStacks = 0;
      }
    }
    if (gen.id === 'guanping') {
      st.guanpingHits = (st.guanpingHits || 0) + 1;
      if (st.guanpingHits >= 5) {
        st.guanpingHits = 0;
        const centerX = formed.cells.reduce((s, p) => s + p[0] + 0.5, 0) / formed.cells.length;
        const centerY = formed.cells.reduce((s, p) => s + p[1] + 0.5, 0) / formed.cells.length;
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && dist(centerX, centerY, e.x, e.y) <= 1.6) {
            this._applyDamage(e, stats.atk, { isNormal: true, sourceKey: formed.key, sourceGeneralId: gen.id });
          }
        }
        this._emit('junior_proc', { generalId: 'guanping', x: centerX, y: centerY });
      }
    }

    const isCrit = this.rng.next() < stats.crit;
    const critMult = isCrit ? CONSTANTS.CRIT_MULT : 1;
    const baseDmg = stats.atk * critMult;

    const computeTargetMult = (e) => {
      let m = 1.0;
      if (gen.id === 'guanyu' && e.type === 'boss') m *= 1.3;
      if (gen.id === 'zhaoyun' && this.hp === 1) m *= 2.0;
      if (gen.id === 'yukimura') {
        const rLen = this.routeDatas[e.routeIdx]?.totalLen || 1;
        m *= (1 + 0.6 * Math.min(1, e.dist / rLen));
      }
      if (gen.id === 'masamune' && st.masamuneTarget === e.id) {
        m *= (1 + 0.1 * (st.masamuneStacks || 0));
      }
      if (gen.id === 'huangxu' && dist(cx, cy, e.x, e.y) > 2.5) m *= 1.2;
      if (gen.id === 'madai' && (e.type === 'elite' || e.role === 'guard' || e.type === 'boss')) m *= 1.2;
      if (gen.id === 'huanggai' && e.burnTimer > 0) m *= 1.3;
      if (gen.id === 'kiyomasa' && e.type === 'cav') m *= 1.3;
      if (gen.id === 'naomasa' && !st.firstHitEnemies[e.id]) {
        st.firstHitEnemies[e.id] = true;
        m *= 2.0;
        this._emit('junior_proc', { generalId: 'naomasa', x: e.x, y: e.y });
      }
      if (this.hasBond('changban') && gen.id === 'zhaoyun' && e.stunTimer > 0) m *= 1.5;
      if (this.hasBond('wushen') && (gen.id === 'guanyu' || gen.id === 'kenshin') && e.type === 'boss') m *= 1.25;
      // 10 Story Generals Passives
      if (gen.id === 'weiyan') {
        const nearby = this.enemies.some(o => o.id !== e.id && !o.defected && o.hp > 0 && dist(e.x, e.y, o.x, o.y) <= 1.5);
        if (!nearby) m *= 1.3;
      }
      if (gen.id === 'jiangwei' && this.hasGeneralOnBoard('zhugeliang')) m *= 1.2;
      if (gen.id === 'pangtong') {
        const crowd = this.enemies.filter(o => !o.defected && o.hp > 0 && dist(e.x, e.y, o.x, o.y) <= 1.5).length;
        if (crowd >= 2) m *= 1.25;
      }
      if (gen.id === 'katsuie' && this.hp < this.maxHp) m *= 1.3;
      if ((gen.id === 'toshiie' || gen.id === 'zhangliao') && (e.type === 'boss' || e.type === 'midboss' || e.type === 'elite')) {
        m *= (gen.id === 'toshiie' ? 1.25 : 1.2);
      }
      if (gen.id === 'yoshitaka' && this.mapId === '03_sekiheki') m *= 1.25;
      if (gen.id === 'kazumasu' && e.hp < e.maxHp * 0.5) m *= 1.3;
      if (this.storyState) {
        if (this.storyState.globalAtkMod) m *= Math.max(0.2, 1 + this.storyState.globalAtkMod);
        if (this.storyState.generalAtkBonus[gen.id]) m *= (1 + this.storyState.generalAtkBonus[gen.id]);
        if (this.storyState.narrowPassSpearBonus && gen.troop === 'spear') m *= (1 + this.storyState.narrowPassSpearBonus);
        if (e.isStoryBoss && e.bossId && STORY_BOSSES[e.bossId]?.weakToGeneral?.id === gen.id) {
          m *= STORY_BOSSES[e.bossId].weakToGeneral.mult;
        }
      }
      return m;
    };

    const fxColor = gen.colors[0];

    if (gen.troop === 'blade') {
      const dmg = baseDmg * computeTargetMult(target);
      this._applyDamage(target, dmg, {
        isCrit, isNormal: true, sourceKey: formed.key, sourceGeneralId: gen.id,
        ignoreBlock: gen.id === 'machao',
      });
      this._emit('atk_fx', {
        kind: 'blade', fromX: cx, fromY: cy, toX: target.x, toY: target.y,
        level: formed.level, isCrit, color: fxColor, famed: stats.hasFamed,
      });
    } else if (gen.troop === 'spear') {
      const ang = Math.atan2(target.y - cy, target.x - cx);
      const ex = cx + Math.cos(ang) * stats.range;
      const ey = cy + Math.sin(ang) * stats.range;
      for (const e of [...this.enemies]) {
        if (e.defected || e.hp <= 0) continue;
        if (pointToSegmentDist(e.x, e.y, cx, cy, ex, ey) <= CONSTANTS.TROOPS.spear.lineHalfWidth) {
          const dmg = baseDmg * computeTargetMult(e);
          this._applyDamage(e, dmg, {
            isCrit, isNormal: true, sourceKey: formed.key, sourceGeneralId: gen.id,
            ignoreBlock: gen.id === 'machao',
          });
        }
      }
      this._emit('atk_fx', {
        kind: 'spear', fromX: cx, fromY: cy, toX: ex, toY: ey,
        level: formed.level, isCrit, color: fxColor, famed: stats.hasFamed,
      });
    } else if (gen.troop === 'bow') {
      const dmg = baseDmg * computeTargetMult(target);
      this.projectiles.push({
        kind: gen.exclusiveAtk || 'bow',
        x: cx, y: cy, targetId: target.id, toX: target.x, toY: target.y,
        speed: CONSTANTS.TROOPS.bow.projSpeed, dmg, isCrit, level: formed.level,
        sourceKey: formed.key, sourceGeneralId: gen.id, color: fxColor, famed: stats.hasFamed,
      });
    } else if (gen.troop === 'cannon') {
      const aoeRadius = gen.id === 'nobutada' ? 1.5 : 1.0;
      const isInstantGun = gen.exclusiveAtk === 'matchlock' || gen.exclusiveAtk === 'twin_pistols';
      if (isInstantGun) {
        this._resolveCannonSplash(target.x, target.y, target.id, aoeRadius, baseDmg, computeTargetMult, isCrit, formed, stats);
        this._emit('atk_fx', {
          kind: gen.exclusiveAtk, fromX: cx, fromY: cy, toX: target.x, toY: target.y,
          level: formed.level, isCrit, color: fxColor, famed: stats.hasFamed, aoeRadius,
        });
      } else {
        this.projectiles.push({
          kind: 'cannon', x: cx, y: cy, startX: cx, startY: cy, toX: target.x, toY: target.y,
          progress: 0, duration: 0.28, aoeRadius, dmg: baseDmg, targetId: target.id,
          isCrit, level: formed.level, sourceKey: formed.key, sourceGeneralId: gen.id,
          color: fxColor, famed: stats.hasFamed,
        });
      }
    }
  }

  _resolveCannonSplash(x, y, primaryId, radius, baseDmg, multFn, isCrit, formed, stats) {
    for (const e of [...this.enemies]) {
      if (e.defected || e.hp <= 0) continue;
      const d = dist(x, y, e.x, e.y);
      if (d <= radius) {
        const ratio = e.id === primaryId ? 1.0 : CONSTANTS.TROOPS.cannon.aoeSplashRatio;
        const mult = multFn ? multFn(e) : 1.0;
        this._applyDamage(e, baseDmg * ratio * mult, {
          isCrit, isNormal: true,
          sourceKey: formed?.key || null,
          sourceGeneralId: formed?.generalId || null,
        });
      }
    }
  }

  _updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (p.kind === 'cannon') {
        p.progress += dt / p.duration;
        p.x = p.startX + (p.toX - p.startX) * Math.min(1, p.progress);
        p.y = p.startY + (p.toY - p.startY) * Math.min(1, p.progress);
        if (p.progress >= 1) {
          this._resolveCannonSplash(p.toX, p.toY, p.targetId, p.aoeRadius, p.dmg, null, p.isCrit,
            p.sourceGeneralId ? { key: p.sourceKey, generalId: p.sourceGeneralId } : null, null);
          this._emit('atk_fx', {
            kind: 'cannon_hit', x: p.toX, y: p.toY, radius: p.aoeRadius,
            level: p.level, isCrit: p.isCrit, color: p.color, famed: p.famed,
          });
          this.projectiles.splice(i, 1);
        }
      } else {
        const target = this.enemies.find(e => e.id === p.targetId && e.hp > 0);
        if (target) {
          p.toX = target.x;
          p.toY = target.y;
        }
        const dx = p.toX - p.x;
        const dy = p.toY - p.y;
        const d = Math.hypot(dx, dy);
        const stepD = p.speed * dt;
        if (d <= stepD || d < 0.05) {
          if (target) {
            this._applyDamage(target, p.dmg, {
              isCrit: p.isCrit, isNormal: true,
              sourceKey: p.sourceKey, sourceGeneralId: p.sourceGeneralId,
            });
          }
          this._emit('atk_fx', {
            kind: `${p.kind}_hit`, x: p.toX, y: p.toY,
            level: p.level, isCrit: p.isCrit, color: p.color, famed: p.famed,
          });
          this.projectiles.splice(i, 1);
        } else {
          p.x += (dx / d) * stepD;
          p.y += (dy / d) * stepD;
        }
      }
    }
  }

  // ---------- Damage, Status Effects & Kill Handling ----------

  _applyDamage(enemy, rawDmg, opts = {}) {
    if (!enemy || enemy.hp <= 0 || enemy.defected) return 0;

    // Normal attack block & dodge checks
    if (opts.isNormal) {
      if (enemy.dodge > 0 && this.rng.next() < enemy.dodge) {
        this._emit('dmg_text', { enemyId: enemy.id, x: enemy.x, y: enemy.y, kind: 'dodge' });
        return 0;
      }
      if (enemy.block > 0 && !opts.ignoreBlock) {
        enemy.block--;
        this._emit('dmg_text', { enemyId: enemy.id, x: enemy.x, y: enemy.y, kind: 'block' });
        return 0;
      }
    }

    // Yuan Shao guard DR
    let dmg = rawDmg;
    if (enemy.bossId === 'yuanshao') {
      const guardAlive = this.enemies.some(g => g.role === 'guard' && g.hp > 0);
      if (guardAlive) dmg *= 0.40;
    }
    if (enemy.dmgRed > 0) dmg *= (1 - enemy.dmgRed);
    if (enemy.vulnTimer > 0) dmg *= (1 + enemy.vulnPct);

    // On-hit general passives (normal attacks)
    const srcId = opts.sourceGeneralId;
    if (opts.isNormal && srcId) {
      if (srcId === 'tadamasa') {
        enemy.block = 0;
        enemy.shield = 0;
        this._emit('junior_proc', { generalId: 'tadamasa', x: enemy.x, y: enemy.y });
      }
      if (srcId === 'zhouyu' || srcId === 'zhugezhan') {
        const burnMult = srcId === 'zhouyu'
          ? (getWeaponStats(getGeneralEquippedWeapon(this.metaSave, 'zhouyu'), 'zhouyu').burnMult || 0)
          : 0;
        this._applyBurn(enemy, dmg * 0.30 * (1 + burnMult), 3);
      }
      if (srcId === 'zhangbao' && this.rng.next() < 0.12) {
        this._applyStun(enemy, 1.0);
        this._emit('junior_proc', { generalId: 'zhangbao', x: enemy.x, y: enemy.y });
      }
      if (srcId === 'zhaoguang') {
        this._applySlow(enemy, 0.30, 1.5);
        this._emit('junior_proc', { generalId: 'zhaoguang', x: enemy.x, y: enemy.y });
      }
      if (srcId === 'masakage') {
        this._knockback(enemy, 0.25);
      }
    }

    // Absorb with shield first
    let remaining = dmg;
    if (enemy.shield > 0) {
      const absorbed = Math.min(enemy.shield, remaining);
      enemy.shield -= absorbed;
      remaining -= absorbed;
      if (enemy.shield <= 0 && enemy.bossId === 'yoshimoto' && !enemy.yoshimotoUnmounted) {
        enemy.yoshimotoUnmounted = true;
        enemy.baseSpeed = 1.0 * (CONSTANTS.DIFFICULTY[this.difficulty]?.speedMult || 1);
        this._emit('yoshimoto_dismount', { x: enemy.x, y: enemy.y });
      }
    }

    enemy.hp -= remaining;
    enemy.hitFlash = 0.08;

    // Pang Tong Iron Chain damage link
    if (enemy.chainTimer > 0 && !opts.fromChain && remaining > 0) {
      const share = remaining * 0.35;
      for (const other of [...this.enemies]) {
        if (other.id !== enemy.id && other.chainTimer > 0 && other.hp > 0 && !other.defected) {
          this._applyDamage(other, share, { fromChain: true, isDot: true });
        }
      }
    }

    this._emit('dmg_text', {
      enemyId: enemy.id, x: enemy.x, y: enemy.y,
      amount: Math.round(dmg),
      kind: opts.isUlt ? 'ult' : (opts.isCrit ? 'crit' : 'normal'),
    });

    // Boss special HP thresholds
    if (enemy.bossId === 'caocao' && !enemy.caocaoFleeing && enemy.hp > 0 && enemy.hp < enemy.maxHp * 0.30) {
      enemy.caocaoFleeing = true;
      enemy.baseSpeed *= 2;
      this._emit('caocao_flee', { x: enemy.x, y: enemy.y });
      if (!this.caocaoHuarongUsed && this.hasGeneralOnBoard('guanyu')) {
        this.caocaoHuarongUsed = true;
        this._applySlow(enemy, 0.50, 5.0);
        this._emit('huarong', { x: enemy.x, y: enemy.y });
      }
    }

    if (enemy.bossId === 'lubu' && enemy.hp > 0) {
      const ratio = enemy.hp / enemy.maxHp;
      let targetForm = 1;
      if (ratio <= 0.25) targetForm = 4;
      else if (ratio <= 0.50) targetForm = 3;
      else if (ratio <= 0.75) targetForm = 2;

      if (targetForm > enemy.bossForm) {
        enemy.bossForm = targetForm;
        const spec = BOSSES.lubu.forms[targetForm - 1];
        enemy.baseSpeed = spec.speed * (CONSTANTS.DIFFICULTY[this.difficulty]?.speedMult || 1);
        enemy.dmgRed = spec.dmgRed;
        enemy.immuneStun = spec.immuneStun;
        enemy.immuneRoot = spec.immuneRoot;
        enemy.stunTimer = 0; // clears stun on phase shift
        this._emit('lubu_form', { form: targetForm, x: enemy.x, y: enemy.y });
      }
    }

    if (enemy.bossId === 'baba' && !enemy.babaBuffUsed && enemy.hp > 0 && enemy.hp < enemy.maxHp * 0.40) {
      enemy.babaBuffUsed = true;
      enemy.dmgRed = 0.35;
      enemy.babaBuffTimer = 5.0;
    }

    if (enemy.hp <= 0) {
      this._onEnemyKilled(enemy, opts.sourceKey, opts.sourceGeneralId);
    }
    return dmg;
  }

  _applyBurn(enemy, dps, duration) {
    if (dps >= enemy.burnDps || enemy.burnTimer <= 0) {
      enemy.burnDps = dps;
      enemy.burnTimer = Math.max(enemy.burnTimer, duration);
    }
  }

  _applyStun(enemy, duration) {
    if (enemy.immuneStun) return;
    let d = duration;
    if (this.hasBond('guishen')) d += 1.0;
    if (enemy.type === 'boss' || enemy.type === 'midboss') d *= 0.5;
    enemy.stunTimer = Math.max(enemy.stunTimer, d);
  }

  _applySlow(enemy, amount, duration) {
    if (enemy.bossId === 'caimao' && enemy.shield > 0) return;
    if (amount >= enemy.slowAmount || enemy.slowTimer <= 0) {
      enemy.slowAmount = amount;
      enemy.slowTimer = Math.max(enemy.slowTimer, duration);
    }
  }

  _knockback(enemy, distAmount) {
    if (enemy.immuneKnockback) return;
    enemy.dist = Math.max(0, enemy.dist - distAmount);
    const pos = sampleRoute(this.routeDatas[enemy.routeIdx], enemy.dist);
    enemy.x = pos.x;
    enemy.y = pos.y;
  }

  _onEnemyKilled(enemy, sourceKey, sourceGeneralId) {
    if (enemy.countedDead) return;
    enemy.countedDead = true;

    // Food reward
    let foodGain = Math.round(enemy.food * (1 + CONSTANTS.KILL_FOOD_WAVE_SCALE * (Math.min(this.wave, 8) - 1)));
    if (this.map.gimmick === 'wuchao' && !this.gimmick.wuchaoBurnt) {
      foodGain = Math.floor(foodGain / 2);
    }
    if (sourceGeneralId === 'liufeng') {
      foodGain += 1;
      this._emit('junior_proc', { generalId: 'liufeng', x: enemy.x, y: enemy.y });
    }
    this.food += foodGain;

    // Nobunaga kill stacks & Yoshihiro fear
    if (sourceGeneralId && sourceKey && this.unitStates[sourceKey]) {
      this.unitStates[sourceKey].kills = (this.unitStates[sourceKey].kills || 0) + 1;
    }
    if (sourceGeneralId === 'yoshihiro') {
      for (const other of this.enemies) {
        if (other.id !== enemy.id && other.hp > 0 && !other.defected && dist(enemy.x, enemy.y, other.x, other.y) <= 1.2) {
          this._knockback(other, 0.5);
          this._applySlow(other, 0.40, 1.2);
        }
      }
    }

    // EXP reward for Generals (not standalone troops)
    if (sourceGeneralId) {
      const formed = this.formedGenerals.find(f => f.generalId === sourceGeneralId);
      if (formed && formed.level < CONSTANTS.MAX_LEVEL) {
        const expObj = this.generalExp[sourceGeneralId] || { exp: 0, level: formed.level };
        expObj.exp += enemy.exp;
        while (expObj.level < CONSTANTS.MAX_LEVEL) {
          const need = CONSTANTS.EXP_TO_NEXT[expObj.level - 1];
          if (expObj.exp >= need) {
            expObj.exp -= need;
            expObj.level++;
            this._setGeneralLevel(sourceGeneralId, formed, expObj.level, expObj.level >= CONSTANTS.MAX_LEVEL);
            if (expObj.level >= CONSTANTS.MAX_LEVEL) {
              unlockAchievement(this.metaSave, 'max_tile');
            }
            this._emit('exp_levelup', { generalId: sourceGeneralId, cells: formed.cells, newLv: expObj.level });
          } else {
            break;
          }
        }
        this.generalExp[sourceGeneralId] = expObj;
      }
    }

    // Elite & Mid-Boss guaranteed Fine weapon drop (not in training mode)
    if (((enemy.type === 'elite' && enemy.role === 'elite') || enemy.type === 'midboss') && this.mode !== 'training') {
      const tpl = this.rng.pick(FINE_WEAPONS);
      const affix = this.rng.pick(FINE_AFFIXES);
      const res = addWeaponToInventory(this.metaSave, { templateId: tpl.id, quality: 'fine', affix: affix.id });
      if (res.weapon) this.droppedWeapons.push(res.weapon);
      this._emit('drop_weapon', { weapon: res.weapon });
    }

    if (enemy.type === 'boss' || enemy.type === 'midboss') {
      const bSpec = STORY_BOSSES[enemy.bossId] || BOSSES[enemy.bossId] || MID_BOSSES[enemy.bossId];
      this._emit('boss_defeat', {
        bossId: enemy.bossId,
        isMidBoss: enemy.type === 'midboss',
        defeatAnim: bSpec?.defeatAnim || (enemy.type === 'boss' ? 'fall' : 'retreat'),
        x: enemy.x,
        y: enemy.y,
      });
    }

    this._emit('enemy_die', { x: enemy.x, y: enemy.y, type: enemy.type, color: this.map.enemyColor });
  }

  // ---------- Ultimates (18 Main + Weakened Junior) ----------

  triggerUlt(formedKey) {
    const formed = this.formedGenerals.find(f => f.key === formedKey);
    if (!formed) return false;
    const gen = GENERAL_MAP[formed.generalId];
    const st = this.unitStates[formed.key];
    if (!st || st.ultCd > 0) return false;
    if (!gen.isMain && formed.level < CONSTANTS.MAX_LEVEL) return false;
    if (gen.id === 'ieyasu' && this.ieyasuUsedThisWave) return false;

    const stats = this._getUnitStats(formed);
    st.ultCd = stats.ultMaxCd;

    const isWeak = !gen.isMain;
    const dmgScale = isWeak ? CONSTANTS.JUNIOR_ULT_SCALE : 1.0;
    const durScale = isWeak ? CONSTANTS.JUNIOR_ULT_SCALE : 1.0;
    const baseGenId = gen.isMain ? gen.id : gen.pairId;
    const famed = !isWeak && stats.hasFamed;

    if (unlockAchievement(this.metaSave, 'first_ult')) {
      this.battleAchievements.push('first_ult');
    }

    this._executeUltEffect(baseGenId, formed, stats.atk * dmgScale, durScale, famed, isWeak);

    // Cross-era bond Danqi (Zhao Yun & Yukimura)
    if (this.hasBond('danqi') && (gen.id === 'zhaoyun' || gen.id === 'yukimura') && !this._inDanqiChain) {
      const partnerId = gen.id === 'zhaoyun' ? 'yukimura' : 'zhaoyun';
      const partner = this.formedGenerals.find(f => f.generalId === partnerId);
      if (partner) {
        this.pendingActions.push({
          timer: 0.5,
          fn: () => {
            this._inDanqiChain = true;
            const pStats = this._getUnitStats(partner);
            this._executeUltEffect(partnerId, partner, pStats.atk * 0.5, 1.0, pStats.hasFamed, false);
            this._inDanqiChain = false;
          },
        });
      }
    }

    this.saveProgress();
    return true;
  }

  _findDensestPoint(radius) {
    if (this.enemies.length === 0) return { x: 3.5, y: 5.0, enemy: null };
    let best = this.enemies[0];
    let bestCount = -1;
    for (const e of this.enemies) {
      if (e.defected || e.hp <= 0) continue;
      let count = 0;
      for (const o of this.enemies) {
        if (!o.defected && o.hp > 0 && dist(e.x, e.y, o.x, o.y) <= radius) count++;
      }
      if (count > bestCount) {
        bestCount = count;
        best = e;
      }
    }
    return { x: best.x, y: best.y, enemy: best };
  }

  _executeUltEffect(ultId, formed, atk, durScale, famed, isWeak) {
    const cx = formed.cells.reduce((s, p) => s + p[0] + 0.5, 0) / formed.cells.length;
    const cy = formed.cells.reduce((s, p) => s + p[1] + 0.5, 0) / formed.cells.length;

    const ewMult = (this.hasBond('east_west') && (ultId === 'yukimura' || ultId === 'tadakatsu')) ? 1.3 : 1.0;

    this._emit('ult_cast', {
      ultId, generalId: formed.generalId, isWeak, famed, x: cx, y: cy,
      color: GENERAL_MAP[formed.generalId].colors[0],
    });

    switch (ultId) {
      case 'liubei': {
        const dur = (famed ? 9 : 6) * durScale;
        this.liubeiUltTimer = Math.max(this.liubeiUltTimer, dur);
        if (famed) this.liubeiUltAtkBonus = Math.max(this.liubeiUltAtkBonus, 0.20);
        this._emit('ult_fx', { ultId: 'liubei', fromX: cx, fromY: cy, famed });
        break;
      }
      case 'guanyu': {
        const radius = famed ? 4.4 : 2.2;
        const center = this._findDensestPoint(radius);
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && dist(center.x, center.y, e.x, e.y) <= radius) {
            this._applyDamage(e, atk * 8, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          }
        }
        this._emit('ult_fx', { ultId: 'guanyu', fromX: cx, fromY: cy, x: center.x, y: center.y, radius, famed });
        break;
      }
      case 'zhangfei': {
        const radius = 3.0;
        const center = this._findDensestPoint(radius);
        const stunDur = (2 + (famed ? 1 : 0)) * durScale;
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && dist(center.x, center.y, e.x, e.y) <= radius) {
            this._applyStun(e, stunDur);
            this._applyDamage(e, atk * 2, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          }
        }
        this._emit('ult_fx', { ultId: 'zhangfei', fromX: cx, fromY: cy, x: center.x, y: center.y, radius, famed, shake: true });
        break;
      }
      case 'zhaoyun': {
        const passes = famed ? 2 : 1;
        for (let p = 0; p < passes; p++) {
          this.pendingActions.push({
            timer: p * 0.45,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0) {
                  // Out and back = 2 hits along the route
                  this._applyDamage(e, atk * 3, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                  if (e.hp > 0) {
                    this._applyDamage(e, atk * 3, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                  }
                }
              }
              this._emit('ult_fx', { ultId: 'zhaoyun', fromX: cx, fromY: cy, routes: this.map.routes, famed });
            },
          });
        }
        break;
      }
      case 'huangzhong': {
        const alive = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => b.hp - a.hp);
        const targets = alive.slice(0, famed ? 2 : 1);
        this.freezeTimer = 0.5;
        for (const t of targets) {
          this._applyDamage(t, atk * 15, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'huangzhong', fromX: cx, fromY: cy, toX: t.x, toY: t.y, famed });
        }
        break;
      }
      case 'zhugeliang': {
        const dps = atk * 1.5 * (famed ? 1.3 : 1.0);
        const dur = (famed ? 6 : 4) * durScale;
        for (const e of this.enemies) {
          if (!e.defected && e.hp > 0) this._applyBurn(e, dps, dur);
        }
        this._emit('ult_fx', { ultId: 'zhugeliang', fromX: cx, fromY: cy, dur, famed });
        break;
      }
      case 'machao': {
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0) {
            this._applyDamage(e, atk * 6, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            if (famed && e.hp > 0) this._knockback(e, 1.0);
          }
        }
        this._emit('ult_fx', { ultId: 'machao', fromX: cx, fromY: cy, routes: this.map.routes, famed });
        break;
      }
      case 'zhouyu': {
        const center = this._findDensestPoint(2.5);
        const e = center.enemy;
        const routeIdx = e ? e.routeIdx : 0;
        const centerDist = e ? e.dist : (this.routeDatas[0].totalLen * 0.5);
        const halfLen = (famed ? 7 : 5) / 2;
        const dur = (famed ? 7 : 5) * durScale;
        const kurouji = this.hasBond('kurouji') ? 1.5 : 1.0;
        this.fireZones.push({ routeIdx, centerDist, halfLen, remaining: dur, dps: atk * 2 * kurouji });
        this._emit('ult_fx', { ultId: 'zhouyu', fromX: cx, fromY: cy, toX: center.x, toY: center.y, dur, famed });
        break;
      }
      case 'simayi': {
        const dur = (famed ? 4.5 : 3.0) * durScale;
        for (const e of this.enemies) {
          if (e.defected || e.hp <= 0 || e.immuneRoot) continue;
          e.rootTimer = Math.max(e.rootTimer, dur);
          if (famed) {
            e.vulnTimer = Math.max(e.vulnTimer, dur);
            e.vulnPct = Math.max(e.vulnPct, 0.20);
          }
        }
        this._emit('ult_fx', { ultId: 'simayi', fromX: cx, fromY: cy, dur, famed });
        break;
      }
      case 'nobunaga': {
        const rounds = famed ? 4 : 3;
        for (let r = 0; r < rounds; r++) {
          this.pendingActions.push({
            timer: r * 0.45,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0) {
                  this._applyDamage(e, atk * 3, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              }
              this._emit('ult_fx', { ultId: 'nobunaga', fromX: cx, fromY: cy, round: r, famed });
            },
          });
        }
        break;
      }
      case 'shingen': {
        const mult = famed ? 1.4 : 1.0;
        const kb = famed ? 1.8 : 1.2;
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0) {
            this._applyDamage(e, atk * 5 * mult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            if (e.hp > 0) this._knockback(e, kb);
          }
        }
        if (this.hasBond('bingfa')) {
          this.shingenBingfaTimer = 5.0;
        }
        this._emit('ult_fx', { ultId: 'shingen', fromX: cx, fromY: cy, famed });
        break;
      }
      case 'kenshin': {
        const slashes = famed ? 7 : 5;
        const slowAmt = famed ? 0.50 : 0.30;
        const center = this._findDensestPoint(2.5);
        for (let s = 0; s < slashes; s++) {
          this.pendingActions.push({
            timer: s * 0.4,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0 && dist(center.x, center.y, e.x, e.y) <= 2.5) {
                  this._applySlow(e, slowAmt, 2.0 * durScale);
                  this._applyDamage(e, atk * 2, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              }
              this._emit('ult_fx', { ultId: 'kenshin', fromX: cx, fromY: cy, x: center.x, y: center.y, radius: 2.5, famed });
            },
          });
        }
        break;
      }
      case 'yukimura': {
        const alive = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => {
          if (a.type === 'boss' && b.type !== 'boss') return -1;
          if (b.type === 'boss' && a.type !== 'boss') return 1;
          return b.maxHp - a.maxHp;
        });
        const targets = alive.slice(0, famed ? 2 : 1);
        for (const t of targets) {
          this._applyDamage(t, atk * 12 * ewMult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'yukimura', fromX: cx, fromY: cy, toX: t.x, toY: t.y, famed });
        }
        break;
      }
      case 'masamune': {
        const hops = famed ? 9 : 6;
        const alive = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => {
          const rA = a.dist / (this.routeDatas[a.routeIdx]?.totalLen || 1);
          const rB = b.dist / (this.routeDatas[b.routeIdx]?.totalLen || 1);
          return rB - rA;
        });
        if (alive.length > 0) {
          const hitSet = new Set();
          let cur = alive[0];
          let dmg = atk * 5;
          const chainPoints = [{ x: cx, y: cy }];
          for (let h = 0; h < hops && cur; h++) {
            hitSet.add(cur.id);
            chainPoints.push({ x: cur.x, y: cur.y });
            this._applyDamage(cur, dmg, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            dmg *= 0.9;
            // Jump to nearest unhit within 2.5
            let nextE = null;
            let bestD = 2.5;
            for (const cand of this.enemies) {
              if (!cand.defected && cand.hp > 0 && !hitSet.has(cand.id)) {
                const d = dist(cur.x, cur.y, cand.x, cand.y);
                if (d <= bestD) { bestD = d; nextE = cand; }
              }
            }
            cur = nextE;
          }
          this._emit('ult_fx', { ultId: 'masamune', fromX: cx, fromY: cy, points: chainPoints, famed });
        }
        break;
      }
      case 'tadakatsu': {
        // Pick row or col with most enemies
        let bestIsRow = true;
        let bestIdx = 0;
        let bestCnt = -1;
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          const cnt = this.enemies.filter(e => !e.defected && e.hp > 0 && Math.floor(e.y) === r).length;
          if (cnt > bestCnt) { bestCnt = cnt; bestIsRow = true; bestIdx = r; }
        }
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          const cnt = this.enemies.filter(e => !e.defected && e.hp > 0 && Math.floor(e.x) === c).length;
          if (cnt > bestCnt) { bestCnt = cnt; bestIsRow = false; bestIdx = c; }
        }
        const execThresh = famed ? 0.25 : 0.15;
        const guishenThresh = this.hasBond('guishen') ? 0.20 : 0;
        for (const e of [...this.enemies]) {
          if (e.defected || e.hp <= 0) continue;
          const match = bestIsRow ? (Math.floor(e.y) === bestIdx) : (Math.floor(e.x) === bestIdx);
          if (match) {
            this._applyDamage(e, atk * 6 * ewMult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            if (e.hp > 0 && e.type !== 'boss') {
              const ratio = e.hp / e.maxHp;
              const shouldExec = ratio < execThresh || (guishenThresh > 0 && e.stunTimer > 0 && ratio < guishenThresh);
              if (shouldExec) {
                this._applyDamage(e, e.hp + 9999, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
              }
            }
          }
        }
        this._emit('ult_fx', { ultId: 'tadakatsu', fromX: cx, fromY: cy, isRow: bestIsRow, index: bestIdx, famed });
        break;
      }
      case 'hideyoshi': {
        const dur = (famed ? 6 : 4) * durScale;
        const wallDps = famed ? atk : 0;
        for (let rIdx = 0; rIdx < this.routeDatas.length; rIdx++) {
          const onRoute = this.enemies.filter(e => !e.defected && e.hp > 0 && e.routeIdx === rIdx);
          let wallDist = this.routeDatas[rIdx].totalLen * 0.7;
          if (onRoute.length > 0) {
            onRoute.sort((a, b) => b.dist - a.dist);
            wallDist = Math.min(this.routeDatas[rIdx].totalLen - 0.3, onRoute[0].dist + 0.6);
          }
          this.walls.push({ routeIdx: rIdx, dist: wallDist, remaining: dur, dps: wallDps, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'hideyoshi', fromX: cx, fromY: cy, dur, famed });
        break;
      }
      case 'ieyasu': {
        this.ieyasuUsedThisWave = true;
        this.ieyasuShieldCharges = famed ? 2 : 1;
        this._emit('ult_fx', { ultId: 'ieyasu', fromX: cx, fromY: cy, charges: this.ieyasuShieldCharges, famed });
        break;
      }
      case 'yoshihiro': {
        const lead = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist)[0];
        if (lead) {
          const rIdx = lead.routeIdx;
          const targetDist = lead.dist;
          for (const e of this.enemies) {
            if (!e.defected && e.hp > 0 && e.routeIdx === rIdx && Math.abs(e.dist - targetDist) <= 2.5) {
              e.dist = targetDist;
              const pos = sampleRoute(this.routeDatas[rIdx], e.dist);
              e.x = pos.x;
              e.y = pos.y;
            }
          }
          const mult = famed ? 2 : 1;
          const px = lead.x;
          const py = lead.y;
          this._emit('ult_fx', { ultId: 'yoshihiro', fromX: cx, fromY: cy, phase: 'pull', x: px, y: py, famed });
          this.pendingActions.push({
            timer: 0.6,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0 && dist(px, py, e.x, e.y) <= 2.5) {
                  this._applyDamage(e, atk * 6 * mult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              }
              this._emit('ult_fx', { ultId: 'yoshihiro', fromX: cx, fromY: cy, phase: 'fire', x: px, y: py, famed });
            },
          });
        }
        break;
      }
      case 'weiyan': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => a.dist - b.dist).slice(0, 3);
        for (const e of targets) {
          this._applyDamage(e, atk * 8, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'weiyan', fromX: cx, fromY: cy, targets: targets.map(t => ({ x: t.x, y: t.y })) });
        break;
      }
      case 'jiangwei': {
        const target = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist)[0];
        if (target) {
          for (let k = 0; k < 9; k++) {
            this.pendingActions.push({
              timer: k * 0.08,
              fn: () => {
                if (target.hp > 0 && !target.defected) {
                  this._applyDamage(target, atk * (1.2 + k * 0.25), { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              },
            });
          }
          this._emit('ult_fx', { ultId: 'jiangwei', fromX: cx, fromY: cy, toX: target.x, toY: target.y });
        }
        break;
      }
      case 'pangtong': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist).slice(0, 5);
        for (const e of targets) {
          e.chainTimer = 6.0;
          this._applyDamage(e, atk * 4, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'pangtong', fromX: cx, fromY: cy, targets: targets.map(t => ({ x: t.x, y: t.y })) });
        break;
      }
      case 'katsuie': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0 && dist(cx, cy, e.x, e.y) <= 3.5);
        for (const e of targets) {
          this._knockback(e, 1.5);
          this._applyDamage(e, atk * 6, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'katsuie', fromX: cx, fromY: cy });
        break;
      }
      case 'toshiie': {
        const target = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.maxHp - a.maxHp)[0];
        if (target) {
          this._applyDamage(target, atk * 10, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'toshiie', fromX: cx, fromY: cy, toX: target.x, toY: target.y });
        }
        break;
      }
      case 'nagahide': {
        this.food += 30;
        this.gimmick.fogCells = [];
        this._emit('ult_fx', { ultId: 'nagahide', fromX: cx, fromY: cy });
        break;
      }
      case 'zhangliao': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0 && dist(cx, cy, e.x, e.y) <= 3.5);
        for (const e of targets) {
          this._knockback(e, 1.2);
          this._applyDamage(e, atk * 6, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'zhangliao', fromX: cx, fromY: cy });
        break;
      }
      case 'yoshitaka': {
        const lead = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist)[0];
        if (lead) {
          for (const e of [...this.enemies]) {
            if (!e.defected && e.hp > 0 && dist(lead.x, lead.y, e.x, e.y) <= 2.2) {
              this._applyDamage(e, atk * 7, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            }
          }
          this._emit('ult_fx', { ultId: 'yoshitaka', fromX: cx, fromY: cy, x: lead.x, y: lead.y });
        }
        break;
      }
      case 'kazumasu': {
        const target = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.hp - a.hp)[0];
        if (target) {
          this._applyDamage(target, atk * 12, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'kazumasu', fromX: cx, fromY: cy, toX: target.x, toY: target.y });
        }
        break;
      }
    }
  }

  _updateFireZones(dt) {
    const windActive = this._isWindActive();
    for (let i = this.fireZones.length - 1; i >= 0; i--) {
      const fz = this.fireZones[i];
      fz.remaining -= dt;
      for (const e of [...this.enemies]) {
        if (!e.defected && e.hp > 0 && e.routeIdx === fz.routeIdx && Math.abs(e.dist - fz.centerDist) <= fz.halfLen) {
          const mult = windActive ? 2.0 : 1.0;
          this._applyDamage(e, fz.dps * mult * dt, { isUlt: true });
        }
      }
      if (fz.remaining <= 0) this.fireZones.splice(i, 1);
    }
  }

  _updateWalls(dt) {
    for (let i = this.walls.length - 1; i >= 0; i--) {
      const w = this.walls[i];
      w.remaining -= dt;
      if (w.dps > 0) {
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && e.routeIdx === w.routeIdx && Math.abs(e.dist - w.dist) < 0.35) {
            this._applyDamage(e, w.dps * dt, { isUlt: true, sourceKey: w.sourceKey, sourceGeneralId: w.sourceGeneralId });
          }
        }
      }
      if (w.remaining <= 0) this.walls.splice(i, 1);
    }
  }

  _updatePendingActions(dt) {
    for (let i = this.pendingActions.length - 1; i >= 0; i--) {
      const act = this.pendingActions[i];
      act.timer -= dt;
      if (act.timer <= 0) {
        this.pendingActions.splice(i, 1);
        act.fn();
      }
    }
  }

  // ---------- Enemy Movement, Status Ticks & Boss Skills ----------

  _updateEnemies(dt) {
    const windActive = this._isWindActive();
    const diff = CONSTANTS.DIFFICULTY[this.difficulty] || CONSTANTS.DIFFICULTY.normal;
    const waveScale = Math.pow(CONSTANTS.WAVE_HP_GROWTH || 1.14, this.wave - 1);

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.hp <= 0) {
        this.enemies.splice(i, 1);
        continue;
      }

      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

      // Burn DoT
      if (e.burnTimer > 0) {
        e.burnTimer = Math.max(0, e.burnTimer - dt);
        const mult = windActive ? 2.0 : 1.0;
        this._applyDamage(e, e.burnDps * mult * dt, { isDot: true });
        if (e.hp <= 0) {
          this.enemies.splice(i, 1);
          continue;
        }
        // Chibi SE wind burn spread
        if (windActive) {
          for (const other of this.enemies) {
            if (other.id !== e.id && !other.defected && other.hp > 0 && other.burnTimer <= 0 && dist(e.x, e.y, other.x, other.y) <= 1.1) {
              this._applyBurn(other, e.burnDps * 0.80, 2.5);
            }
          }
        }
      }

      if (e.vulnTimer > 0) e.vulnTimer = Math.max(0, e.vulnTimer - dt);
      if (e.slowTimer > 0) {
        e.slowTimer = Math.max(0, e.slowTimer - dt);
        if (e.slowTimer === 0) e.slowAmount = 0;
      }
      if (e.stunTimer > 0) {
        e.stunTimer = Math.max(0, e.stunTimer - dt);
        continue;
      }
      if (e.rootTimer > 0) {
        e.rootTimer = Math.max(0, e.rootTimer - dt);
        continue;
      }

      if (e.chainTimer > 0) e.chainTimer = Math.max(0, e.chainTimer - dt);
      if (e.stealthTimer > 0) e.stealthTimer = Math.max(0, e.stealthTimer - dt);
      if (e.selfHaltTimer > 0) {
        e.selfHaltTimer = Math.max(0, e.selfHaltTimer - dt);
        continue;
      }

      // Crossbow enemy: stun adjacent player tile for 1s when passing
      if (e.type === 'crossbow') {
        e.crossbowCd = Math.max(0, (e.crossbowCd || 0) - dt);
        if (e.crossbowCd <= 0) {
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              if (this.board[r][c] && dist(e.x, e.y, c + 0.5, r + 0.5) <= 1.25) {
                this.gimmick.fogCells.push({ c, r, remaining: 1.0, isCrossbowStun: true });
                e.crossbowCd = 3.0;
                break;
              }
            }
            if (e.crossbowCd > 0) break;
          }
        }
      }

      // Boss & Mid-Boss active skills
      if (e.isStoryBoss) {
        this._updateStoryBoss(e, dt);
      } else if (e.type === 'boss' || e.type === 'midboss') {
        this._updateBossSkills(e, dt);
      }

      // Movement speed
      let spd = e.baseSpeed;
      if (e.babaBuffTimer > 0) {
        e.babaBuffTimer = Math.max(0, e.babaBuffTimer - dt);
        if (e.babaBuffTimer === 0) e.dmgRed = 0;
      }
      if (e.sprintTimer > 0) {
        e.sprintTimer = Math.max(0, e.sprintTimer - dt);
        spd *= 1.8;
      }
      if (e.chargeTimer > 0) {
        e.chargeTimer = Math.max(0, e.chargeTimer - dt);
        spd = 2.5 * diff.speedMult;
      }
      if (e.slowTimer > 0) spd *= (1 - e.slowAmount);
      if (this.gimmick.wuchaoBurnt && !e.defected) spd *= 0.85;

      const rData = this.routeDatas[e.routeIdx];

      // Kobayakawa defection at 45% route
      if (e.role === 'kobayakawa' && !e.defected && e.dist >= rData.totalLen * 0.45) {
        e.defected = true;
        this._emit('kobayakawa_defect', { x: e.x, y: e.y });
      }

      if (e.defected) {
        e.dist -= spd * 1.4 * dt;
        const pos = sampleRoute(rData, e.dist);
        e.x = pos.x;
        e.y = pos.y;
        // Ram hostile enemies
        const ramDmg = 160 * waveScale * diff.hpMult;
        for (const other of [...this.enemies]) {
          if (!other.defected && other.hp > 0 && dist(e.x, e.y, other.x, other.y) <= 0.65) {
            this._applyDamage(other, ramDmg, { isUlt: true });
          }
        }
        if (e.dist <= 0) {
          this.enemies.splice(i, 1);
        }
        continue;
      }

      // Check Hideyoshi walls & Nagashino fences
      const nextDist = e.dist + spd * dt;
      const blockedByWall = this.walls.some(w => w.routeIdx === e.routeIdx && e.dist <= w.dist && nextDist >= w.dist - 0.25);
      if (blockedByWall) continue;

      const nextPos = sampleRoute(rData, nextDist);
      const cellC = Math.floor(nextPos.x);
      const cellR = Math.floor(nextPos.y);
      const fence = this.gimmick.fences.find(f => f.c === cellC && f.r === cellR);
      if (fence) {
        if ((e.chargeTimer > 0 && e.bossId === 'katsuyori') || e.bossId === 'baba') {
          // Katsuyori & Baba smash fences
          this.gimmick.fences = this.gimmick.fences.filter(f => f !== fence);
          this._emit('fence_smash', { c: fence.c, r: fence.r });
        } else {
          const drain = (e.type === 'boss' || e.type === 'midboss') ? 8 : (e.type === 'elite' || e.role === 'guard' ? 5 : (e.type === 'cav' ? 2 : 1));
          fence.hp -= drain * dt;
          if (fence.hp <= 0) {
            this.gimmick.fences = this.gimmick.fences.filter(f => f !== fence);
            this._emit('fence_smash', { c: fence.c, r: fence.r });
          }
          continue;
        }
      }

      e.dist = nextDist;
      e.x = nextPos.x;
      e.y = nextPos.y;

      // Reached HQ (Z)
      if (e.dist >= rData.totalLen) {
        this._onEnemyLeak(e);
        this.enemies.splice(i, 1);
      }
    }
  }

  _updateBossSkills(boss, dt) {
    if (boss.bossId === 'zhangjiao') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 5) {
        boss.skillTimer -= 5;
        for (let k = 0; k < 4; k++) {
          this._spawnEnemy({ type: 'zoku', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.5, role: 'summon' });
        }
      }
      boss.skill2Timer += dt;
      if (boss.skill2Timer >= 6) {
        boss.skill2Timer -= 6;
        const occ = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occ.push({ c, r });
          }
        }
        if (occ.length > 0) {
          const pick = this.rng.pick(occ);
          this.pendingLightning.push({ c: pick.c, r: pick.r, timer: 1.2, stunDur: 5.0 });
          this._emit('lightning_warn', { c: pick.c, r: pick.r });
        }
      }
    } else if (boss.bossId === 'katsuyori') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 7 && !this.pendingCharge && !(boss.chargeTimer > 0)) {
        boss.skillTimer -= 7;
        this.pendingCharge = { bossEnemyId: boss.id, timer: 1.0 };
        this._emit('charge_warn', { bossId: boss.id, x: boss.x, y: boss.y });
      }
    } else if (boss.bossId === 'mitsunari') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 9 && !this.pendingGlobalShield) {
        boss.skillTimer -= 9;
        this.pendingGlobalShield = { timer: 1.0 };
        this._emit('global_shield_warn', {});
      }
      } else if (boss.bossId === 'zhangbao_boss') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 6) {
        boss.skillTimer -= 6;
        for (let k = 0; k < 2; k++) {
          this._spawnEnemy({ type: 'zoku', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.45, role: 'summon' });
        }
        const occ = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occ.push({ c, r });
          }
        }
        if (occ.length > 0) {
          const pick = this.rng.pick(occ);
          this.gimmick.fogCells.push({ c: pick.c, r: pick.r, remaining: 4 });
        }
      }
    } else if (boss.bossId === 'zhanghe') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 7) {
        boss.skillTimer -= 7;
        boss.sprintTimer = 1.5;
      }
    } else if (boss.bossId === 'asahina') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 8) {
        boss.skillTimer -= 8;
        boss.block += 5;
      }
    } else if (boss.bossId === 'otani') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 7) {
        boss.skillTimer -= 7;
        for (const other of this.enemies) {
          if (!other.defected && other.hp > 0 && dist(boss.x, boss.y, other.x, other.y) <= 2.5) {
            other.burnTimer = 0;
            other.burnDps = 0;
            other.block += 3;
          }
        }
      }
    } else if (MID_BOSSES[boss.bossId]?.isWave5) {
      const mSpec = MID_BOSSES[boss.bossId];
      boss.skillTimer += dt;
      const params = { type: 'zoku', count: 2, ratio: 0.15, dist: 1.5, duration: 1.8 };
      if (!boss.skillWarned && boss.skillTimer >= 6.5) {
        boss.skillWarned = true;
        const cells = this._pickTelegraphCells(mSpec.skill, params, boss);
        this._emit('boss_skill_warn', { bossId: boss.bossId, x: boss.x, y: boss.y, duration: 1.5, cells });
      }
      if (boss.skillTimer >= 8.0) {
        boss.skillTimer -= 8.0;
        boss.skillWarned = false;
        this._executeBossSkill({ bossEnemyId: boss.id, skill: mSpec.skill, params });
      }
    } else if (boss.bossId === 'lubu') {
      if (boss.bossForm >= 3) {
        boss.skillTimer += dt;
        if (boss.skillTimer >= 6) {
          boss.skillTimer -= 6;
          const occ = [];
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              if (this.board[r][c]) occ.push({ c, r });
            }
          }
          for (let k = 0; k < 2 && occ.length > 0; k++) {
            const idx = Math.floor(this.rng.next() * occ.length);
            const pick = occ.splice(idx, 1)[0];
            this.pendingLightning.push({ c: pick.c, r: pick.r, timer: 1.0, stunDur: 3.0 });
          }
        }
      }
      if (boss.bossForm >= 4) {
        boss.skill2Timer += dt;
        if (boss.skill2Timer >= 5) {
          boss.skill2Timer -= 5;
          for (let k = 0; k < 4; k++) {
            this._spawnEnemy({ type: 'cav', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.6, role: 'summon' });
          }
        }
      }
    }
  }

  _updateStoryBoss(boss, dt) {
    const bSpec = STORY_BOSSES[boss.bossId];
    if (!bSpec || !this.storyState) return;
    if (bSpec.retreatAtHpPct && boss.hp <= boss.maxHp * bSpec.retreatAtHpPct) {
      boss.hp = 0;
      boss.countedDead = true;
      this.enemies = this.enemies.filter(e => e.id !== boss.id);
      this._emit('boss_retreat', { bossId: boss.bossId, x: boss.x, y: boss.y });
      return;
    }

    const hpRatio = boss.hp / Math.max(1, boss.maxHp);
    let nextIdx = boss.bossPhaseIdx || 0;
    for (let i = bSpec.phases.length - 1; i >= 0; i--) {
      if (hpRatio <= bSpec.phases[i].hpPct && i > nextIdx) {
        nextIdx = i;
        break;
      }
    }
    if (nextIdx !== (boss.bossPhaseIdx || 0)) {
      boss.bossPhaseIdx = nextIdx;
      boss.skillTimer = 0;
      this.storyState.bossPauseTimer = 1.0;
      const ph = bSpec.phases[nextIdx];
      this._emit('boss_phase_quote', { bossId: boss.bossId, lineKey: ph.lineKey || 'half' });
      if (ph.skill === 'dmg_reduction') {
        boss.dmgRed = ph.params?.dmgRed || 0.3;
        if (ph.params?.speedBonus) boss.baseSpeed *= (1 + ph.params.speedBonus);
      }
      return;
    }

    const phase = bSpec.phases[boss.bossPhaseIdx || 0];
    if (!phase) return;
    if (phase.skill === 'dmg_reduction') {
      if (phase.params?.bypassBond && this.hasBond(phase.params.bypassBond)) {
        boss.dmgRed = 0;
      } else {
        boss.dmgRed = phase.params?.dmgRed || 0;
      }
      return;
    }

    boss.skillTimer = (boss.skillTimer || 0) + dt;
    if (boss.skillTimer >= phase.cd) {
      boss.skillTimer = 0;
      const tg = {
        id: this.nextEnemyUid++,
        bossEnemyId: boss.id,
        bossId: boss.bossId,
        skill: phase.skill,
        params: phase.params || {},
        x: boss.x,
        y: boss.y,
        cells: this._pickTelegraphCells(phase.skill, phase.params, boss),
        remaining: phase.warnSec || 1.5,
        maxTime: phase.warnSec || 1.5,
      };
      this.storyState.telegraphs.push(tg);
      this._emit('telegraph_spawn', tg);
    }
  }

  _pickTelegraphCells(skill, params, boss) {
    const occ = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (this.board[r][c]) occ.push({ c, r, d: dist(boss.x, boss.y, c + 0.5, r + 0.5) });
      }
    }
    if (skill === 'stun_nearest' || skill === 'slow_aura') {
      return occ.sort((a, b) => a.d - b.d).slice(0, params?.count || 2).map(p => [p.c, p.r]);
    }
    if (skill === 'stun_aura') {
      return occ.filter(p => p.d <= (params?.radius || 2)).map(p => [p.c, p.r]);
    }
    if (skill === 'stun_random' || skill === 'ignite_tiles' || skill === 'pitfall_trap') {
      const cnt = params?.count || 2;
      const out = [];
      const copy = [...occ];
      for (let i = 0; i < cnt && copy.length > 0; i++) {
        const idx = Math.floor(this.rng.next() * copy.length);
        const p = copy.splice(idx, 1)[0];
        out.push([p.c, p.r]);
      }
      return out;
    }
    return [];
  }

  _executeBossSkill(tg) {
    const boss = this.enemies.find(e => e.id === tg.bossEnemyId && e.hp > 0);
    if (!boss) return;
    const p = tg.params || {};
    switch (tg.skill) {
      case 'summon': {
        const cnt = p.count || 3;
        for (let k = 0; k < cnt; k++) {
          this._spawnEnemy({ type: p.type || 'zoku', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.5, role: 'summon' });
        }
        break;
      }
      case 'stun_random':
      case 'stun_nearest':
      case 'stun_aura':
      case 'slow_aura':
      case 'pitfall_trap': {
        const dur = p.duration || 2.5;
        for (const [c, r] of (tg.cells || [])) {
          if (this.board[r]?.[c]) this.gimmick.fogCells.push({ c, r, remaining: dur, isLightning: true });
        }
        break;
      }
      case 'stun_strongest':
      case 'root_all': {
        const occ = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occ.push({ c, r });
          }
        }
        const take = tg.skill === 'root_all' ? occ : occ.slice(0, 1);
        for (const cell of take) {
          this.gimmick.fogCells.push({ c: cell.c, r: cell.r, remaining: p.duration || 2, isLightning: true });
        }
        break;
      }
      case 'dash_forward':
      case 'dash_stun': {
        const rData = this.routeDatas[boss.routeIdx];
        if (rData) {
          boss.dist = Math.min(rData.totalLen - 0.5, boss.dist + (p.dist || 2));
          const pos = sampleRoute(rData, boss.dist);
          boss.x = pos.x;
          boss.y = pos.y;
        }
        break;
      }
      case 'speed_burst':
        boss.sprintTimer = p.duration || 3;
        break;
      case 'speed_aura':
        for (const other of this.enemies) {
          if (!other.defected && dist(boss.x, boss.y, other.x, other.y) <= 2.5) {
            other.sprintTimer = p.duration || 3;
          }
        }
        break;
      case 'shield_self':
        boss.shield += Math.round(boss.maxHp * (p.ratio || 0.1));
        boss.maxShield = Math.max(boss.maxShield, boss.shield);
        break;
      case 'stealth':
        boss.stealthTimer = p.duration || 3;
        if (p.healPct && !this.storyState?.stopEnemyHeal) {
          boss.hp = Math.min(boss.maxHp, boss.hp + Math.round(boss.maxHp * p.healPct));
        }
        break;
      case 'heal_channel':
        boss.selfHaltTimer = p.duration || 3;
        if (!this.storyState?.stopEnemyHeal) {
          boss.hp = Math.min(boss.maxHp, boss.hp + Math.round(boss.maxHp * (p.healPct || 0.08)));
        }
        if (p.vulnBonus) {
          boss.vulnPct = p.vulnBonus;
          boss.vulnTimer = p.duration || 3;
        }
        break;
      case 'self_halt':
        boss.selfHaltTimer = p.duration || 4;
        break;
      case 'ignite_tiles':
        for (const [c, r] of (tg.cells || [])) {
          if (this.board[r]?.[c]) this.gimmick.fogCells.push({ c, r, remaining: 4, isLightning: true });
        }
        break;
      case 'switch_route':
        if (this.routeDatas.length > 1) {
          boss.routeIdx = (boss.routeIdx + 1) % this.routeDatas.length;
        }
        break;
      case 'knockback_self':
        if (!p.reqGeneral || this.hasGeneralOnBoard(p.reqGeneral)) {
          boss.dist = Math.max(0, boss.dist - (p.dist || 4));
        }
        break;
      case 'cleanse_speed':
        boss.slowTimer = 0;
        boss.stunTimer = 0;
        boss.burnTimer = 0;
        boss.baseSpeed *= (1 + (p.bonus || 0.2));
        break;
    }
  }

  _onEnemyLeak(enemy) {
    if (this.mode === 'training') {
      this._emit('leak_blocked', { reason: 'training' });
      return;
    }

    // Ieyasu shield blocks 1 (or 2 with famed)
    if (this.ieyasuShieldCharges > 0) {
      this.ieyasuShieldCharges--;
      this._emit('leak_blocked', { reason: 'ieyasu' });
      return;
    }

    // Shingen "Mountain" blocks first leak of wave
    if (this.hasGeneralOnBoard('shingen') && this._getShingenElements().mountain && !this.shingenMountainUsed) {
      this.shingenMountainUsed = true;
      this._emit('leak_blocked', { reason: 'shingen' });
      return;
    }

    let nextHp = this.hp - enemy.leakDmg;
    // Sacrifice rear bond: survive first lethal hit at 1 HP
    if (nextHp <= 0 && this.hasBond('sacrifice_rear') && !this.sacrificeUsed) {
      this.sacrificeUsed = true;
      nextHp = 1;
    }

    this.hp = Math.max(0, nextHp);
    this.tookDamage = true;
    this._emit('hq_damage', { hp: this.hp, maxHp: this.maxHp });

    if (this.hp <= 0) {
      this._finishBattle('lose');
    }
  }

  // ---------- Wave Clear, Kits, Settlement ----------

  _onWaveClear() {
    // End of wave food & general wave survival counts
    let waveFood = this.wave <= 6
      ? CONSTANTS.WAVE_END_FOOD_BASE + CONSTANTS.WAVE_END_FOOD_PER_WAVE * this.wave
      : (this.wave <= 9 ? 80 : 75);
    if (this.mode === 'story' && this.storyState) {
      waveFood = Math.round(waveFood * (this.storyState.foodProdMult || 1));
      if (this.storyState.foodHalveWaves > 0) {
        waveFood = Math.floor(waveFood / 2);
        this.storyState.foodHalveWaves--;
      }
      if (this.chapter?.mechanics?.foodDrainPerWave) {
        this.food = Math.max(0, this.food - this.chapter.mechanics.foodDrainPerWave);
      }
      if (this.storyState.pangtongReboundWave && this.wave === this.storyState.pangtongReboundWave) {
        this.storyState.globalAtkMod += 0.45;
      }
      if (this.storyState.huangzhongExpireWave && this.wave === this.storyState.huangzhongExpireWave) {
        this.storyState.generalAtkBonus.huangzhong = 0;
      }
    }
    this.food += waveFood;
    if (this.hasGeneralOnBoard('hideyoshi')) {
      const hyWeapon = getGeneralEquippedWeapon(this.metaSave, 'hideyoshi');
      const hyStats = getWeaponStats(hyWeapon, 'hideyoshi');
      this.food += CONSTANTS.HIDEYOSHI_WAVE_FOOD + (hyStats.waveFoodBonus || 0);
    }

    for (const f of this.formedGenerals) {
      if (this.unitStates[f.key]) {
        this.unitStates[f.key].wavesSurvived = (this.unitStates[f.key].wavesSurvived || 0) + 1;
      }
    }

    // Grant 1 free hoe every 3 waves if untilled land remains
    if (this.mode !== 'training' && this.wave % CONSTANTS.HOE_WAVE_INTERVAL === 0 && this.hasUntilledLand()) {
      this.hoes += 1;
      this._emit('hoe_reward', { wave: this.wave, hoes: this.hoes });
    }

    // Clear Nagashino fences
    if (this.map.gimmick === 'fence') {
      this.gimmick.fences = [];
      this.gimmick.fencesRemaining = this.map.maxFences;
    }
    this.fireZones = [];
    this.walls = [];
    this.pendingLightning = [];
    this.pendingGlobalShield = null;
    this.pendingCharge = null;
    this.gimmick.fogCells = [];

    // 30% iron weapon drop (campaign/endless)
    if (this.mode !== 'training' && this.rng.next() < CONSTANTS.WAVE_IRON_DROP_CHANCE) {
      const tpl = this.rng.pick(IRON_WEAPONS);
      const res = addWeaponToInventory(this.metaSave, { templateId: tpl.id, quality: 'iron' });
      if (res.weapon) this.droppedWeapons.push(res.weapon);
      this._emit('drop_weapon', { weapon: res.weapon });
    }

    // Endless boss fragment reward every 10 waves
    if (this.mode === 'endless' && this.wave % 10 === 0) {
      this._grantFragments(5);
    }

    // Training mode stays on selected wave and loops back to prep
    if (this.mode === 'training') {
      this.phase = 'prep';
      this.prepTimer = 9999;
      this._emit('wave_clear', { wave: this.wave });
      this.saveProgress();
      return;
    }

    // Campaign win check on wave 20
    if (this.mode === 'campaign' && this.wave >= CONSTANTS.MAX_WAVES) {
      this._finishBattle('win');
      return;
    }

    // Story mode win check on maxWaves
    if (this.mode === 'story' && this.wave >= this.maxWaves) {
      if (this.storyState?.siegeGate?.active && !this.storyState.siegeGate.destroyed) {
        this.storyState.siegeGate.hp = 0;
        this.storyState.siegeGate.destroyed = true;
      }
      this._finishBattle('win');
      return;
    }

    // Endless achievements check
    if (this.mode === 'endless') {
      const curBest = this.metaSave.endlessBest[this.mapId] || 0;
      if (this.wave > curBest) this.metaSave.endlessBest[this.mapId] = this.wave;
      if (this.wave >= 20 && unlockAchievement(this.metaSave, 'endless_20')) this.battleAchievements.push('endless_20');
      if (this.wave >= 40 && unlockAchievement(this.metaSave, 'endless_40')) this.battleAchievements.push('endless_40');
    }

    this.wave++;
    this._emit('wave_clear', { wave: this.wave - 1 });

    // Kit selection every 4 waves (after waves 4, 8, 12, 16)
    if ((this.wave - 1) % 4 === 0) {
      const available = KITS.filter(k => !(k.id === 'pick' && this.isBenchFull()) && !(this.mode === 'story' && k.id === 'seek'));
      const pool = [...available];
      const picks = [];
      for (let i = 0; i < 3 && pool.length > 0; i++) {
        const idx = Math.floor(this.rng.next() * pool.length);
        picks.push(pool.splice(idx, 1)[0].id);
      }
      this.pendingKitChoices = picks;
      this.phase = 'kit';
      this._emit('kit_offer', { choices: picks });
      this.saveProgress();
      return;
    }

    this.phase = 'prep';
    this.prepTimer = CONSTANTS.PREP_NEXT_WAVE;
    this.saveProgress();
  }

  selectKit(kitId) {
    if (this.phase !== 'kit' || !this.pendingKitChoices?.includes(kitId)) return false;

    if (kitId === 'pick') {
      if (this.isBenchFull()) return false;
      this.pickingCharModal = true;
      this._emit('kit_pick_char', {});
      this.saveProgress();
      return true;
    }

    this._applyKit(kitId);
    this.pendingKitChoices = null;
    this.phase = 'prep';
    this.prepTimer = CONSTANTS.PREP_NEXT_WAVE;
    this._emit('kit_chosen', { kitId });
    this.saveProgress();
    return true;
  }

  getFormationPickableChars() {
    const set = new Set();
    for (const gid of this.formationGroups) {
      const grp = GROUP_MAP[gid];
      if (grp) {
        GENERAL_MAP[grp.mainId].glyphs.forEach(c => set.add(c));
        GENERAL_MAP[grp.juniorId].glyphs.forEach(c => set.add(c));
      }
    }
    return Array.from(set);
  }

  confirmPickChar(char) {
    if (!this.pickingCharModal || this.isBenchFull()) return false;
    const emptyIdx = this.bench.findIndex(s => s === null);
    this.bench[emptyIdx] = this._makeTile(char, 'name', null, 1, false);
    this.pickingCharModal = false;
    this.pendingKitChoices = null;
    this.phase = 'prep';
    this.prepTimer = CONSTANTS.PREP_NEXT_WAVE;
    this._emit('kit_chosen', { kitId: 'pick', char });
    this.saveProgress();
    return true;
  }

  _applyKit(kitId) {
    switch (kitId) {
      case 'fire': this.kits.nextWaveFire = true; break;
      case 'discount': this.kits.discountStacks++; break;
      case 'food': this.food += 60; break;
      case 'drum': this.kits.drumStacks++; break;
      case 'wall': this.maxHp++; this.hp++; break;
      case 'seek': this.kits.seekCharges += 3; break;
      case 'whetstone': this.kits.whetstoneStacks++; break;
      case 'ambush': this.kits.nextBossAmbush = true; break;
      case 'gale': this.kits.galeStacks++; break;
    }
  }

  _grantFragments(amount) {
    const m = this.metaSave;
    let targetId = m.fragmentTarget;
    if (!targetId || m.ownedFamed.includes(targetId)) {
      // Pick unowned famed weapon from current map
      const unowned = (this.map.famedIds || []).filter(fid => !m.ownedFamed.includes(fid));
      if (unowned.length > 0) {
        targetId = this.rng.pick(unowned);
      } else {
        // Fallback: all famed from this map owned -> convert to iron
        const ironGain = amount;
        m.iron += ironGain;
        return { famedId: null, amount: 0, ironGain };
      }
    }
    m.fragments[targetId] = (m.fragments[targetId] || 0) + amount;
    return { famedId: targetId, amount, ironGain: 0 };
  }

  _finishBattle(result) {
    this.phase = 'ended';
    this.result = result;
    clearBattleSave();

    const summary = {
      result,
      stars: 0,
      droppedWeapons: this.droppedWeapons,
      fragments: null,
      unlockedGroups: [],
      unlockedSkin: null,
      firstClearFamedOptions: null,
      achievements: [...this.battleAchievements],
    };

    if (result === 'win' && this.mode === 'campaign') {
      // Star rating (Section 7.2)
      const lost = this.maxHp - this.hp;
      const stars = lost <= 0 ? 3 : (lost === 1 ? 2 : 1);
      summary.stars = stars;

      const prevProg = this.metaSave.mapProgress[this.mapId] || { cleared: false, bestDiff: null, bestStars: 0, firstClearFamedClaimed: false };
      const diffRank = { normal: 1, hard: 2, shura: 3 };
      const bestDiff = (!prevProg.bestDiff || diffRank[this.difficulty] > diffRank[prevProg.bestDiff])
        ? this.difficulty
        : prevProg.bestDiff;

      const isFirstClear = !prevProg.cleared;
      this.metaSave.mapProgress[this.mapId] = {
        cleared: true,
        bestDiff,
        bestStars: Math.max(prevProg.bestStars || 0, stars),
        firstClearFamedClaimed: prevProg.firstClearFamedClaimed || false,
      };

      // Unlock generals on first clear
      if (isFirstClear && this.map.unlockGroups) {
        for (const gid of this.map.unlockGroups) {
          if (!this.metaSave.unlockedGroups.includes(gid)) {
            this.metaSave.unlockedGroups.push(gid);
            summary.unlockedGroups.push(gid);
          }
        }
      }

      // First clear famed weapon 3-choose-1 (Maps 1..6)
      if (!this.metaSave.mapProgress[this.mapId].firstClearFamedClaimed && this.map.famedIds?.length) {
        const unowned = this.map.famedIds.filter(fid => !this.metaSave.ownedFamed.includes(fid));
        if (unowned.length > 0) {
          summary.firstClearFamedOptions = unowned;
        } else {
          this.metaSave.mapProgress[this.mapId].firstClearFamedClaimed = true;
        }
      }

      // Boss fragments: (5..8) * diffMult
      const fragBase = this.rng.int(CONSTANTS.MIN_FRAG_DROP, CONSTANTS.MAX_FRAG_DROP);
      const fragMult = CONSTANTS.DIFFICULTY[this.difficulty]?.fragMult || 1;
      summary.fragments = this._grantFragments(fragBase * fragMult);

      // Skin unlock on Hard or Shura
      if (this.difficulty === 'hard' || this.difficulty === 'shura') {
        const skinId = this.mapId.split('_')[1];
        if (skinId && !this.metaSave.unlockedSkins.includes(skinId)) {
          this.metaSave.unlockedSkins.push(skinId);
          summary.unlockedSkin = skinId;
          if (unlockAchievement(this.metaSave, 'first_skin')) summary.achievements.push('first_skin');
        }
      }

      // Achievements
      const clearAchMap = {
        '01_kokin': 'clear_01',
        '02_kanto': 'clear_02',
        '03_sekiheki': 'clear_03',
        '04_okehazama': 'clear_04',
        '05_nagashino': 'clear_05',
        '06_sekigahara': 'clear_06',
        '07_ranse': 'clear_07',
      };
      const cAch = clearAchMap[this.mapId];
      if (cAch && unlockAchievement(this.metaSave, cAch)) summary.achievements.push(cAch);
      if (this.difficulty === 'hard' && unlockAchievement(this.metaSave, 'clear_hard')) summary.achievements.push('clear_hard');
      if (this.difficulty === 'shura' && unlockAchievement(this.metaSave, 'clear_shura')) summary.achievements.push('clear_shura');
      if (stars === 3 && unlockAchievement(this.metaSave, 'no_damage_clear')) summary.achievements.push('no_damage_clear');

      const mainIds = ['01_kokin', '02_kanto', '03_sekiheki', '04_okehazama', '05_nagashino', '06_sekigahara'];
      if (mainIds.every(id => (this.metaSave.mapProgress[id]?.bestStars || 0) >= 3)) {
        if (unlockAchievement(this.metaSave, 'perfect_campaign')) summary.achievements.push('perfect_campaign');
      }
    } else if (result === 'win' && this.mode === 'story' && this.chapterId) {
      const lost = this.maxHp - this.hp;
      const stars = lost <= 0 ? 3 : (lost === 1 ? 2 : 1);
      summary.stars = stars;
      let isIfEnding = false;
      if (this.chapterId === 'shu_16' && this.storyState?.sevenStarLamp?.weiyanBlocked && this.hp >= this.maxHp) {
        isIfEnding = true;
      } else if (this.chapterId === 'oda_16' && (this.storyState?.escapePath?.segments || 0) >= 8 && this.hp >= this.maxHp) {
        isIfEnding = true;
      }
      summary.isIfEnding = isIfEnding;
      summary.storyClear = recordStoryClear(this.metaSave, this.chapterId, stars, isIfEnding);
    } else if (result === 'lose' && this.mode === 'endless') {
      const curBest = this.metaSave.endlessBest[this.mapId] || 0;
      if (this.wave > curBest) this.metaSave.endlessBest[this.mapId] = this.wave;
    }

    writeSave(this.metaSave);
    this._emit('battle_end', summary);
    return summary;
  }

  claimFirstClearFamed(famedId) {
    const prog = this.metaSave.mapProgress[this.mapId];
    if (!prog || prog.firstClearFamedClaimed) return false;
    prog.firstClearFamedClaimed = true;
    addWeaponToInventory(this.metaSave, { templateId: famedId, quality: 'famed' });
    writeSave(this.metaSave);
    return true;
  }
}
