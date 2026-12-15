import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TRACK_MAP, resolveBattleBgmTheme } from '../src/audio/audio.js';
import { BattleEngine } from '../src/engine/battle.js';
import { createDefaultSave } from '../src/engine/save.js';

globalThis.localStorage = globalThis.localStorage || {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); },
  removeItem(k) { delete this._d[k]; },
};

const ROOT = process.cwd();
const BGM_DIR = path.join(ROOT, 'assets', 'audio', 'bgm');

console.log('=== 1. Verifying BGM Asset Files & Size Limits ===');
const expectedFiles = [
  'shu_stage1.mp3', 'shu_stage2.mp3', 'shu_boss.mp3',
  'oda_stage1.mp3', 'oda_stage2.mp3', 'oda_boss.mp3',
  'campaign_stage1.mp3', 'campaign_stage2.mp3', 'campaign_boss.mp3',
];
let totalBytes = 0;
for (const fname of expectedFiles) {
  const fp = path.join(BGM_DIR, fname);
  assert.ok(fs.existsSync(fp), `Missing ${fp}`);
  const bytes = fs.statSync(fp).size;
  const mb = bytes / (1024 * 1024);
  assert.ok(mb <= 2.5, `${fname} exceeds 2.5MB: ${mb.toFixed(2)}MB`);
  totalBytes += bytes;
  console.log(`  ✓ ${fname}: ${mb.toFixed(2)}MB`);
}
const totalMb = totalBytes / (1024 * 1024);
assert.ok(totalMb <= 22, `Total BGM size exceeds 22MB: ${totalMb.toFixed(2)}MB`);
console.log(`  ✓ Total 9 tracks: ${totalMb.toFixed(2)}MB (<= 22MB)`);

assert.ok(fs.existsSync(path.join(ROOT, 'assets', 'audio', 'menu.mp3')), 'menu.mp3 preserved');
assert.equal(fs.existsSync(path.join(ROOT, 'assets', 'audio', 'boss.mp3')), false, 'old boss.mp3 deleted');
assert.equal(fs.existsSync(path.join(ROOT, 'assets', 'audio', 'battle.mp3')), false, 'old battle.mp3 moved');

console.log('=== 2. Verifying Campaign Flow (Menu -> 01_kokin -> Wave 11 -> Boss -> Clear) ===');
assert.equal(TRACK_MAP.menu, './assets/audio/menu.mp3', 'Menu uses menu.mp3');
const save = createDefaultSave();
const eKokin = new BattleEngine({ mapId: '01_kokin', mode: 'campaign', difficulty: 'normal', metaSave: save, seed: 1 });
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eKokin)], './assets/audio/bgm/campaign_stage1.mp3', '01_kokin Wave 1');
eKokin.wave = 10;
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eKokin)], './assets/audio/bgm/campaign_stage1.mp3', '01_kokin Wave 10');
eKokin.wave = 11;
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eKokin)], './assets/audio/bgm/campaign_stage2.mp3', '01_kokin Wave 11 switches to stage2');
eKokin.wave = 20;
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eKokin, { bossActive: true })], './assets/audio/bgm/campaign_boss.mp3', '01_kokin Wave 20 Boss');
eKokin.hp = 3;
eKokin._finishBattle('win');
assert.equal(eKokin.result, 'win', '01_kokin cleared');
console.log('  ✓ Menu -> 01_kokin Wave 1 -> Wave 11 (stage2) -> Boss (campaign_boss) -> Clear verified');

console.log('=== 3. Verifying Chibi, Sekigahara, Hidden (Lu Bu), Endless, Training ===');
for (const [label, cfg] of [
  ['Campaign Chibi (03_sekiheki)', { mapId: '03_sekiheki', mode: 'campaign' }],
  ['Campaign Sekigahara (06_sekigahara)', { mapId: '06_sekigahara', mode: 'campaign' }],
  ['Hidden Lu Bu (07_ranse)', { mapId: '07_ranse', mode: 'campaign' }],
  ['Endless (01_kokin)', { mapId: '01_kokin', mode: 'endless' }],
  ['Training (01_kokin)', { mapId: '01_kokin', mode: 'training', trainingWave: 1 }],
]) {
  const eng = new BattleEngine({ ...cfg, difficulty: 'normal', metaSave: save, seed: 2 });
  assert.equal(TRACK_MAP[resolveBattleBgmTheme(eng)], './assets/audio/bgm/campaign_stage1.mp3', `${label} stage1`);
  eng.wave = 11;
  assert.equal(TRACK_MAP[resolveBattleBgmTheme(eng)], './assets/audio/bgm/campaign_stage2.mp3', `${label} stage2 at W11`);
  assert.equal(TRACK_MAP[resolveBattleBgmTheme(eng, { bossActive: true })], './assets/audio/bgm/campaign_boss.mp3', `${label} boss`);
  console.log(`  ✓ ${label} -> campaign group verified`);
}

console.log('=== 4. Verifying Story Mode (Shu & Oda) ===');
const eShu1 = new BattleEngine({ mapId: '01_kokin', mode: 'story', chapterId: 'shu_01', difficulty: 'normal', metaSave: save, seed: 3 });
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eShu1)], './assets/audio/bgm/shu_stage1.mp3', 'shu_01 W1');
eShu1.wave = 11;
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eShu1)], './assets/audio/bgm/shu_stage2.mp3', 'shu_01 W11');
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eShu1, { bossActive: true })], './assets/audio/bgm/shu_boss.mp3', 'shu_01 Boss');

const eShu16 = new BattleEngine({ mapId: '11_shu_wuzhang', mode: 'story', chapterId: 'shu_16', difficulty: 'normal', metaSave: save, seed: 4 });
eShu16.wave = 15;
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eShu16)], './assets/audio/bgm/shu_stage1.mp3', 'shu_16 (30w) W15 still stage1');
eShu16.wave = 16;
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eShu16)], './assets/audio/bgm/shu_stage2.mp3', 'shu_16 (30w) W16 switches to stage2');

const eOda1 = new BattleEngine({ mapId: '12_jp_castle', mode: 'story', chapterId: 'oda_01', difficulty: 'normal', metaSave: save, seed: 5 });
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eOda1)], './assets/audio/bgm/oda_stage1.mp3', 'oda_01 W1');
eOda1.wave = 11;
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eOda1)], './assets/audio/bgm/oda_stage2.mp3', 'oda_01 W11');
assert.equal(TRACK_MAP[resolveBattleBgmTheme(eOda1, { bossActive: true })], './assets/audio/bgm/oda_boss.mp3', 'oda_01 Boss');

console.log('ALL BGM & FLOW VERIFICATIONS PASSED!');
