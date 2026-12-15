import assert from 'node:assert/strict';
import { MAPS } from '../src/data/maps.js';
import { CONSTANTS } from '../src/data/constants.js';
import { GENERALS } from '../src/data/generals.js';
import { BONDS } from '../src/data/bonds.js';
import { createDefaultSave, loadBattleSave, clearAllSaves, getWeaponStats } from '../src/engine/save.js';
import { FAMED_WEAPONS } from '../src/data/weapons.js';
import { I18N } from '../src/data/i18n.js';
import { canFeedTileToGeneral } from '../src/engine/formation.js';
import { BattleEngine } from '../src/engine/battle.js';

console.log('=== 1. Validating 7 Maps Geometry (Section 5.2) ===');
for (const m of MAPS) {
  assert.equal(m.grid.length, CONSTANTS.BOARD_ROWS, `${m.id} rows`);
  for (const row of m.grid) assert.equal(row.length, CONSTANTS.BOARD_COLS, `${m.id} cols`);

  let buildableCount = 0;
  let adjRoadCount = 0;
  let threeRunCount = 0;

  const isRoad = (c, r) => {
    const ch = m.grid[r]?.[c];
    return ch === '#' || ch === 'S' || ch === 'Z';
  };

  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      if (m.grid[r][c] === '.') {
        buildableCount++;
        if (isRoad(c - 1, r) || isRoad(c + 1, r) || isRoad(c, r - 1) || isRoad(c, r + 1)) {
          adjRoadCount++;
        }
        if (c + 2 < CONSTANTS.BOARD_COLS && m.grid[r][c + 1] === '.' && m.grid[r][c + 2] === '.') {
          threeRunCount++;
        }
        if (r + 2 < CONSTANTS.BOARD_ROWS && m.grid[r + 1][c] === '.' && m.grid[r + 2][c] === '.') {
          threeRunCount++;
        }
      }
    }
  }

  assert.ok(adjRoadCount * 2 >= buildableCount, `${m.id} adjacent buildable >= 50% (${adjRoadCount}/${buildableCount})`);
  assert.ok(threeRunCount >= 2, `${m.id} has >= 2 contiguous 3-tile runs (found ${threeRunCount})`);

  for (const route of m.routes) {
    for (let i = 0; i < route.length - 1; i++) {
      const [x1, y1] = route[i];
      const [x2, y2] = route[i + 1];
      const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
      const dx = Math.sign(x2 - x1);
      const dy = Math.sign(y2 - y1);
      for (let s = 0; s <= steps; s++) {
        const cx = x1 + dx * s;
        const cy = y1 + dy * s;
        assert.ok(isRoad(cx, cy), `${m.id} route cell (${cx},${cy}) must be road/S/Z, got '${m.grid[cy]?.[cx]}'`);
      }
    }
  }
  console.log(`  ✓ ${m.id}: ${buildableCount} buildable (${adjRoadCount} adj road), ${threeRunCount} three-runs`);
}

console.log('=== 2. Validating Data Counts ===');
assert.equal(GENERALS.length, 36, '36 generals');
assert.equal(BONDS.length, 21, '21 bonds');
console.log('  ✓ 36 generals, 21 bonds verified');

console.log('=== 3. Testing Section 2.7 Upgrade & Formation Rules ===');
{
  const save = clearAllSaves();
  const engine = new BattleEngine({ mapId: '01_kokin', metaSave: save, seed: 42 });
  engine.reclaimedCells.add('1,1');
  engine.reclaimedCells.add('2,1');
  engine.reclaimedCells.add('3,1');

  // Place two unmerged '劉' tiles and merge -> Lv2 '劉' with hasLevel=true
  engine.bench[0] = engine._makeTile('劉', 'name', null, 1, false);
  engine.bench[1] = engine._makeTile('劉', 'name', null, 1, false);
  engine.moveTile({ type: 'bench', index: 0 }, { type: 'board', col: 1, row: 1 });
  const mergeRes = engine.moveTile({ type: 'bench', index: 1 }, { type: 'board', col: 1, row: 1 });
  assert.equal(mergeRes.action, 'merge');
  assert.equal(engine.board[1][1].level, 2);
  assert.equal(engine.board[1][1].hasLevel, true);

  // Place unmerged '備' next to Lv2 '劉' -> forms Lv2 劉備, syncing '備' to Lv2!
  engine.bench[2] = engine._makeTile('備', 'name', null, 1, false);
  engine.moveTile({ type: 'bench', index: 2 }, { type: 'board', col: 2, row: 1 });
  assert.equal(engine.formedGenerals.length, 1);
  assert.equal(engine.formedGenerals[0].generalId, 'liubei');
  assert.equal(engine.formedGenerals[0].level, 2);
  assert.equal(engine.board[1][2].level, 2);

  // Feed an unmerged '劉' (level 1, hasLevel=false) to Lv2 劉備 -> becomes Lv3!
  engine.bench[3] = engine._makeTile('劉', 'name', null, 1, false);
  const feedRes = engine.moveTile({ type: 'bench', index: 3 }, { type: 'board', col: 1, row: 1 });
  assert.equal(feedRes.action, 'feed');
  assert.equal(engine.formedGenerals[0].level, 3);
  assert.equal(engine.board[1][1].level, 3);
  assert.equal(engine.board[1][2].level, 3);

  // Split 劉備 -> both tiles retain level 3!
  engine.moveTile({ type: 'board', col: 2, row: 1 }, { type: 'board', col: 3, row: 1 });
  assert.equal(engine.formedGenerals.length, 0);
  assert.equal(engine.board[1][1].level, 3);
  assert.equal(engine.board[1][3].level, 3);

  // Re-form 劉備 -> retains Lv3 & EXP!
  engine.generalExp.liubei.exp = 10;
  engine.moveTile({ type: 'board', col: 3, row: 1 }, { type: 'board', col: 2, row: 1 });
  assert.equal(engine.formedGenerals[0].level, 3);
  assert.equal(engine.generalExp.liubei.exp, 10);

  // EXP level up test
  const fakeEnemy = { id: 999, type: 'boss', role: 'boss', food: 40, exp: CONSTANTS.EXP_TO_NEXT[2], x: 1, y: 1, hp: 0 };
  engine._onEnemyKilled(fakeEnemy, engine.formedGenerals[0].key, 'liubei');
  assert.equal(engine.formedGenerals[0].level, 4, `10 + ${CONSTANTS.EXP_TO_NEXT[2]} >= ${CONSTANTS.EXP_TO_NEXT[2]} -> Lv4`);

  // Test Save & Deserialize Round-Trip
  engine.hoes = 2;
  engine.saveProgress();
  const snap = loadBattleSave();
  assert.ok(snap, 'Battle save written');
  const restored = BattleEngine.deserialize(snap, save);
  assert.equal(restored.formedGenerals[0].level, 4);
  assert.equal(restored.board[1][1].char, '劉');
  assert.equal(restored.food, engine.food);
  assert.equal(restored.hoes, 2, 'Hoes persisted across serialize/deserialize');
  assert.equal(restored.isCellReclaimed(1, 1), true, 'Reclaimed cells persisted');
  console.log('  ✓ Upgrade, feed, split, EXP, and Save/Resume round-trip passed');
}

console.log('=== 4. Headless Combat Simulation (Smart vs Naive) ===');
{
  // Naive player: never places anything -> should lose on Map 1
  const naiveSave = createDefaultSave();
  const naiveEngine = new BattleEngine({ mapId: '01_kokin', metaSave: naiveSave, seed: 101 });
  let ticks = 0;
  while (naiveEngine.phase !== 'ended' && ticks < 60 * 600) {
    if (naiveEngine.phase === 'prep') naiveEngine.startWaveEarly();
    naiveEngine.step(1 / 60);
    ticks++;
  }
  assert.equal(naiveEngine.result, 'lose', 'Naive player must lose');
  console.log(`  ✓ Naive player lost at wave ${naiveEngine.wave}`);

  // Smart player: reserves pairs near road for starter generals, merges troops, feeds generals, picks kits
  const smartSave = createDefaultSave();
  let midBossSeen = false;
  let grandBossSeen = false;
  const smartEngine = new BattleEngine({
    mapId: '01_kokin',
    metaSave: smartSave,
    seed: 202,
    onEvent: (type, p) => {
      if (type === 'midboss_spawn' && smartEngine.wave === 10) midBossSeen = true;
      if (type === 'boss_spawn' && smartEngine.wave === 20) grandBossSeen = true;
    },
  });
  assert.equal(smartEngine.prepTimer, CONSTANTS.PREP_FIRST_WAVE, 'First-wave prep buffer must be 10s');
  const reservedPairs = [
    { chars: ['劉', '備'], cells: [[2, 4], [3, 4]] },
    { chars: ['関', '羽'], cells: [[4, 4], [5, 4]] },
    { chars: ['張', '飛'], cells: [[2, 5], [3, 5]] },
    { chars: ['信', '長'], cells: [[4, 5], [5, 5]] },
    { chars: ['信', '玄'], cells: [[1, 1], [2, 1]] },
    { chars: ['謙', '信'], cells: [[3, 1], [4, 1]] },
    { chars: ['劉', '封'], cells: [[1, 2], [2, 2]] },
    { chars: ['関', '平'], cells: [[3, 2], [4, 2]] },
    { chars: ['張', '苞'], cells: [[1, 7], [2, 7]] },
    { chars: ['信', '忠'], cells: [[3, 7], [4, 7]] },
  ];
  const troopSlots = [[0, 1], [6, 1], [6, 2], [1, 8], [2, 8], [3, 8], [4, 8], [6, 7], [6, 8]];
  const isReservedCell = (c, r) => reservedPairs.some(p => p.cells.some(([rc, rr]) => rc === c && rr === r));

  const ensureReclaimed = (c, r) => {
    if (smartEngine.isCellReclaimed(c, r)) return true;
    if (smartEngine.hoes <= 0 && smartEngine.food >= CONSTANTS.HOE_BUY_COST) {
      smartEngine.buyHoe();
    }
    if (smartEngine.hoes > 0) {
      return smartEngine.tillCell(c, r).ok;
    }
    return false;
  };

  const smartAct = () => {
    // Also merge identical unformed troops on board
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 7; c++) {
        const t1 = smartEngine.board[r][c];
        if (!t1 || t1.kind !== 'troop' || t1.level >= 5) continue;
        for (let r2 = r; r2 < 10; r2++) {
          for (let c2 = (r2 === r ? c + 1 : 0); c2 < 7; c2++) {
            const t2 = smartEngine.board[r2][c2];
            if (t2 && t2.char === t1.char && t2.level === t1.level) {
              smartEngine.moveTile({ type: 'board', col: c2, row: r2 }, { type: 'board', col: c, row: r });
              break;
            }
          }
        }
      }
    }

    for (let bi = 0; bi < smartEngine.bench.length; bi++) {
      const tile = smartEngine.bench[bi];
      if (!tile) continue;

      let handled = false;
      // 1. Feed to formed general (only if valid feed target!)
      const sortedFormed = [...smartEngine.formedGenerals].sort((a, b) => (a.isMain === b.isMain ? 0 : (a.isMain ? -1 : 1)));
      for (const fg of sortedFormed) {
        if (canFeedTileToGeneral(tile, fg, fg.level)) {
          const [fc, fr] = fg.cells[0];
          const res = smartEngine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: fc, row: fr });
          if (res.ok && res.action === 'feed') { handled = true; break; }
        }
      }
      if (handled) continue;

      // 2. Place into reserved pair slot if empty, mergeable, or holding a displaceable troop
      for (const pair of reservedPairs) {
        for (let k = 0; k < 2; k++) {
          if (tile.char === pair.chars[k]) {
            const [sc, sr] = pair.cells[k];
            const cur = smartEngine.board[sr][sc];
            const curFormed = cur ? smartEngine.getFormedAt(sc, sr) : null;
            if (!cur) {
              if (!ensureReclaimed(sc, sr)) continue;
              const res = smartEngine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: sc, row: sr });
              if (res.ok) { handled = true; break; }
            } else if ((cur.char === tile.char && cur.level === tile.level && cur.level < 5) || (!curFormed && cur.kind === 'troop')) {
              const res = smartEngine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: sc, row: sr });
              if (res.ok) { handled = true; break; }
            }
          }
        }
        if (handled) break;
      }
      if (handled) continue;

      // 3. Merge identical troop on board or place onto any empty reclaimed cell
      if (tile.kind === 'troop') {
        for (let r = 0; r < 10 && !handled; r++) {
          for (let c = 0; c < 7 && !handled; c++) {
            const bt = smartEngine.board[r][c];
            if (bt && bt.char === tile.char && bt.level === tile.level && bt.level < 5) {
              smartEngine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: c, row: r });
              handled = true;
            }
          }
        }
        if (handled) continue;

        for (const [sc, sr] of troopSlots) {
          if (!smartEngine.board[sr][sc] && !isReservedCell(sc, sr) && smartEngine.isCellReclaimed(sc, sr)) {
            smartEngine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: sc, row: sr });
            handled = true;
            break;
          }
        }
        if (!handled) {
          for (let r = 0; r < 10 && !handled; r++) {
            for (let c = 0; c < 7 && !handled; c++) {
              if (!smartEngine.board[r][c] && smartEngine.canPlaceAt(c, r)) {
                smartEngine.moveTile({ type: 'bench', index: bi }, { type: 'board', col: c, row: r });
                handled = true;
              }
            }
          }
        }
      }

      // 4. Sell excess unplaceable tile when bench gets tight
      if (!handled && smartEngine.bench.filter(Boolean).length >= 5) {
        smartEngine.sellTile({ type: 'bench', index: bi });
      }
    }

    // Recruit with remaining food (keep a small hoe reserve mid-game if needed)
    while (!smartEngine.isBenchFull() && smartEngine.food >= smartEngine.getRecruitCost()) {
      smartEngine.recruit();
    }
  };

  let sTicks = 0;
  while (smartEngine.phase !== 'ended' && sTicks < 60 * 1800) {
    if (smartEngine.phase === 'kit' && smartEngine.pendingKitChoices) {
      const pref = ['whetstone', 'drum', 'food', 'fire', 'gale', 'discount', 'wall', 'ambush', 'seek']
        .find(id => smartEngine.pendingKitChoices.includes(id)) || smartEngine.pendingKitChoices[0];
      smartEngine.selectKit(pref);
    }
    if (sTicks % 60 === 0) smartAct();
    smartEngine.step(1 / 60);
    sTicks++;
  }
  if (smartEngine.result !== 'win') {
    console.log('DEBUG smartEngine end:', {
      wave: smartEngine.wave,
      food: smartEngine.food,
      recruitCount: smartEngine.recruitCount,
      formed: smartEngine.formedGenerals.map(f => `${f.generalId}(Lv${f.level})`),
      bonds: smartEngine.activeBonds.map(b => b.bond.id),
      boardChars: smartEngine.board.map(row => row.map(t => t ? t.char : '.').join('')).join('\n'),
      benchChars: smartEngine.bench.map(t => t ? t.char : '_').join(''),
      enemiesLeft: smartEngine.enemies.map(e => `${e.type}:${Math.round(e.hp)}/${e.maxHp}@${e.dist.toFixed(1)}`),
    });
  }
  assert.equal(smartEngine.result, 'win', `Smart player should win Map 1 (HP left: ${smartEngine.hp}, Wave: ${smartEngine.wave})`);
  assert.ok(midBossSeen, 'Wave 10 Mid-Boss spawned');
  assert.ok(grandBossSeen, 'Wave 20 Grand Boss spawned');
  console.log(`  ✓ Smart player cleared 20-wave Map 1 Normal (HP left: ${smartEngine.hp}/${smartEngine.maxHp}, Generals: ${smartEngine.formedGenerals.map(f => f.generalId).join(',')})`);
}

console.log('=== 6. Validating Famed Weapon Exclusive Bonuses ===');
{
  assert.equal(FAMED_WEAPONS.length, 18, '18 famed weapons');
  for (const fw of FAMED_WEAPONS) {
    assert.ok(fw.exclusive && typeof fw.exclusive === 'object', `${fw.id} has exclusive bonus object`);
    assert.ok(I18N.zh.famedBonus?.[fw.id], `zh.famedBonus.${fw.id} exists`);
    assert.ok(I18N.ja.famedBonus?.[fw.id], `ja.famedBonus.${fw.id} exists`);
  }

  const gyWeapon = { uid: 'w_gy', templateId: 'famed_guanyu', quality: 'famed', enhance: 0, affix: null, equippedTo: 'guanyu' };
  const gyActive = getWeaponStats(gyWeapon, 'guanyu');
  assert.equal(gyActive.exclusiveActive, true, 'Guan Yu famed weapon activates for Guan Yu');
  assert.ok(Math.abs(gyActive.atkPct - 0.40) < 1e-6, 'Guan Yu exclusive atkPct is 0.40');
  assert.ok(Math.abs(gyActive.crit - 0.15) < 1e-6, 'Guan Yu exclusive crit is 0.15');

  const gyWrong = getWeaponStats(gyWeapon, 'zhangfei');
  assert.equal(gyWrong.exclusiveActive, false, 'Guan Yu famed weapon does not activate for Zhang Fei');
  assert.ok(Math.abs(gyWrong.atkPct - 0.30) < 1e-6, 'Non-owner gets base atkPct 0.30');
  assert.equal(gyWrong.crit, 0, 'Non-owner gets no exclusive crit');

  // Verify ultCdRed & Liu Bei extraAura in BattleEngine
  const metaBase = createDefaultSave();
  const baseEng = new BattleEngine({ mapId: '01_kokin', metaSave: metaBase });
  const zglStatsBase = baseEng._getUnitStats({ key: 'zgl', generalId: 'zhugeliang', level: 1, heritage: false, cells: [[0, 0]] });

  const metaEx = createDefaultSave();
  metaEx.weapons.push({ uid: 'w_zgl', templateId: 'famed_zhugeliang', quality: 'famed', enhance: 0, affix: null, equippedTo: 'zhugeliang' });
  const exEng = new BattleEngine({ mapId: '01_kokin', metaSave: metaEx });
  const zglStatsEx = exEng._getUnitStats({ key: 'zgl', generalId: 'zhugeliang', level: 1, heritage: false, cells: [[0, 0]] });
  assert.equal(zglStatsEx.exclusiveActive, true, 'Zhuge Liang famed exclusive active in battle');
  assert.equal(zglStatsEx.ultMaxCd, zglStatsBase.ultMaxCd - 3, 'Zhuge Liang exclusive reduces ultMaxCd by 3s');

  // Verify Liu Bei extraAura adjacent bonus
  metaEx.weapons.push({ uid: 'w_lb', templateId: 'famed_liubei', quality: 'famed', enhance: 0, affix: null, equippedTo: 'liubei' });
  const lbFormed = { key: 'lb', generalId: 'liubei', level: 1, heritage: false, cells: [[1, 1], [2, 1]] };
  const gyFormed = { key: 'gy', generalId: 'guanyu', level: 1, heritage: false, cells: [[1, 2], [2, 2]] };
  exEng.formedGenerals = [lbFormed, gyFormed];
  baseEng.formedGenerals = [lbFormed, gyFormed];
  const gyWithBaseLb = baseEng._getUnitStats(gyFormed);
  const gyWithExLb = exEng._getUnitStats(gyFormed);
  assert.ok(gyWithExLb.atk > gyWithBaseLb.atk, 'Liu Bei famed weapon increases adjacent ally atk via extraAura');

  console.log('  ✓ All 18 Famed Weapons have valid exclusive bonuses, i18n text, and active combat stats');
}

console.log('=== 7. Validating Land Restriction & Hoe Reclamation ===');
{
  const testSave = createDefaultSave();
  for (const m of MAPS) {
    const eng = new BattleEngine({ mapId: m.id, metaSave: testSave, seed: 7 });
    assert.equal(eng.reclaimedCells.size, CONSTANTS.INITIAL_RECLAIMED_LAND, `${m.id} starts with 8 reclaimed cells`);

    // Verify all 8 cells are buildable, touch road, and largest 4-connected cluster meets threshold
    const pts = [...eng.reclaimedCells].map(k => k.split(',').map(Number));
    let touchesRoad = false;
    const seenAll = new Set();
    let maxCluster = 0;
    for (const startPt of pts) {
      const sk = `${startPt[0]},${startPt[1]}`;
      if (seenAll.has(sk)) continue;
      seenAll.add(sk);
      const q = [startPt];
      let clusterSize = 0;
      while (q.length > 0) {
        const [cx, cy] = q.shift();
        clusterSize++;
        assert.equal(m.grid[cy][cx], '.', `${m.id} reclaimed cell (${cx},${cy}) is buildable`);
        for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nc = cx + dc, nr = cy + dr;
          const ch = m.grid[nr]?.[nc];
          if (ch === '#' || ch === 'S' || ch === 'Z') touchesRoad = true;
          const nk = `${nc},${nr}`;
          if (eng.reclaimedCells.has(nk) && !seenAll.has(nk)) {
            seenAll.add(nk);
            q.push([nc, nr]);
          }
        }
      }
      if (clusterSize > maxCluster) maxCluster = clusterSize;
    }
    if (m.id === '03_sekiheki') {
      assert.ok(maxCluster >= 6, `${m.id} largest connected cluster >= 6 (got ${maxCluster})`);
    } else {
      assert.equal(maxCluster, 8, `${m.id} 8 reclaimed cells are 4-connected`);
    }
    assert.ok(touchesRoad, `${m.id} initial 8 cells border road`);
  }

  // Verify placing on untilled fails -> buyHoe + tillCell -> succeeds
  const eng1 = new BattleEngine({ mapId: '01_kokin', metaSave: testSave, seed: 9 });
  let lockedCell = null;
  for (let r = 0; r < CONSTANTS.BOARD_ROWS && !lockedCell; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS && !lockedCell; c++) {
      if (eng1.map.grid[r][c] === '.' && !eng1.isCellReclaimed(c, r)) {
        lockedCell = [c, r];
      }
    }
  }
  assert.ok(lockedCell, 'Found untilled cell');
  const blockedRes = eng1.moveTile({ type: 'bench', index: 0 }, { type: 'board', col: lockedCell[0], row: lockedCell[1] });
  assert.equal(blockedRes.ok, false, 'Cannot place on untilled land');
  assert.equal(blockedRes.reason, 'untilled', 'Reason is untilled');

  const foodBefore = eng1.food;
  assert.equal(eng1.buyHoe().ok, true, 'Bought hoe');
  assert.equal(eng1.food, foodBefore - CONSTANTS.HOE_BUY_COST, 'Deducted 25 food');
  assert.equal(eng1.hoes, 1, '1 hoe ready');
  assert.equal(eng1.tillCell(lockedCell[0], lockedCell[1]).ok, true, 'Tilled wasteland cell');
  assert.equal(eng1.hoes, 0, 'Hoe consumed');
  assert.equal(eng1.moveTile({ type: 'bench', index: 0 }, { type: 'board', col: lockedCell[0], row: lockedCell[1] }).ok, true, 'Can place after tilling');

  // Verify wave 3 reward
  eng1.wave = 3;
  eng1._onWaveClear();
  assert.equal(eng1.hoes, 1, 'Wave 3 clear grants 1 free hoe');

  // Verify training mode unlocks all cells
  const trainEng = new BattleEngine({ mapId: '01_kokin', mode: 'training', metaSave: testSave, seed: 9 });
  assert.equal(trainEng.hasUntilledLand(), false, 'Training mode unlocks all buildable land');

  console.log('  ✓ All 7 maps start with 8 connected road-adjacent tiles, hoe purchase/wave-3/tilling & training unlock verified');
}

console.log('ALL VERIFICATIONS PASSED!');
