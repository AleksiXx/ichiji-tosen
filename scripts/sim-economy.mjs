// Economy & DPS simulation script (used before & after balance tuning)
import { BattleEngine } from '../src/engine/battle.js';
import { createDefaultSave } from '../src/engine/save.js';
import { MAPS } from '../src/data/maps.js';
import { STORY_CHAPTERS } from '../src/data/storyChapters.js';
import { GENERAL_MAP } from '../src/data/generals.js';
import { CONSTANTS } from '../src/data/constants.js';
import { canPlaceTile } from '../src/engine/formation.js';

globalThis.localStorage = globalThis.localStorage || {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); },
  removeItem(k) { delete this._d[k]; },
};

function runBattleSim({ mapId, mode = 'campaign', chapterId = null, maxSimWaves = 20, seed = 42, usePrep = false }) {
  const save = createDefaultSave();
  save.unlockedGroups = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin', 'hideyoshi', 'ieyasu'];
  save.formation = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin', 'hideyoshi', 'ieyasu'];
  const engine = new BattleEngine({ mapId, mode, chapterId, difficulty: 'normal', metaSave: save, seed });

  let incomeInitial = engine.food;
  let incomeKills = 0;
  let incomeWaveEnd = 0;
  let incomeHideyoshi = 0;
  let incomeEvents = 0;
  let spendRecruit = 0;
  let spendHoe = 0;
  let spendPrep = 0;
  let spendTorch = 0;
  let wave1EndFood = null;
  let prepCounter = 0;

  // Hook food changes via events & wave tracking
  const origOnWaveClear = engine._onWaveClear.bind(engine);
  engine._onWaveClear = function () {
    const before = this.food;
    origOnWaveClear();
    const after = this.food;
    const hy = this.hasGeneralOnBoard('hideyoshi') ? (CONSTANTS.HIDEYOSHI_WAVE_FOOD ?? 3) : 0;
    incomeHideyoshi += hy;
    incomeWaveEnd += Math.max(0, (after - before) - hy);
    if (this.wave === 1 && wave1EndFood === null) wave1EndFood = this.food;
  };

  engine.onEvent = (type, payload) => {
    if (type === 'enemy_die' && payload?.food) incomeKills += payload.food;
  };

  // Monkey-patch _grantKillFood or track kill food from enemies
  const origUpdate = engine.step.bind(engine);
  const act = () => {
    if (engine.phase === 'kit' && engine.pendingKitChoices) {
      if (usePrep && engine.kitRerollsUsed === 0 && engine.food >= (CONSTANTS.KIT_REROLL_COST || 15) + 30 && typeof engine.rerollKits === 'function') {
        const b = engine.food;
        if (engine.rerollKits()) spendPrep += (b - engine.food);
      }
      const c = engine.pendingKitChoices.find(k => k !== 'pick') || engine.pendingKitChoices[0];
      if (c === 'pick') {
        engine.selectKit('pick');
        const ch = engine.getFormationPickableChars()[0];
        if (ch) engine.confirmPickChar(ch);
      } else {
        engine.selectKit(c);
      }
    }
    // Merge identical tiles on bench
    for (let b1 = 0; b1 < CONSTANTS.BENCH_SIZE; b1++) {
      const t1 = engine.bench[b1];
      if (!t1 || t1.level >= 5) continue;
      for (let b2 = b1 + 1; b2 < CONSTANTS.BENCH_SIZE; b2++) {
        const t2 = engine.bench[b2];
        if (t2 && t2.char === t1.char && t2.level === t1.level) {
          engine.moveTile({ type: 'bench', index: b2 }, { type: 'bench', index: b1 });
          break;
        }
      }
    }
    // Merge identical troops on board
    for (let r1 = 0; r1 < CONSTANTS.BOARD_ROWS; r1++) {
      for (let c1 = 0; c1 < CONSTANTS.BOARD_COLS; c1++) {
        const t1 = engine.board[r1][c1];
        if (!t1 || t1.kind !== 'troop' || t1.level >= 5) continue;
        for (let r2 = r1; r2 < CONSTANTS.BOARD_ROWS; r2++) {
          for (let c2 = (r2 === r1 ? c1 + 1 : 0); c2 < CONSTANTS.BOARD_COLS; c2++) {
            const t2 = engine.board[r2][c2];
            if (t2 && t2.char === t1.char && t2.level === t1.level) {
              engine.moveTile({ type: 'board', col: c2, row: r2 }, { type: 'board', col: c1, row: r1 });
              break;
            }
          }
        }
      }
    }
    // Recruit & place
    while (!engine.isBenchFull() && engine.food >= engine.getRecruitCost() && engine.phase !== 'ended') {
      const cost = engine.getRecruitCost();
      const res = engine.recruit();
      if (!res.ok) break;
      spendRecruit += cost;
    }
    for (let bi = 0; bi < engine.bench.length; bi++) {
      const tile = engine.bench[bi];
      if (!tile) continue;
      let placed = false;
      // 1. Feed to formed general
      if (engine.formedGenerals.length > 0) {
        for (const fg of engine.formedGenerals) {
          const fc = fg.cells[0];
          const res = engine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: fc[0], row: fc[1] });
          if (res.ok && res.action === 'feed') { placed = true; break; }
        }
      }
      if (placed) continue;
      // 2. If name tile, try placing next to an unformed partner on board
      if (tile.kind === 'name') {
        for (const key of engine.reclaimedCells) {
          const [c, r] = key.split(',').map(Number);
          const bt = engine.board[r][c];
          if (!bt || bt.kind !== 'name' || engine.getFormedAt(c, r)) continue;
          for (const [ac, ar] of [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]]) {
            if (engine.isCellReclaimed(ac, ar) && !engine.board[ar]?.[ac] && canPlaceTile(engine.map.grid, ac, ar)) {
              const res = engine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: ac, row: ar });
              if (res.ok && res.action === 'form') { placed = true; break; }
              if (res.ok) { placed = true; break; }
            }
          }
          if (placed) break;
        }
      }
      // 3. Place on any empty reclaimed cell
      if (!placed) {
        for (const key of engine.reclaimedCells) {
          const [c, r] = key.split(',').map(Number);
          if (!engine.board[r][c] && canPlaceTile(engine.map.grid, c, r)) {
            if (engine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: c, row: r }).ok) { placed = true; break; }
          }
        }
      }
      if (!placed && engine.isBenchFull()) {
        engine.sellTile({ type: 'bench', index: bi });
      }
    }
    // Use hoes if available or buy if rich
    if (engine.hasUntilledLand() && (engine.hoes > 0 || (engine.food > 80 && engine.reclaimedCells.size < 18))) {
      if (engine.hoes <= 0) {
        const b = engine.food;
        if (engine.buyHoe().ok) spendHoe += (b - engine.food);
      }
      if (engine.hoes > 0) {
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          let done = false;
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (engine.map.grid[r][c] === '.' && !engine.isCellReclaimed(c, r)) {
              if (engine.tillCell(c, r).ok) { done = true; break; }
            }
          }
          if (done) break;
        }
      }
    }
    // Prep reroll/swap outlet in prep phase
    if (usePrep && engine.phase === 'prep' && engine.food >= 35 && prepCounter < 6) {
      const tIdx = engine.bench.findIndex(t => t && t.kind === 'troop');
      const aIdx = engine.bench.findIndex(t => t !== null);
      if (tIdx >= 0 && typeof engine.prepSwapTroopTile === 'function') {
        const b = engine.food;
        if (engine.prepSwapTroopTile(tIdx).ok) { spendPrep += (b - engine.food); prepCounter++; }
      } else if (aIdx >= 0 && typeof engine.prepRerollBenchTile === 'function') {
        const b = engine.food;
        if (engine.prepRerollBenchTile(aIdx).ok) { spendPrep += (b - engine.food); prepCounter++; }
      }
    }
  };

  let steps = 0;
  while (engine.phase !== 'ended' && engine.wave <= maxSimWaves && steps < 30000) {
    act();
    if (engine.phase === 'prep') engine.startWaveEarly();
    const beforeFood = engine.food;
    origUpdate(0.1);
    steps++;
    // Track kill food / event food when wave is running
    const diff = engine.food - beforeFood;
    if (diff > 0 && engine.phase === 'wave') {
      incomeKills += diff;
    }
  }

  const totalIncome = incomeInitial + incomeKills + incomeWaveEnd + incomeHideyoshi;
  const totalSpend = spendRecruit + spendHoe + spendPrep + spendTorch;
  return {
    id: chapterId || mapId,
    mode,
    waves: Math.min(engine.wave, maxSimWaves),
    result: engine.result || 'ongoing',
    incomeInitial,
    incomeKills,
    incomeWaveEnd,
    totalIncome,
    spendRecruit,
    spendHoe,
    spendPrep,
    totalSpend,
    foodLeft: engine.food,
    wave1EndFood: wave1EndFood ?? engine.food,
    ratio: totalSpend > 0 ? +(totalIncome / totalSpend).toFixed(2) : 0,
  };
}

function measureDps() {
  const save = createDefaultSave();
  save.unlockedGroups = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'hideyoshi', 'ieyasu'];
  save.formation = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'hideyoshi', 'ieyasu'];

  // 1. Solo Lv5 Liu Bei (no bonds)
  const eSolo = new BattleEngine({ mapId: '01_kokin', mode: 'campaign', metaSave: save, seed: 1 });
  const gLb = GENERAL_MAP.liubei;
  const soloFormed = { key: 'solo_lb', generalId: 'liubei', level: 5, cells: [[2, 1], [3, 1]], heritage: false };
  eSolo.formedGenerals = [soloFormed];
  const sSolo = eSolo._getUnitStats(soloFormed);

  // 2. Lv3 Taoyuan trio (liubei + guanyu + zhangfei)
  const eTao = new BattleEngine({ mapId: '01_kokin', mode: 'campaign', metaSave: save, seed: 1 });
  const fLb = { key: 't_lb', generalId: 'liubei', level: 3, cells: [[2, 1], [3, 1]], heritage: false };
  const fGy = { key: 't_gy', generalId: 'guanyu', level: 3, cells: [[2, 2], [3, 2]], heritage: false };
  const fZf = { key: 't_zf', generalId: 'zhangfei', level: 3, cells: [[2, 3], [3, 3]], heritage: false };
  eTao.formedGenerals = [fLb, fGy, fZf];
  eTao.activeBonds = [{ bond: { id: 'taoyuan' }, members: [fLb, fGy, fZf] }];
  const taoDps = [fLb, fGy, fZf].reduce((sum, f) => {
    const st = eTao._getUnitStats(f);
    return sum + st.atk / st.interval;
  }, 0);

  // 3. Lv3 Three Unifiers trio (nobunaga + hideyoshi + ieyasu)
  const eTri = new BattleEngine({ mapId: '04_okehazama', mode: 'campaign', metaSave: save, seed: 1 });
  const fNb = { key: 'u_nb', generalId: 'nobunaga', level: 3, cells: [[2, 1], [3, 1]], heritage: false };
  const fHy = { key: 'u_hy', generalId: 'hideyoshi', level: 3, cells: [[2, 2], [3, 2]], heritage: false };
  const fIy = { key: 'u_iy', generalId: 'ieyasu', level: 3, cells: [[2, 3], [3, 3]], heritage: false };
  eTri.formedGenerals = [fNb, fHy, fIy];
  eTri.activeBonds = [{ bond: { id: 'three_unifiers' }, members: [fNb, fHy, fIy] }];
  const triDps = [fNb, fHy, fIy].reduce((sum, f) => {
    const st = eTri._getUnitStats(f);
    return sum + st.atk / st.interval;
  }, 0);

  return {
    soloLv5_LiuBei: { atk: Math.round(sSolo.atk), spd: +(1 / sSolo.interval).toFixed(2), dps: Math.round(sSolo.atk / sSolo.interval) },
    bondLv3_Taoyuan_totalDps: Math.round(taoDps),
    bondLv3_ThreeUnifiers_totalDps: Math.round(triDps),
  };
}

console.log('=== ECONOMY SIMULATION (WITH PREP OUTLET) ===');
const rows = [
  runBattleSim({ mapId: '01_kokin', mode: 'campaign', usePrep: true }),
  runBattleSim({ mapId: '02_kanto', mode: 'campaign', usePrep: true }),
  runBattleSim({ mapId: '03_sekiheki', mode: 'campaign', usePrep: true }),
  runBattleSim({ mapId: '04_okehazama', mode: 'campaign', usePrep: true }),
  runBattleSim({ mapId: '05_nagashino', mode: 'campaign', usePrep: true }),
  runBattleSim({ mapId: '06_sekigahara', mode: 'campaign', usePrep: true }),
  runBattleSim({ mapId: '07_ranse', mode: 'campaign', usePrep: true }),
  runBattleSim({ mapId: '01_kokin', mode: 'training', maxSimWaves: 3 }),
  runBattleSim({ mapId: '01_kokin', mode: 'endless', maxSimWaves: 20, usePrep: true }),
  runBattleSim({ mapId: '01_kokin', mode: 'story', chapterId: 'shu_01', usePrep: true }),
  runBattleSim({ mapId: '03_sekiheki', mode: 'story', chapterId: 'shu_07', usePrep: true }),
  runBattleSim({ mapId: '11_shu_wuzhang', mode: 'story', chapterId: 'shu_16', maxSimWaves: 30, usePrep: true }),
  runBattleSim({ mapId: '12_jp_castle', mode: 'story', chapterId: 'oda_01', usePrep: true }),
  runBattleSim({ mapId: '05_nagashino', mode: 'story', chapterId: 'oda_12', usePrep: true }),
  runBattleSim({ mapId: '13_jp_honnoji', mode: 'story', chapterId: 'oda_16', maxSimWaves: 30, usePrep: true }),
];
for (const r of rows) {
  console.log(`${r.mode.padEnd(9)} ${r.id.padEnd(14)} w=${String(r.waves).padStart(2)} w1=${String(r.wave1EndFood).padStart(3)} init=${String(r.incomeInitial).padStart(3)} kill=${String(r.incomeKills).padStart(4)} wave=${String(r.incomeWaveEnd).padStart(4)} | inc=${String(r.totalIncome).padStart(4)} spend=${String(r.totalSpend).padStart(4)} left=${String(r.foodLeft).padStart(4)} ratio=${r.ratio}x`);
}
console.log('=== DPS COMPARISON ===');
console.log(JSON.stringify(measureDps(), null, 2));
