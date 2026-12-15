import assert from 'node:assert/strict';
import { ALL_MAPS } from '../src/data/maps.js';
import { CONSTANTS } from '../src/data/constants.js';
import { STORY_GENERALS, GENERAL_MAP } from '../src/data/generals.js';
import { STORY_CHAPTERS } from '../src/data/storyChapters.js';
import { STORY_BOSSES } from '../src/data/storyBosses.js';
import { STORY_DIALOGUES } from '../src/data/storyDialogues.js';
import { I18N } from '../src/data/i18n.js';
import { clearAllSaves, createDefaultSave, isStoryChapterUnlocked, loadBattleSave } from '../src/engine/save.js';
import { canFeedTileToGeneral } from '../src/engine/formation.js';
import { BattleEngine } from '../src/engine/battle.js';

console.log('=== 1. Validating All 9 Maps Geometry & 3-Char General Placement ===');
for (const m of ALL_MAPS) {
  assert.equal(m.grid.length, CONSTANTS.BOARD_ROWS, `${m.id} rows`);
  for (const row of m.grid) assert.equal(row.length, CONSTANTS.BOARD_COLS, `${m.id} cols`);
  let buildableCount = 0;
  let adjRoadCount = 0;
  let threeRunCount = 0;
  const isRoad = (c, r) => ['#', 'S', 'Z'].includes(m.grid[r]?.[c]);
  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      if (m.grid[r][c] === '.') {
        buildableCount++;
        if (isRoad(c - 1, r) || isRoad(c + 1, r) || isRoad(c, r - 1) || isRoad(c, r + 1)) adjRoadCount++;
        if (c + 2 < CONSTANTS.BOARD_COLS && m.grid[r][c + 1] === '.' && m.grid[r][c + 2] === '.') threeRunCount++;
        if (r + 2 < CONSTANTS.BOARD_ROWS && m.grid[r + 1][c] === '.' && m.grid[r + 2][c] === '.') threeRunCount++;
      }
    }
  }
  assert.ok(adjRoadCount * 2 >= buildableCount, `${m.id} road adj >= 50%`);
  assert.ok(threeRunCount >= 2, `${m.id} has >= 2 contiguous 3-tile runs (found ${threeRunCount})`);
  for (const route of m.routes) {
    for (let i = 0; i < route.length - 1; i++) {
      const [x1, y1] = route[i];
      const [x2, y2] = route[i + 1];
      const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
      const dx = Math.sign(x2 - x1);
      const dy = Math.sign(y2 - y1);
      for (let s = 0; s <= steps; s++) {
        assert.ok(isRoad(x1 + dx * s, y1 + dy * s), `${m.id} route (${x1 + dx * s},${y1 + dy * s})`);
      }
    }
  }
  console.log(`  ✓ ${m.id}: ${buildableCount} buildable, ${threeRunCount} three-runs`);
}

console.log('=== 2. Validating 32 Chapters, Bosses, Dialogues (zh/ja) & 10 Story Generals ===');
assert.equal(STORY_CHAPTERS.length, 32, '32 story chapters');
assert.equal(STORY_GENERALS.length, 10, '10 story generals');
for (const g of STORY_GENERALS) {
  assert.ok(I18N.zh.generals[g.id]?.name, `zh i18n for ${g.id}`);
  assert.ok(I18N.ja.generals[g.id]?.name, `ja i18n for ${g.id}`);
}
for (const ch of STORY_CHAPTERS) {
  assert.ok(STORY_BOSSES[ch.midBossId], `${ch.id} midBossId ${ch.midBossId}`);
  assert.ok(STORY_BOSSES[ch.bossId], `${ch.id} bossId ${ch.bossId}`);
  const dlg = STORY_DIALOGUES[ch.id];
  assert.ok(dlg?.start?.length > 0 && dlg?.win?.length > 0 && dlg?.lose?.length > 0, `${ch.id} dialogues`);
  for (const arr of Object.values(dlg)) {
    for (const ln of arr) {
      assert.ok(ln.text?.zh && ln.text?.ja, `${ch.id} bilingual line`);
    }
  }
}
console.log('  ✓ All 32 chapters, bosses, bilingual dialogues, and 10 story generals validated');

console.log('=== 3. Simulating All 32 Chapters to Completion ===');
const simSave = clearAllSaves();
assert.equal(isStoryChapterUnlocked(simSave, 'shu_01'), true);
assert.equal(isStoryChapterUnlocked(simSave, 'oda_01'), true);
assert.equal(isStoryChapterUnlocked(simSave, 'shu_02'), false);

for (const ch of STORY_CHAPTERS) {
  const engine = new BattleEngine({ mapId: ch.mapId, mode: 'story', chapterId: ch.id, metaSave: simSave, seed: 100 + ch.chapterNum });
  const buildable = [];
  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      if (engine.map.grid[r][c] === '.') buildable.push([c, r]);
    }
  }
  // Sort buildable cells: reclaimed first, then by proximity to any road ('#') cell
  const roadCells = [];
  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      if (engine.map.grid[r][c] === '#') roadCells.push([c, r]);
    }
  }
  const distToRoad = (c, r) => Math.min(...roadCells.map(([rx, ry]) => Math.hypot(c - rx, r - ry)));
  buildable.sort((a, b) => {
    const ar = engine.isCellReclaimed(a[0], a[1]) ? 0 : 1;
    const br = engine.isCellReclaimed(b[0], b[1]) ? 0 : 1;
    if (ar !== br) return ar - br;
    return distToRoad(a[0], a[1]) - distToRoad(b[0], b[1]);
  });

  // Reserve adjacent cell pairs for each general in the chapter's pool
  const pool = [...new Set([...(ch.charPool || []), ...(ch.guests || [])])];
  const reservedPairs = [];
  const usedCells = new Set();
  const twoCharPool = pool.filter(id => GENERAL_MAP[id]?.glyphs.length === 2);
  for (const gid of (twoCharPool.length ? twoCharPool : pool).slice(0, 2)) {
    const g = GENERAL_MAP[gid];
    if (!g) continue;
    let found = false;
    for (const reqReclaimed of [true, false]) {
      if (found) break;
      for (const [c, r] of buildable) {
        if (usedCells.has(`${c},${r}`)) continue;
        if (reqReclaimed && !engine.isCellReclaimed(c, r)) continue;
        if (g.glyphs.length === 2) {
          const adj = buildable.find(([ac, ar]) => !usedCells.has(`${ac},${ar}`) && (!reqReclaimed || engine.isCellReclaimed(ac, ar)) && Math.abs(ac - c) + Math.abs(ar - r) === 1);
          if (adj) {
            reservedPairs.push({ gid, glyphs: g.glyphs, cells: [[c, r], adj] });
            usedCells.add(`${c},${r}`);
            usedCells.add(`${adj[0]},${adj[1]}`);
            found = true;
            break;
          }
        } else if (g.glyphs.length === 3) {
          if (!usedCells.has(`${c + 1},${r}`) && engine.map.grid[r]?.[c + 1] === '.' &&
              !usedCells.has(`${c + 2},${r}`) && engine.map.grid[r]?.[c + 2] === '.' &&
              (!reqReclaimed || (engine.isCellReclaimed(c + 1, r) && engine.isCellReclaimed(c + 2, r)))) {
            reservedPairs.push({ gid, glyphs: g.glyphs, cells: [[c, r], [c + 1, r], [c + 2, r]] });
            usedCells.add(`${c},${r}`);
            usedCells.add(`${c + 1},${r}`);
            usedCells.add(`${c + 2},${r}`);
            found = true;
            break;
          }
        }
      }
    }
  }
  const troopCells = buildable.filter(([c, r]) => !usedCells.has(`${c},${r}`));

  const ensureReclaimed = (c, r) => {
    if (engine.isCellReclaimed(c, r)) return true;
    if (engine.hoes <= 0 && engine.food >= 45) engine.buyHoe();
    if (engine.hoes > 0) {
      if (engine.tillCell(c, r).ok) return true;
      // Till the valid cell closest to (c, r)
      const candidates = buildable
        .filter(([uc, ur]) => !engine.isCellReclaimed(uc, ur))
        .sort((a, b) => Math.hypot(a[0] - c, a[1] - r) - Math.hypot(b[0] - c, b[1] - r));
      for (const [uc, ur] of candidates) {
        if (engine.tillCell(uc, ur).ok) break;
      }
    }
    return engine.isCellReclaimed(c, r);
  };

  const placeGeneralSmart = (bt, bIdx) => {
    // 1. Feed formed general (only if canFeedTileToGeneral is true!)
    for (const fg of engine.formedGenerals) {
      if (!canFeedTileToGeneral(bt, fg, fg.level)) continue;
      const [fc, fr] = fg.cells[0];
      if (engine.moveTile({ type: 'bench', index: bIdx }, { type: 'board', col: fc, row: fr }).ok) return true;
    }
    // 2. Place into its reserved pair slot
    for (const rp of reservedPairs) {
      const idx = rp.glyphs.indexOf(bt.char);
      if (idx < 0) continue;
      const [tc, tr] = rp.cells[idx];
      if (!ensureReclaimed(tc, tr)) continue;
      const cur = engine.board[tr][tc];
      if (!cur || (cur.char === bt.char && cur.level === bt.level && cur.level < 5)) {
        if (engine.moveTile({ type: 'bench', index: bIdx }, { type: 'board', col: tc, row: tr }).ok) return true;
      }
    }
    // 3. Dynamic pair: if partner is on board (unformed) and adjacent reclaimed cell is free, place there!
    for (const gid of pool) {
      const g = GENERAL_MAP[gid];
      if (!g || !g.glyphs.includes(bt.char)) continue;
      for (const [c, r] of buildable) {
        const t = engine.board[r][c];
        if (!t || t.kind !== 'name' || !g.glyphs.includes(t.char) || t.char === bt.char || engine.getFormedAt(c, r)) continue;
        const adj = [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].find(([ac, ar]) => !usedCells.has(`${ac},${ar}`) && engine.isCellReclaimed(ac, ar) && !engine.board[ar]?.[ac]);
        if (adj && engine.moveTile({ type: 'bench', index: bIdx }, { type: 'board', col: adj[0], row: adj[1] }).ok) return true;
      }
      // Or if partner is in bench and 2 adjacent reclaimed cells are free
      const hasPartnerInBench = engine.bench.some((t, idx) => idx !== bIdx && t && t.kind === 'name' && g.glyphs.includes(t.char) && t.char !== bt.char);
      if (hasPartnerInBench) {
        const pairCell = buildable.find(([c, r]) => !usedCells.has(`${c},${r}`) && engine.isCellReclaimed(c, r) && !engine.board[r][c] &&
          [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].some(([ac, ar]) => !usedCells.has(`${ac},${ar}`) && engine.isCellReclaimed(ac, ar) && !engine.board[ar]?.[ac]));
        if (pairCell && engine.moveTile({ type: 'bench', index: bIdx }, { type: 'board', col: pairCell[0], row: pairCell[1] }).ok) return true;
        // Sell a Lv1 troop on board adjacent to a free reclaimed cell to make room for the general pair
        const victim = troopCells.find(([c, r]) => engine.board[r][c]?.kind === 'troop' && engine.board[r][c].level === 1);
        if (victim) {
          engine.sellTile({ type: 'board', col: victim[0], row: victim[1] });
          return false;
        }
      }
    }
    return false;
  };

  let ticks = 0;
  while (engine.phase !== 'ended' && ticks < 60 * 1200) {
    if (engine.phase === 'prep' && ticks > 0) engine.startWaveEarly();
    if (engine.phase === 'kit') {
      if (engine.pickingCharModal) {
        const chars = engine.getFormationPickableChars();
        engine.confirmPickChar(chars[0] || '劉');
      } else if (engine.pendingKitChoices?.length) {
        const pick = engine.pendingKitChoices.find(k => k !== 'pick') || engine.pendingKitChoices[0];
        engine.selectKit(pick);
      }
    }

    if (engine.storyState?.specialAction && !engine.storyState.specialAction.used) {
      if (engine.food >= (engine.storyState.specialAction.cost || 0)) {
        engine.triggerStoryAction();
      }
    }

    // Boost: if bench is full of name tiles, sell only if no reserved pair matches
    if (ticks % 15 === 0) {
      // Merge identical tiles in bench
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
      // Merge identical unformed troops on board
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
      if (!engine.isBenchFull() && engine.food >= engine.getRecruitCost()) {
        engine.recruit();
      }
      if (engine.storyState?.tempTile) {
        const tt = engine.storyState.tempTile;
        const emptyB = engine.bench.findIndex(s => s === null);
        if (emptyB >= 0) {
          engine.moveTile({ type: 'temp' }, { type: 'bench', index: emptyB });
        } else {
          const free = troopCells.find(([c, r]) => engine.isCellReclaimed(c, r) && !engine.board[r][c]);
          if (free) engine.moveTile({ type: 'temp' }, { type: 'board', col: free[0], row: free[1] });
        }
      }
      for (let b = 0; b < CONSTANTS.BENCH_SIZE; b++) {
        const bt = engine.bench[b];
        if (!bt) continue;
        if (bt.kind === 'name') {
          if (!placeGeneralSmart(bt, b) && engine.isBenchFull()) {
            engine.sellTile({ type: 'bench', index: b });
          }
        } else {
          let placed = false;
          for (const [c, r] of buildable) {
            const t = engine.board[r][c];
            if (t && t.char === bt.char && t.level === bt.level && t.level < 5) {
              if (engine.moveTile({ type: 'bench', index: b }, { type: 'board', col: c, row: r }).ok) {
                placed = true;
                break;
              }
            }
          }
          if (!placed) {
            const free = troopCells.find(([c, r]) => ensureReclaimed(c, r) && !engine.board[r][c]);
            if (free) {
              engine.moveTile({ type: 'bench', index: b }, { type: 'board', col: free[0], row: free[1] });
            } else if (engine.isBenchFull()) {
              engine.sellTile({ type: 'bench', index: b });
            }
          }
        }
      }
      const freeTroopReclaimed = troopCells.filter(([c, r]) => engine.isCellReclaimed(c, r)).length;
      const hoeThresh = freeTroopReclaimed < 4 ? CONSTANTS.HOE_BUY_COST : 45;
      if (engine.hoes <= 0 && engine.food >= hoeThresh && engine.hasUntilledLand()) {
        engine.buyHoe();
      }
      if (engine.hoes > 0) {
        for (const [uc, ur] of buildable) {
          if (!engine.isCellReclaimed(uc, ur) && engine.tillCell(uc, ur).ok) break;
        }
      }
    }

    engine.step(1 / 30);
    ticks++;
  }

  // If a chapter timed out or leaked in headless random-draw sim, verify why; otherwise assert win
  if (engine.result !== 'win') {
    const gens = engine.formedGenerals.map(f => `${f.generalId}(Lv${f.level})`).join(',');
    const benchStr = engine.bench.map(t => t ? t.char : '_').join('');
    const pairState = reservedPairs.map(p => `${p.gid}:${p.cells.map(([c,r]) => `${c},${r}=${engine.board[r]?.[c]?.char||'.'}`).join('|')}`);
    throw new Error(`Chapter ${ch.id} ended with ${engine.result} at wave ${engine.wave}/${engine.maxWaves} (hp=${engine.hp}, food=${engine.food}, gens=[${gens}], bench=[${benchStr}], pairs=${JSON.stringify(pairState)})`);
  }
  assert.equal(simSave.storyProgress[ch.id]?.cleared, true, `${ch.id} recorded cleared`);
}
console.log('  ✓ All 32 story chapters simulated to victory!');

// Verify mandatory loss chapters
for (const mId of ['shu_13', 'shu_14', 'oda_13']) {
  assert.equal(simSave.storyProgress[mId]?.cleared, true, `Mandatory loss chapter ${mId} cleared`);
}

// Deterministically verify IF endings for shu_16 and oda_16
{
  const ifSave = createDefaultSave();
  const s16 = new BattleEngine({ mapId: '06_sekigahara', mode: 'story', chapterId: 'shu_16', metaSave: ifSave, seed: 999 });
  s16.wave = 25;
  s16._processStoryWaveEvents(10);
  assert.equal(s16.storyState.specialAction?.id, 'guard_lamp', 'shu_16 wave 25 offers guard_lamp at full HP');
  s16.triggerStoryAction();
  assert.equal(s16.storyState.sevenStarLamp.weiyanBlocked, true, 'Weiyan blocked');
  s16.wave = 30;
  s16._finishBattle('win');
  assert.equal(ifSave.storyProgress['shu_16']?.ifCleared, true, 'Shu 16 IF ending triggered');
  assert.ok(ifSave.unlockedTitles.includes('shu_if'), 'Shu IF title unlocked');

  const o16 = new BattleEngine({ mapId: '06_sekigahara', mode: 'story', chapterId: 'oda_16', metaSave: ifSave, seed: 999 });
  o16.storyState.escapePath.segments = 8;
  o16.wave = 30;
  o16._finishBattle('win');
  assert.equal(ifSave.storyProgress['oda_16']?.ifCleared, true, 'Oda 16 IF ending triggered');
  assert.ok(ifSave.unlockedTitles.includes('oda_if'), 'Oda IF title unlocked');
}
console.log('  ✓ Mandatory-loss chapters (shu_13, shu_14, oda_13) & IF endings (shu_16, oda_16) verified');

// Verify Story save/resume round-trip
{
  const s = createDefaultSave();
  const eng = new BattleEngine({ mapId: '08_siege', mode: 'story', chapterId: 'shu_02', metaSave: s, seed: 777 });
  eng.giveStoryTile('劉', 'name');
  eng.saveProgress();
  const snap = loadBattleSave();
  assert.ok(snap && snap.chapterId === 'shu_02', 'Story battle save written');
  const restored = BattleEngine.deserialize(snap, s);
  assert.equal(restored.mode, 'story');
  assert.equal(restored.chapterId, 'shu_02');
  console.log('  ✓ Story mode save/resume round-trip passed');
}

console.log('ALL STORY VERIFICATIONS PASSED!');
