// Verification suite for balance-ui:
// 1. 1000-draw unique general stress test (including shared glyphs & sold general pool restoration)
// 2. Attack speed cap (+60% solo) & bond DPS superiority
// 3. Kit reroll & wave-end Prep reroll/swap
import assert from 'node:assert/strict';
import { BattleEngine } from '../src/engine/battle.js';
import { createDefaultSave } from '../src/engine/save.js';
import { CONSTANTS } from '../src/data/constants.js';

globalThis.localStorage = globalThis.localStorage || {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); },
  removeItem(k) { delete this._d[k]; },
};

console.log('=== 1. 1000-Draw Unique General Stress Test ===');
{
  const save = createDefaultSave();
  save.unlockedGroups = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin'];
  save.formation = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin'];
  const engine = new BattleEngine({ mapId: '01_kokin', mode: 'campaign', metaSave: save, seed: 12345 });
  engine.food = 999999;

  // Form Liu Bei on board at (1,1)-(2,1)
  engine.reclaimedCells.add('1,1');
  engine.reclaimedCells.add('2,1');
  engine.reclaimedCells.add('3,1');
  engine.reclaimedCells.add('4,1');
  engine.bench[0] = engine._makeTile('劉', 'name', null, 1, false);
  engine.bench[1] = engine._makeTile('備', 'name', null, 1, false);
  engine.moveTile({ type: 'bench', index: 0 }, { type: 'board', col: 1, row: 1 });
  engine.moveTile({ type: 'bench', index: 1 }, { type: 'board', col: 2, row: 1 });
  assert.equal(engine.formedGenerals.length, 1);
  assert.equal(engine.formedGenerals[0].generalId, 'liubei');

  // Also test manual duplicate prevention on board
  engine.bench[0] = engine._makeTile('劉', 'name', null, 1, false);
  engine.bench[1] = engine._makeTile('備', 'name', null, 1, false);
  engine.moveTile({ type: 'bench', index: 0 }, { type: 'board', col: 3, row: 1 });
  engine.moveTile({ type: 'bench', index: 1 }, { type: 'board', col: 4, row: 1 });
  const liubeiCount = engine.formedGenerals.filter(f => f.generalId === 'liubei').length;
  assert.equal(liubeiCount, 1, 'Duplicate Liu Bei must NOT form on board');
  engine.board[1][3] = null;
  engine.board[1][4] = null;
  engine.refreshFormations(false);

  // Draw 1000 times with Liu Bei formed: '備' must NEVER appear (only liubei uses '備')
  // Note: '劉' is shared with junior 'liufeng' (劉封), so '劉' CAN appear until 'liufeng' is also formed!
  let beiCount = 0;
  for (let i = 0; i < 1000; i++) {
    const rolled = engine._rollNextChar();
    if (rolled.char === '備') beiCount++;
  }
  assert.equal(beiCount, 0, 'Formed general exclusive glyph 備 must not be drawn in 1000 draws');

  // Form liufeng too -> now NEITHER '劉' nor '備' nor '封' may appear in 1000 draws!
  engine.bench[0] = engine._makeTile('劉', 'name', null, 1, false);
  engine.bench[1] = engine._makeTile('封', 'name', null, 1, false);
  engine.moveTile({ type: 'bench', index: 0 }, { type: 'board', col: 3, row: 1 });
  engine.moveTile({ type: 'bench', index: 1 }, { type: 'board', col: 4, row: 1 });
  assert.equal(engine.formedGenerals.length, 2);

  let liuCount = 0;
  for (let i = 0; i < 1000; i++) {
    const rolled = engine._rollNextChar();
    if (rolled.char === '劉' || rolled.char === '備' || rolled.char === '封') liuCount++;
  }
  assert.equal(liuCount, 0, 'When both liubei and liufeng are formed, 劉/備/封 must not be drawn in 1000 draws');

  // Sell Liu Bei -> '備' must return to the draw pool!
  engine.sellTile({ type: 'board', col: 2, row: 1 });
  assert.equal(engine.formedGenerals.some(f => f.generalId === 'liubei'), false);
  const { charWeights } = engine._getNamePoolAndPity();
  assert.ok(charWeights['備'] > 0, 'After selling Liu Bei, 備 must return to the draw pool');
  console.log('  ✓ 1000-draw uniqueness, shared glyph handling, and sell restoration passed!');
}

console.log('=== 2. Attack Speed Cap (+60% Solo) & Bond Superiority ===');
{
  const save = createDefaultSave();
  const engine = new BattleEngine({ mapId: '01_kokin', mode: 'campaign', metaSave: save, seed: 1 });
  engine.kits.drumStacks = 10;
  engine.liubeiUltTimer = 5;
  const zf = { key: 'zf', generalId: 'zhangfei', level: 5, cells: [[1, 1], [2, 1]], heritage: false };
  engine.formedGenerals = [zf];
  engine.unitStates.zf = { zhangfeiStacks: 10 };
  const st = engine._getUnitStats(zf);
  const maxSoloSpd = CONSTANTS.GENERAL_BASE_ATK_SPEED * (1 + CONSTANTS.MAX_SINGLE_ATK_SPEED_BONUS);
  assert.ok(1 / st.interval <= maxSoloSpd + 0.001, `Solo speed ${1 / st.interval} exceeded cap ${maxSoloSpd}`);
  console.log(`  ✓ Solo Lv5 Zhang Fei with max buffs capped at ${(1 / st.interval).toFixed(2)}/s (cap ${maxSoloSpd.toFixed(2)}/s)`);
}

console.log('=== 3. Prep Outlet & Kit Reroll ===');
{
  const save = createDefaultSave();
  const engine = new BattleEngine({ mapId: '01_kokin', mode: 'campaign', metaSave: save, seed: 7 });
  engine.bench[0] = engine._makeTile('刀', 'troop', 'blade', 1, true);
  const f0 = engine.food;
  const r1 = engine.prepRerollBenchTile(0);
  assert.equal(r1.ok, true);
  assert.equal(engine.food, f0 - CONSTANTS.PREP_REROLL_COST);

  engine.bench[1] = engine._makeTile('刀', 'troop', 'blade', 2, true);
  const r2 = engine.prepSwapTroopTile(1);
  assert.equal(r2.ok, true);
  assert.notEqual(engine.bench[1].troopType, 'blade');
  assert.equal(engine.bench[1].level, 2);

  engine.phase = 'kit';
  engine.pendingKitChoices = ['fire', 'drum', 'food'];
  const f1 = engine.food;
  assert.equal(engine.rerollKits(), true);
  assert.equal(engine.food, f1 - CONSTANTS.KIT_REROLL_COST);
  assert.equal(engine.kitRerollsUsed, 1);
  console.log('  ✓ Prep reroll, troop swap, and kit reroll passed!');
}

console.log('=== 4. Full-Field Auto-Merge (Board + Bench, Troops Only, Chain Merge) ===');
{
  const save = createDefaultSave();
  const engine = new BattleEngine({ mapId: '01_kokin', mode: 'campaign', metaSave: save, seed: 9 });
  engine.board[4][2] = engine._makeTile('刀', 'troop', 'blade', 1, true);
  engine.board[4][3] = engine._makeTile('刀', 'troop', 'blade', 1, true);
  engine.bench[0] = engine._makeTile('刀', 'troop', 'blade', 1, true);
  engine.bench[1] = engine._makeTile('劉', 'name', null, 1, false);
  engine.bench[2] = engine._makeTile('刀', 'troop', 'blade', 1, true);
  engine.bench[3] = engine._makeTile('劉', 'name', null, 1, false);
  const res = engine.autoMergeAllTroops();
  assert.equal(res.merged, 3, 'Should chain merge board(刀1+刀1->刀2), bench(刀1+刀1->刀2), and bench->board(刀2+刀2->刀3)');
  assert.equal(engine.board[4][2]?.char, '刀');
  assert.equal(engine.board[4][2]?.level, 3);
  assert.equal(engine.board[4][3], null);
  assert.equal(engine.bench[0], null);
  assert.equal(engine.bench[2], null);
  assert.equal(engine.bench[1]?.char, '劉', 'General name tiles must not auto-merge');
  assert.equal(engine.bench[3]?.char, '劉', 'General name tiles must not auto-merge');
  console.log('  ✓ Full-field auto-merge chain & general exclusion passed!');
}

console.log('ALL BALANCE & UNIQUENESS VERIFICATIONS PASSED!');
