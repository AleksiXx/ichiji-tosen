import { CONSTANTS } from '../data/constants.js';
import { GENERAL_MAP, GROUP_MAP } from '../data/generals.js';
import { BONDS } from '../data/bonds.js';
import { KITS } from '../data/kits.js';
import { t } from '../data/i18n.js';
import { STORY_DIALOGUES } from '../data/storyDialogues.js';
import { STORY_BOSSES } from '../data/storyBosses.js';
import { BattleEngine } from '../engine/battle.js';
import { canMergeTiles, canFeedTileToGeneral } from '../engine/formation.js';
import { writeSave, getGeneralEquippedWeapon } from '../engine/save.js';
import { renderMapAndGrid, renderWeatherForeground } from '../render/mapRenderer.js';
import { drawSingleTile, renderFormedGeneralFrames } from '../render/tileRenderer.js';
import { renderUnitsAndEnemies } from '../render/unitRenderer.js';
import { FXManager } from '../render/fxRenderer.js';
import { hydrateCanvasPortraits } from './helpers.js';
import { icon } from './icons.js';
import { audio, resolveBattleBgmTheme } from '../audio/audio.js';

export function mountBattleView(container, app, { engineSnapshot = null, battleConfig = null }) {
  const save = app.save;
  const lang = save.language;
  const fx = new FXManager();

  let engine;
  let bgmTheme = 'sg';
  const onEngineEvent = (type, payload) => {
    fx.handleEvent(type, payload, engine);
    if (type === 'recruit' || type === 'place') audio.playSfx('place');
    else if (type === 'merge' || type === 'exp_levelup' || type === 'feed') audio.playSfx('merge');
    else if (type === 'form_general') audio.playSfx('form');
    else if (type === 'bond_activate') audio.playSfx('bond');
    else if (type === 'sell') audio.playSfx('sell');
    else if (type === 'till_land') audio.playSfx('till');
    else if (type === 'hoe_reward') audio.playSfx('merge');
    else if (type === 'ult_cast') audio.playSfx('ult');
    else if (type === 'boss_spawn') {
      audio.playSfx('boss');
      audio.playBgm(resolveBattleBgmTheme(engine, { bossActive: true }));
      if (payload.isStory && save.settings.bossIntro !== false) {
        _showStoryBossIntro(payload.bossId);
      }
    } else if (type === 'midboss_spawn') {
      audio.playSfx('boss');
      if (payload.isStory && save.settings.bossIntro !== false) {
        _showStoryBossIntro(payload.bossId);
      }
    } else if (type === 'story_dialogue') {
      _showStoryDialogue(payload.key, { midWave: !!payload.midWave });
    } else if (type === 'boss_phase_quote') {
      const bSpec = STORY_BOSSES[payload.bossId];
      const line = bSpec?.lines?.[payload.lineKey];
      if (line) app.toast(`${bSpec.name[lang] || bSpec.name.zh}：${line[lang] || line.zh}`);
    } else if (type === 'wave_start') {
      audio.playSfx('wave_start');
      audio.playBgm(resolveBattleBgmTheme(engine, { bossActive: false }));
    }
    else if (type === 'hq_damage') audio.playSfx('hq_damage');
    else if (type === 'enemy_die') audio.playSfx('enemy_die');
    else if (type === 'atk_fx') {
      if (payload.isCrit) audio.playSfx('crit');
      else if (payload.kind === 'blade') audio.playSfx('blade');
      else if (payload.kind === 'spear') audio.playSfx('spear');
      else if (payload.kind?.includes('bow') || payload.kind?.includes('wind') || payload.kind?.includes('fire') || payload.kind?.includes('dark')) audio.playSfx('bow');
      else if (payload.kind?.includes('cannon') || payload.kind === 'matchlock' || payload.kind === 'twin_pistols') audio.playSfx('cannon');
    } else if (type === 'kit_offer') _openKitModal();
    else if (type === 'kit_pick_char') _openPickCharModal();
    else if (type === 'battle_end') {
      audio.playSfx(payload.result === 'win' ? 'win' : 'lose');
      if (engine.mode === 'story' && engine.chapterId) {
        const endKey = payload.result === 'win'
          ? (payload.isIfEnding && STORY_DIALOGUES[engine.chapterId]?.win_if ? 'win_if' : 'win')
          : 'lose';
        _showStoryDialogue(endKey, {
          midWave: false,
          forceShow: true,
          onDone: () => _openSettlementModal(payload),
        });
      } else {
        _openSettlementModal(payload);
      }
    }
  };

  if (engineSnapshot) {
    engine = BattleEngine.deserialize(engineSnapshot, save, onEngineEvent);
  } else {
    engine = new BattleEngine({ ...battleConfig, metaSave: save, onEvent: onEngineEvent });
    engine.saveProgress();
  }

  // BGM selection
  audio.playBgm(resolveBattleBgmTheme(engine));

  let speedMult = 1;
  let paused = false;
  let destroyed = false;
  let rafId = 0;
  let lastTime = performance.now();
  let accum = 0;
  let autoSaveTimer = 0;
  let autoRecruit = false;
  let autoRecruitTimer = 0;
  let autoMerge = false;

  const uiState = {
    dragState: null, // { source, tile, clientX, clientY, isTouch, startX, startY, active }
    dragMergeTargets: [],
    selectedUnit: null, // { kind:'formed', key } | { kind:'troop'|'name', col, row }
    selectedBenchIdx: null,
    selectedBondId: null,
    placingFence: false,
    placingHoe: false,
  };

  container.innerHTML = `
    <div class="battle-root">
      <div class="battle-topbar">
        <div class="top-left">
          <div class="hp-seals" id="hud-hp"></div>
          <div class="food-pill">糧 <strong id="hud-food">0</strong></div>
        </div>
        <div class="top-mid">
          <div class="map-title-sm">${engine.mode === 'story' && engine.chapter ? (engine.chapter.title[lang] || engine.chapter.title.zh) : t(lang, `maps.${engine.mapId}.name`)}</div>
          <div class="wave-label" id="hud-wave"></div>
        </div>
        <div class="top-right">
          <button class="hud-icon-btn hud-auto-merge-btn" id="btn-auto-merge" title="${t(lang, 'battle.autoMerge')}">${t(lang, 'battle.autoMergeShort')}</button>
          <button class="hud-icon-btn" id="btn-speed">×1</button>
          <button class="hud-icon-btn" id="btn-pause">${icon('pause')}</button>
        </div>
      </div>

      <div class="battle-stage-wrap" id="stage-wrap">
        <canvas id="battle-canvas"></canvas>
        <div id="drag-ghost" class="drag-ghost hidden"><canvas width="56" height="56"></canvas></div>
        <div class="bonds-float-strip" id="hud-bonds"></div>
        <div class="ults-float-strip" id="hud-ults"></div>
        <div class="story-obj-pill hidden" id="hud-story-obj"></div>
        <div id="bond-popover-slot"></div>
        <div id="story-dialogue-slot"></div>
        <div id="story-boss-intro-slot"></div>
      </div>

      <div class="battle-bottombar">
        <div class="bench-row" id="hud-bench"></div>
        <div class="bottom-actions">
          <div id="temp-tile-wrap" class="temp-tile-wrap hidden">
            <small>${t(lang, 'story.tempTileLabel')}</small>
            <canvas id="temp-tile-cv" width="38" height="38"></canvas>
          </div>
          <div id="preview-wrap" class="preview-wrap hidden">
            <small>${t(lang, 'battle.nextTile')}</small>
            <canvas id="preview-tile-cv" width="34" height="34"></canvas>
          </div>
          <button class="btn-primary recruit-btn" id="btn-recruit">
            <span>${t(lang, 'battle.recruit')}</span>
            <small id="hud-recruit-cost">10</small>
          </button>
          <button class="btn-secondary auto-recruit-btn" id="btn-auto-recruit">${t(lang, 'battle.autoRecruit')}</button>
          <button class="btn-secondary hoe-btn" id="btn-hoe"></button>
          <button class="btn-secondary prep-btn hidden" id="btn-prep"></button>
          <button class="btn-secondary start-wave-btn" id="btn-start-wave">${t(lang, 'battle.startWave')}</button>
          <button class="btn-primary story-act-btn hidden" id="btn-story-action"></button>
          ${(engine.map.gimmick === 'fence' || engine.chapter?.mechanics?.fences) ? `<button class="btn-secondary fence-btn" id="btn-fence">${t(lang, 'battle.placeFence', { left: 3 })}</button>` : ''}
        </div>
      </div>

      <div id="battle-detail-slot"></div>
      <div id="battle-modal-slot"></div>
    </div>
  `;

  const canvas = container.querySelector('#battle-canvas');
  const ctx = canvas.getContext('2d');
  const stageWrap = container.querySelector('#stage-wrap');
  const dragGhost = container.querySelector('#drag-ghost');
  const dragGhostCv = dragGhost.querySelector('canvas');
  const recBtn = container.querySelector('#btn-recruit');

  const drawHiDpiTile = (cv, cssSize, tile, opts) => {
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const pw = Math.round(cssSize * dpr);
    if (cv.width !== pw || cv.height !== pw) {
      cv.width = pw;
      cv.height = pw;
      cv.style.width = `${cssSize}px`;
      cv.style.height = `${cssSize}px`;
    }
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, cssSize, cssSize);
    drawSingleTile(c, tile, 0, 0, cssSize, opts);
  };

  const setRecruitSellMode = (active, sellVal = 0) => {
    if (active) {
      recBtn.classList.add('sell-mode');
      recBtn.disabled = false;
      recBtn.innerHTML = `<span>${t(lang, 'battle.sellHint', { val: sellVal })}</span>`;
    } else {
      recBtn.classList.remove('sell-mode', 'sell-hover');
      recBtn.innerHTML = `<span>${t(lang, 'battle.recruit')}</span><small id="hud-recruit-cost"></small>`;
    }
  };

  let layout = { width: 364, height: 520, cellSize: 52, offsetX: 0, offsetY: 0, dpr: 1 };

  const resizeCanvas = () => {
    const rect = stageWrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const w = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    const cellSize = Math.max(16, Math.floor(Math.min(w / CONSTANTS.BOARD_COLS, h / CONSTANTS.BOARD_ROWS)));
    const boardW = cellSize * CONSTANTS.BOARD_COLS;
    const boardH = cellSize * CONSTANTS.BOARD_ROWS;

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    layout = {
      width: w,
      height: h,
      cellSize,
      offsetX: Math.floor((w - boardW) / 2),
      offsetY: Math.floor((h - boardH) / 2),
      dpr,
    };
  };

  window.addEventListener('resize', resizeCanvas);
  window.visualViewport?.addEventListener('resize', resizeCanvas);
  const stageResizeObs = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resizeCanvas()) : null;
  stageResizeObs?.observe(stageWrap);

  // ---------- HUD Sync ----------

  let lastHudSig = '';
  let lastBondsSig = '';
  let lastUltsSig = '';

  const renderBondPopover = () => {
    const slot = container.querySelector('#bond-popover-slot');
    if (!slot) return;
    if (!uiState.selectedBondId) {
      slot.innerHTML = '';
      return;
    }
    const bObj = BONDS.find(b => b.id === uiState.selectedBondId);
    if (!bObj) {
      slot.innerHTML = '';
      return;
    }
    const membersList = bObj.members
      ? bObj.members.map(id => t(lang, `generals.${id}.name`)).join(' · ')
      : (bObj.pool ? bObj.pool.map(id => t(lang, `generals.${id}.name`)).join(' / ') : '');
    slot.innerHTML = `
      <div class="bond-popover card-ink">
        <div class="bp-title">✦ ${t(lang, `bonds.${bObj.id}.name`)}</div>
        <div class="bp-effect">${t(lang, `bonds.${bObj.id}.effect`)}</div>
        ${membersList ? `<div class="bp-members">${membersList}</div>` : ''}
        <div class="bp-story">${t(lang, `bonds.${bObj.id}.story`)}</div>
      </div>
    `;
  };

  const syncHud = () => {
    // HP Seals
    const hpEl = container.querySelector('#hud-hp');
    const hpHtml = [];
    const hpBadge = engine.map.protectBadge || '主';
    const hpTitle = t(lang, `maps.${engine.map.id}.protectName`);
    for (let i = 0; i < engine.maxHp; i++) {
      hpHtml.push(`<span class="hp-seal ${i < engine.hp ? 'alive' : 'dead'}" title="${hpTitle}">${hpBadge}</span>`);
    }
    if (engine.ieyasuShieldCharges > 0) {
      hpHtml.push(`<span class="hp-shield">盾×${engine.ieyasuShieldCharges}</span>`);
    }
    hpEl.innerHTML = hpHtml.join('');

    container.querySelector('#hud-food').textContent = String(engine.food);
    const waveEl = container.querySelector('#hud-wave');
    if (engine.phase === 'prep') {
      const prepStr = engine.mode === 'training' ? t(lang, 'mode.training') : t(lang, 'battle.prepTimer', { sec: Math.ceil(engine.prepTimer) });
      waveEl.textContent = `${engine.mode === 'endless' ? t(lang, 'battle.waveEndless', { cur: engine.wave }) : t(lang, 'battle.wave', { cur: engine.wave, max: engine.maxWaves })} · ${prepStr}`;
    } else {
      waveEl.textContent = engine.mode === 'endless'
        ? t(lang, 'battle.waveEndless', { cur: engine.wave })
        : t(lang, 'battle.wave', { cur: engine.wave, max: engine.maxWaves });
    }

    const startBtn = container.querySelector('#btn-start-wave');
    startBtn.style.display = (engine.phase === 'prep' && engine.mode === 'training') ? '' : 'none';

    const fenceBtn = container.querySelector('#btn-fence');
    if (fenceBtn) {
      fenceBtn.textContent = t(lang, 'battle.placeFence', { left: engine.gimmick.fencesRemaining });
      fenceBtn.classList.toggle('active', uiState.placingFence);
      fenceBtn.disabled = engine.gimmick.fencesRemaining <= 0;
    }

    const hoeBtn = container.querySelector('#btn-hoe');
    if (hoeBtn) {
      if (!engine.hasUntilledLand()) {
        hoeBtn.style.display = 'none';
        uiState.placingHoe = false;
      } else {
        hoeBtn.style.display = '';
        if (engine.hoes > 0) {
          hoeBtn.innerHTML = `${icon('hoe')} ${t(lang, 'battle.hoeBtn', { count: engine.hoes })}`;
          hoeBtn.disabled = engine.phase === 'ended' || engine.phase === 'kit';
        } else {
          hoeBtn.innerHTML = `${icon('hoe')} ${t(lang, 'battle.hoeBuyBtn', { cost: CONSTANTS.HOE_BUY_COST })}`;
          hoeBtn.disabled = engine.food < CONSTANTS.HOE_BUY_COST || engine.phase === 'ended' || engine.phase === 'kit';
        }
        hoeBtn.classList.toggle('active', uiState.placingHoe);
      }
    }

    const prepBtn = container.querySelector('#btn-prep');
    if (prepBtn) {
      const selIdx = uiState.selectedBenchIdx;
      const selTile = selIdx !== null ? engine.bench[selIdx] : null;
      if (engine.phase === 'prep' && engine.mode !== 'training') {
        const pCost = CONSTANTS.PREP_REROLL_COST;
        prepBtn.classList.remove('hidden');
        if (selTile) {
          prepBtn.textContent = t(lang, 'battle.prepReroll', { cost: pCost });
          prepBtn.disabled = engine.food < pCost;
        } else {
          prepBtn.textContent = lang === 'ja' ? '整備(牌選択)' : '整备(选字)';
          prepBtn.disabled = true;
        }
      } else if (engine.phase === 'prep' && selTile) {
        prepBtn.classList.remove('hidden');
        prepBtn.textContent = t(lang, 'battle.prepReroll', { cost: 0 });
        prepBtn.disabled = false;
      } else {
        prepBtn.classList.add('hidden');
      }
    }

    const cost = engine.getRecruitCost();
    if (!uiState.dragState?.active) {
      const costEl = container.querySelector('#hud-recruit-cost');
      if (costEl) costEl.textContent = engine.mode === 'training' ? t(lang, 'battle.freeCost') : `${cost} 糧`;
      recBtn.disabled = engine.isBenchFull() || engine.food < cost || engine.phase === 'ended' || engine.phase === 'kit';
    }

    // Story objective pill, tempTile, & special action button
    const storyObjEl = container.querySelector('#hud-story-obj');
    if (storyObjEl && engine.mode === 'story' && engine.storyState) {
      const ss = engine.storyState;
      const parts = [];
      if (ss.siegeGate?.active) {
        const pct = Math.max(0, Math.ceil((ss.siegeGate.hp / Math.max(1, ss.siegeGate.maxHp)) * 100));
        parts.push(`${t(lang, 'story.siegeGateHp')} ${pct}%${ss.siegeGate.vulnerable ? ` (${t(lang, 'story.siegeGateVulnerable')})` : ''}`);
      }
      if (ss.convoy?.active) {
        parts.push(`${t(lang, 'story.convoyHp')} ${ss.convoy.hp}/${ss.convoy.maxHp}`);
      }
      if (ss.sevenStarLamp?.active && engine.wave >= 21) {
        parts.push(t(lang, 'story.lampProgress', { n: ss.sevenStarLamp.litCount }));
      }
      if (ss.escapePath?.active && engine.wave >= 21) {
        parts.push(t(lang, 'story.escapeProgress', { n: ss.escapePath.segments }));
      }
      if (parts.length > 0) {
        storyObjEl.classList.remove('hidden');
        storyObjEl.textContent = parts.join(' · ');
      } else {
        storyObjEl.classList.add('hidden');
      }
    }

    const tempWrap = container.querySelector('#temp-tile-wrap');
    if (tempWrap) {
      if (engine.storyState?.tempTile) {
        tempWrap.classList.remove('hidden');
        const tCv = container.querySelector('#temp-tile-cv');
        drawHiDpiTile(tCv, 38, engine.storyState.tempTile, { pad: 2, skinId: save.activeSkin });
      } else {
        tempWrap.classList.add('hidden');
      }
    }

    const actBtn = container.querySelector('#btn-story-action');
    if (actBtn) {
      const act = engine.storyState?.specialAction;
      if (act && !act.used) {
        actBtn.classList.remove('hidden');
        actBtn.textContent = act.label?.[lang] || act.label?.zh || act.id;
        actBtn.disabled = act.cost > 0 && engine.food < act.cost;
      } else {
        actBtn.classList.add('hidden');
      }
    }

    // Zhuge Liang next preview
    const previewWrap = container.querySelector('#preview-wrap');
    if (engine.hasGeneralOnBoard('zhugeliang') && engine.nextPreviewChar) {
      previewWrap.classList.remove('hidden');
      const pCv = container.querySelector('#preview-tile-cv');
      drawHiDpiTile(pCv, 34, {
        char: engine.nextPreviewChar.char,
        kind: engine.nextPreviewChar.kind,
        troopType: engine.nextPreviewChar.troopType,
        level: 1,
        hasLevel: engine.nextPreviewChar.kind === 'troop',
      }, { pad: 2, skinId: save.activeSkin });
    } else {
      previewWrap.classList.add('hidden');
    }

    // Active Bonds floating pills (bottom-left above bench)
    const bondsEl = container.querySelector('#hud-bonds');
    if (uiState.selectedBondId && !engine.activeBonds.some(b => b.bond.id === uiState.selectedBondId)) {
      uiState.selectedBondId = null;
      renderBondPopover();
    }
    const bondsSig = engine.activeBonds.map(b => b.bond.id).join(',') + '|' + (uiState.selectedBondId || '');
    if (bondsSig !== lastBondsSig) {
      lastBondsSig = bondsSig;
      bondsEl.innerHTML = engine.activeBonds.map(b => `
        <button type="button" class="hud-bond-pill ${uiState.selectedBondId === b.bond.id ? 'active' : ''}" data-bond-id="${b.bond.id}">
          ✦ ${t(lang, `bonds.${b.bond.id}.name`)}
        </button>
      `).join('');
      bondsEl.querySelectorAll('[data-bond-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const bid = btn.dataset.bondId;
          uiState.selectedBondId = uiState.selectedBondId === bid ? null : bid;
          audio.playSfx('click');
          renderBondPopover();
          syncHud();
        });
      });
    }

    // Manual Ult floating pills
    const ultsEl = container.querySelector('#hud-ults');
    if (save.settings.ultMode === 'manual') {
      const readyUnits = engine.formedGenerals.filter(f => {
        const g = GENERAL_MAP[f.generalId];
        const st = engine.unitStates[f.key];
        return (g.isMain || f.level >= 5) && st && st.ultCd <= 0;
      });
      const ultsSig = readyUnits.map(f => f.key).join(',');
      if (ultsSig !== lastUltsSig) {
        lastUltsSig = ultsSig;
        ultsEl.innerHTML = readyUnits.map(f => `
          <button type="button" class="ult-ready-btn" data-cast-ult="${f.key}">
            ${GENERAL_MAP[f.generalId].glyphs.join('')} · ${t(lang, 'battle.ultReady')}
          </button>
        `).join('');
        ultsEl.querySelectorAll('[data-cast-ult]').forEach(b => {
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            engine.triggerUlt(b.dataset.castUlt);
            syncHud();
          });
        });
      }
    } else if (lastUltsSig !== '') {
      lastUltsSig = '';
      ultsEl.innerHTML = '';
    }

    // Bench slots (re-render when signature changes)
    const sig = engine.bench.map(t => (t ? `${t.id}:${t.level}:${engine.bondHintChars.has(t.char) ? 1 : 0}` : '_')).join(',') + `|${save.activeSkin}|sel:${uiState.selectedBenchIdx}`;
    if (sig !== lastHudSig) {
      lastHudSig = sig;
      const benchEl = container.querySelector('#hud-bench');
      benchEl.innerHTML = engine.bench.map((tile, idx) => `
        <div class="bench-slot ${uiState.selectedBenchIdx === idx && tile ? 'selected' : ''}" data-bench-idx="${idx}">
          ${tile ? `<canvas width="46" height="46" data-bench-cv="${idx}"></canvas>` : ''}
        </div>
      `).join('');

      benchEl.querySelectorAll('[data-bench-cv]').forEach(cv => {
        const idx = parseInt(cv.dataset.benchCv, 10);
        const tile = engine.bench[idx];
        if (tile) {
          if (document.fonts && !document.fonts.check('bold 24px "Yuji Syuku"', tile.char)) {
            document.fonts.load('bold 24px "Yuji Syuku"', tile.char).then(() => {
              if (!destroyed) lastHudSig = '';
            }).catch(() => {});
          }
          drawHiDpiTile(cv, 46, tile, {
            pad: 2,
            skinId: save.activeSkin,
            bondGlow: engine.bondHintChars.has(tile.char),
            time: engine.battleTime,
          });
        }
      });
    }
  };

  // ---------- Drag & Drop + Tap Selection ----------

  const getBoardCellFromClient = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const col = Math.floor((x - layout.offsetX) / layout.cellSize);
    const row = Math.floor((y - layout.offsetY) / layout.cellSize);
    if (col >= 0 && col < CONSTANTS.BOARD_COLS && row >= 0 && row < CONSTANTS.BOARD_ROWS) {
      return { col, row };
    }
    return null;
  };

  const getBenchIdxFromClient = (clientX, clientY) => {
    const slots = container.querySelectorAll('.bench-slot');
    for (const s of slots) {
      const r = s.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        return parseInt(s.dataset.benchIdx, 10);
      }
    }
    return -1;
  };

  const computeDragMergeTargets = (source, tile) => {
    const targets = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (source.type === 'board' && source.col === c && source.row === r) continue;
        const dst = engine.board[r][c];
        if (!dst) continue;
        const dstFormed = engine.getFormedAt(c, r);
        if (dstFormed) {
          const isSelf = source.type === 'board' && dstFormed.cells.some(([fc, fr]) => fc === source.col && fr === source.row);
          if (!isSelf && canFeedTileToGeneral(tile, dstFormed, dstFormed.level)) {
            targets.push({ type: 'board', col: c, row: r });
          }
        } else {
          const srcFormed = source.type === 'board' ? engine.getFormedAt(source.col, source.row) : null;
          if (!srcFormed && canMergeTiles(tile, dst)) {
            targets.push({ type: 'board', col: c, row: r });
          }
        }
      }
    }
    return targets;
  };

  const startDragCandidate = (source, tile, e) => {
    if (!tile || engine.phase === 'ended' || engine.phase === 'kit') return;
    uiState.dragState = {
      source,
      tile,
      isTouch: e.pointerType === 'touch',
      startX: e.clientX,
      startY: e.clientY,
      clientX: e.clientX,
      clientY: e.clientY,
      active: false,
    };
  };

  const onPointerDown = (e) => {
    if (uiState.selectedBondId && !e.target?.closest?.('.hud-bond-pill, .bond-popover')) {
      uiState.selectedBondId = null;
      renderBondPopover();
      syncHud();
    }
    if (e.target && e.target.closest && e.target.closest('#battle-detail-slot, #battle-modal-slot, .battle-topbar, .bonds-float-strip, .ults-float-strip, .bond-popover, button')) {
      return;
    }
    if (uiState.placingFence) {
      const cell = getBoardCellFromClient(e.clientX, e.clientY);
      if (cell) {
        if (engine.placeFence(cell.col, cell.row)) {
          audio.playSfx('place');
          if (engine.gimmick.fencesRemaining <= 0) uiState.placingFence = false;
          syncHud();
        }
      }
      return;
    }
    if (uiState.placingHoe) {
      const cell = getBoardCellFromClient(e.clientX, e.clientY);
      if (cell) {
        const res = engine.tillCell(cell.col, cell.row);
        if (res.ok) {
          if (engine.hoes <= 0) uiState.placingHoe = false;
          syncHud();
        }
      } else {
        uiState.placingHoe = false;
        syncHud();
      }
      return;
    }

    const bIdx = getBenchIdxFromClient(e.clientX, e.clientY);
    if (bIdx >= 0 && engine.bench[bIdx]) {
      startDragCandidate({ type: 'bench', index: bIdx }, engine.bench[bIdx], e);
      return;
    }

    if (e.target?.closest?.('#temp-tile-wrap') && engine.storyState?.tempTile) {
      startDragCandidate({ type: 'temp' }, engine.storyState.tempTile, e);
      return;
    }

    const cell = getBoardCellFromClient(e.clientX, e.clientY);
    if (uiState.selectedBenchIdx !== null && engine.bench[uiState.selectedBenchIdx]) {
      if (cell) {
        const ch = engine.map.grid[cell.row]?.[cell.col];
        if (ch === '.' && !engine.isCellReclaimed(cell.col, cell.row)) {
          app.toast(t(lang, 'battle.landLocked'));
          return;
        }
        const moveRes = engine.moveTile({ type: 'bench', index: uiState.selectedBenchIdx }, { type: 'board', col: cell.col, row: cell.row });
        uiState.selectedBenchIdx = null;
        if (moveRes.ok) {
          audio.playSfx('place');
          runAutoMerge();
        }
        syncHud();
        return;
      } else {
        uiState.selectedBenchIdx = null;
        syncHud();
      }
    }

    if (cell && engine.board[cell.row]?.[cell.col]) {
      startDragCandidate({ type: 'board', col: cell.col, row: cell.row }, engine.board[cell.row][cell.col], e);
    } else if (cell) {
      uiState.selectedUnit = null;
      container.querySelector('#battle-detail-slot').innerHTML = '';
    }
  };

  const onPointerMove = (e) => {
    const ds = uiState.dragState;
    if (!ds) return;
    ds.clientX = e.clientX;
    ds.clientY = e.clientY;
    if (!ds.active && Math.hypot(ds.clientX - ds.startX, ds.clientY - ds.startY) > 7) {
      ds.active = true;
      uiState.dragMergeTargets = computeDragMergeTargets(ds.source, ds.tile);
      drawHiDpiTile(dragGhostCv, 56, ds.tile, { pad: 2, skinId: save.activeSkin });
      dragGhost.classList.remove('hidden');

      const lv = ds.tile.hasLevel ? ds.tile.level : 1;
      const sellVal = CONSTANTS.SELL_BASE_PRICE * Math.pow(2, lv - 1);
      setRecruitSellMode(true, sellVal);
    }

    if (ds.active) {
      const offsetY = ds.isTouch ? -24 : 0;
      dragGhost.style.left = `${ds.clientX - 28}px`;
      dragGhost.style.top = `${ds.clientY - 28 + offsetY}px`;
      const recRect = recBtn.getBoundingClientRect();
      const dropY = ds.clientY + offsetY;
      const overSell = e.clientX >= recRect.left - 14 && e.clientX <= recRect.right + 14 && dropY >= recRect.top - 14 && dropY <= recRect.bottom + 14;
      recBtn.classList.toggle('sell-hover', overSell);
    }
  };

  const onPointerUp = (e) => {
    const ds = uiState.dragState;
    if (!ds) return;
    uiState.dragState = null;
    uiState.dragMergeTargets = [];
    const recRect = ds.active ? recBtn.getBoundingClientRect() : null;
    dragGhost.classList.add('hidden');
    setRecruitSellMode(false);

    if (!ds.active) {
      // It was a tap! Select unit for inspection
      _handleTileTap(ds.source, ds.tile);
      return;
    }

    const dropY = ds.isTouch ? (e.clientY - 24) : e.clientY;
    const dropX = e.clientX;

    // Check Sell drop on bottom Recruit button
    if (recRect && recRect.width > 0 && dropX >= recRect.left - 14 && dropX <= recRect.right + 14 && dropY >= recRect.top - 14 && dropY <= recRect.bottom + 14) {
      engine.sellTile(ds.source);
      uiState.selectedUnit = null;
      container.querySelector('#battle-detail-slot').innerHTML = '';
      syncHud();
      return;
    }

    // Check Board drop
    const cell = getBoardCellFromClient(dropX, dropY);
    if (cell) {
      const moveRes = engine.moveTile(ds.source, { type: 'board', col: cell.col, row: cell.row });
      if (!moveRes.ok && moveRes.reason === 'untilled') {
        app.toast(t(lang, 'battle.landLocked'));
      } else if (moveRes.ok) {
        runAutoMerge();
      }
      syncHud();
      return;
    }

    // Check Bench drop
    const bIdx = getBenchIdxFromClient(e.clientX, e.clientY);
    if (bIdx >= 0) {
      const mRes = engine.moveTile(ds.source, { type: 'bench', index: bIdx });
      if (mRes.ok) runAutoMerge();
      syncHud();
    }
  };

  const _handleTileTap = (source, tile) => {
    if (source.type === 'bench') {
      uiState.selectedBenchIdx = (uiState.selectedBenchIdx === source.index) ? null : source.index;
      syncHud();
      if (uiState.selectedBenchIdx !== null) {
        uiState.selectedUnit = null;
        _openDetailCard(null, source, tile);
      } else {
        container.querySelector('#battle-detail-slot').innerHTML = '';
      }
      return;
    }
    uiState.selectedBenchIdx = null;
    if (source.type === 'board') {
      const formed = engine.getFormedAt(source.col, source.row);
      if (formed) {
        uiState.selectedUnit = { kind: 'formed', key: formed.key, col: source.col, row: source.row };
        _openDetailCard(formed, source);
        return;
      }
      uiState.selectedUnit = { kind: tile.kind, col: source.col, row: source.row };
      _openDetailCard(null, source, tile);
    } else {
      uiState.selectedUnit = null;
      _openDetailCard(null, source, tile);
    }
  };

  const _openDetailCard = (formed, source, singleTile = null) => {
    const slot = container.querySelector('#battle-detail-slot');
    if (formed) {
      const gen = GENERAL_MAP[formed.generalId];
      const stats = engine._getUnitStats(formed);
      const st = engine.unitStates[formed.key];
      const expObj = engine.generalExp[gen.id] || { exp: 0, level: formed.level };
      const need = formed.level >= 5 ? 'MAX' : CONSTANTS.EXP_TO_NEXT[formed.level - 1];
      const w = getGeneralEquippedWeapon(save, gen.id);
      const relBonds = BONDS.filter(b =>
        (b.members && b.members.includes(gen.id)) || (b.pool && b.pool.includes(gen.id))
      );

      const genName = t(lang, `generals.${gen.id}.name`);
      const genKana = lang === 'ja' ? t(lang, `generals.${gen.id}.kana`) : '';
      const genTitleHtml = genKana && genKana !== `generals.${gen.id}.kana`
        ? `<ruby>${genName}<rt>${genKana}</rt></ruby>`
        : genName;
      const isMaxLv = formed.level >= CONSTANTS.MAX_LEVEL;
      const expPct = isMaxLv ? 100 : Math.min(100, Math.round((expObj.exp / need) * 100));

      slot.innerHTML = `
        <div class="detail-sheet card-ink faction-${gen.faction}">
          <button class="modal-close" id="close-detail">✕</button>
          <div class="detail-head">
            <canvas width="64" height="64" data-gen-id="${gen.id}" data-scale="1.0"></canvas>
            <div style="flex:1;min-width:0">
              <div class="detail-title">
                <strong>${genTitleHtml}</strong>
                <span class="rank-pill ${gen.isMain ? 'rank-general' : 'rank-junior'}">${t(lang, gen.isMain ? 'formation.mainTag' : 'formation.juniorTag')}</span>
                <span class="wclass-pill wclass-${gen.weaponClass}">${t(lang, `weaponClass.${gen.weaponClass}`)}</span>
                <span class="kanji-tag">${gen.glyphs.join('')}</span>
                <span class="lv-pill">Lv.${formed.level}</span>
                ${formed.heritage ? `<span class="heritage-pill">${t(lang, 'battle.heritageActive')}</span>` : ''}
              </div>
              <div class="detail-stats-row">
                <span>${t(lang, 'battle.statsAtk')} ${Math.round(stats.atk)}</span>
                <span>${t(lang, 'battle.statsRange')} ${stats.range.toFixed(1)}</span>
                <span>${t(lang, 'battle.statsSpeed')} ${(1 / stats.interval).toFixed(2)}/s</span>
              </div>
              <div class="detail-exp-row">
                <span class="detail-exp-label">${t(lang, 'battle.statsExp')}</span>
                <div class="detail-exp-track">
                  <div class="detail-exp-fill ${isMaxLv ? 'max' : ''}" style="width:${expPct}%"></div>
                  <span class="detail-exp-val">${isMaxLv ? t(lang, 'battle.maxLevel') : `${expObj.exp}/${need}`}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="detail-body">
            <div><strong>${t(lang, 'battle.statsPassive')}:</strong> ${t(lang, `generals.${gen.id}.passive`)}</div>
            <div><strong>${t(lang, 'battle.statsUlt')} (${t(lang, `generals.${gen.id}.ultName`)}):</strong> ${t(lang, `generals.${gen.id}.ultDesc`)}</div>
            <div><strong>${t(lang, 'battle.statsWeapon')}:</strong> ${w ? t(lang, `weapons.${w.templateId}`) : t(lang, 'battle.unequipped')}</div>
            ${w && w.quality === 'famed' && w.templateId === gen.famedWeaponId ? `<div class="detail-exclusive-line"><strong>✦ ${t(lang, 'battle.exclusiveActive')}:</strong> ${t(lang, `famedBonus.${w.templateId}`)}</div>` : ''}
            <div class="detail-bonds"><strong>${t(lang, 'battle.statsBonds')}:</strong> ${relBonds.map(b => t(lang, `bonds.${b.id}.name`)).join(' / ') || '—'}</div>
          </div>
          <div class="detail-actions">
            ${formed.hasOverlapChoice ? `<button class="btn-secondary btn-sm" id="btn-switch-spell">⇄ ${t(lang, 'battle.switchSpell')}</button>` : ''}
            ${(gen.isMain || formed.level >= 5) ? `<button class="btn-primary btn-sm" id="btn-manual-ult" ${st.ultCd > 0 ? 'disabled' : ''}>${t(lang, 'battle.releaseUlt')} ${st.ultCd > 0 ? `(${Math.ceil(st.ultCd)}s)` : ''}</button>` : ''}
          </div>
        </div>
      `;
      hydrateCanvasPortraits(slot);
      slot.querySelector('#close-detail').addEventListener('click', () => { slot.innerHTML = ''; uiState.selectedUnit = null; });
      slot.querySelector('#btn-switch-spell')?.addEventListener('click', () => {
        engine.cycleOverlapAt(source.col, source.row);
        slot.innerHTML = '';
        uiState.selectedUnit = null;
        syncHud();
      });
      slot.querySelector('#btn-manual-ult')?.addEventListener('click', () => {
        if (engine.triggerUlt(formed.key)) {
          slot.innerHTML = '';
          syncHud();
        }
      });
    } else if (singleTile) {
      const lv = singleTile.hasLevel ? singleTile.level : 1;
      const sellVal = CONSTANTS.SELL_BASE_PRICE * Math.pow(2, lv - 1);
      let infoLine = '';
      let recipeHtml = '';

      if (singleTile.kind === 'troop') {
        infoLine = `${t(lang, `troop.${singleTile.troopType}Name`)} · ${t(lang, 'battle.statsAtk')} ${Math.round(CONSTANTS.TROOPS[singleTile.troopType].atk * Math.pow(CONSTANTS.ATTACK_PER_LEVEL, lv - 1))} · ${t(lang, 'battle.statsSpeed')} ${(1 / CONSTANTS.TROOPS[singleTile.troopType].interval).toFixed(2)}/s`;
      } else {
        infoLine = t(lang, 'battle.feedHint');
        const candidates = [];
        const seenIds = new Set();
        if (engine.mode === 'story' && engine.storyState) {
          const removed = new Set(engine.storyState.removedGenerals || []);
          for (const gid of engine.storyState.activePool) {
            if (removed.has(gid) || seenIds.has(gid)) continue;
            seenIds.add(gid);
            const g = GENERAL_MAP[gid];
            if (g && g.glyphs.includes(singleTile.char)) {
              candidates.push(g);
            }
          }
        } else {
          for (const gid of engine.formationGroups) {
            const grp = GROUP_MAP[gid];
            if (!grp) continue;
            for (const genId of [grp.mainId, grp.juniorId]) {
              if (seenIds.has(genId)) continue;
              seenIds.add(genId);
              const g = GENERAL_MAP[genId];
              if (g && g.glyphs.includes(singleTile.char)) {
                candidates.push(g);
              }
            }
          }
        }
        candidates.sort((a, b) => (a.isMain === b.isMain ? 0 : (a.isMain ? -1 : 1)));
        if (candidates.length > 0) {
          const pills = candidates.map(g => {
            const kanjiHtml = g.glyphs.map(ch =>
              ch === singleTile.char ? `<span class="recipe-char-hl">${ch}</span>` : ch
            ).join('');
            const roleTag = t(lang, g.isMain ? 'formation.mainTag' : 'formation.juniorTag');
            const troopTag = t(lang, `troop.${g.troop}`);
            const nameStr = t(lang, `generals.${g.id}.name`);
            const kanaStr = lang === 'ja' ? t(lang, `generals.${g.id}.kana`) : '';
            const nameDisplay = kanaStr && kanaStr !== `generals.${g.id}.kana`
              ? `<ruby>${nameStr}<rt>${kanaStr}</rt></ruby>`
              : nameStr;
            const roleCls = g.isMain ? 'rank-general' : 'rank-junior';
            return `<span class="form-recipe-pill faction-${g.faction}"><strong>${kanjiHtml}</strong> · ${nameDisplay} <span class="rank-pill ${roleCls}">${roleTag}</span><small>${troopTag}</small></span>`;
          }).join('');
          recipeHtml = `
            <div class="form-recipe-box">
              <div class="form-recipe-title">${t(lang, 'battle.canFormLabel')}</div>
              <div class="form-recipe-list">${pills}</div>
            </div>
          `;
        }
      }

      slot.innerHTML = `
        <div class="detail-sheet card-ink">
          <button class="modal-close" id="close-detail">✕</button>
          <div class="detail-head">
            <div class="tile-preview-lg">${singleTile.char}</div>
            <div>
              <strong>${singleTile.char}</strong> ${singleTile.hasLevel ? `Lv.${lv}` : ''}
              <div class="muted">${infoLine}</div>
            </div>
          </div>
          ${recipeHtml}
        </div>
      `;
      slot.querySelector('#close-detail').addEventListener('click', () => { slot.innerHTML = ''; uiState.selectedUnit = null; });
    }
  };

  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  // ---------- Action Buttons ----------

  const runAutoMerge = () => {
    if (!autoMerge || uiState.dragState?.active || engine.phase === 'ended' || engine.phase === 'kit') return;
    const res = engine.autoMergeAllTroops();
    if (res.merged > 0 && uiState.selectedBenchIdx !== null && !engine.bench[uiState.selectedBenchIdx]) {
      uiState.selectedBenchIdx = null;
    }
  };

  container.querySelector('#btn-recruit').addEventListener('click', () => {
    const res = engine.recruit();
    if (!res.ok) {
      app.toast(res.reason === 'bench_full' ? t(lang, 'battle.benchFull') : t(lang, 'battle.noFood'));
    } else {
      runAutoMerge();
    }
    syncHud();
  });

  const autoRecBtn = container.querySelector('#btn-auto-recruit');
  autoRecBtn.addEventListener('click', () => {
    autoRecruit = !autoRecruit;
    autoRecruitTimer = 0.45;
    autoRecBtn.classList.toggle('active', autoRecruit);
    autoRecBtn.textContent = t(lang, autoRecruit ? 'battle.autoRecruitOn' : 'battle.autoRecruit');
    audio.playSfx('click');
  });

  container.querySelector('#btn-prep')?.addEventListener('click', () => {
    if (uiState.selectedBenchIdx === null) return;
    const res = engine.prepRerollBenchTile(uiState.selectedBenchIdx);
    if (!res.ok) {
      if (res.reason === 'no_food') app.toast(t(lang, 'battle.noFood'));
      return;
    }
    audio.playSfx('recruit');
    runAutoMerge();
    syncHud();
  });

  container.querySelector('#btn-start-wave').addEventListener('click', () => {
    audio.playSfx('taiko');
    engine.startWaveEarly();
    syncHud();
  });

  container.querySelector('#btn-fence')?.addEventListener('click', () => {
    uiState.placingFence = !uiState.placingFence;
    if (uiState.placingFence) uiState.placingHoe = false;
    syncHud();
  });

  container.querySelector('#btn-story-action')?.addEventListener('click', () => {
    if (engine.triggerStoryAction()) {
      audio.playSfx('ult');
      syncHud();
    } else {
      app.toast(t(lang, 'battle.noFood'));
    }
  });

  container.querySelector('#btn-hoe')?.addEventListener('click', () => {
    if (uiState.placingHoe) {
      uiState.placingHoe = false;
      audio.playSfx('click');
      syncHud();
      return;
    }
    if (engine.hoes > 0) {
      uiState.placingHoe = true;
      uiState.placingFence = false;
      audio.playSfx('click');
    } else {
      const res = engine.buyHoe();
      if (res.ok) {
        uiState.placingHoe = true;
        uiState.placingFence = false;
        audio.playSfx('click');
      } else if (res.reason === 'no_food') {
        app.toast(t(lang, 'battle.noFood'));
      } else if (res.reason === 'all_reclaimed') {
        app.toast(t(lang, 'battle.hoeAllReclaimed'));
      }
    }
    syncHud();
  });

  const autoMergeBtn = container.querySelector('#btn-auto-merge');
  autoMergeBtn?.addEventListener('click', () => {
    autoMerge = !autoMerge;
    autoMergeBtn.classList.toggle('active', autoMerge);
    audio.playSfx('click');
    app.toast(t(lang, autoMerge ? 'battle.autoMergeOn' : 'battle.autoMergeOff'));
    if (autoMerge) runAutoMerge();
    syncHud();
  });

  container.querySelector('#btn-speed').addEventListener('click', (e) => {
    speedMult = speedMult === 1 ? 2 : 1;
    e.currentTarget.textContent = `×${speedMult}`;
    audio.playSfx('click');
  });

  container.querySelector('#btn-pause').addEventListener('click', () => {
    paused = true;
    engine.saveProgress();
    _openPauseModal();
  });

  // ---------- Modals (Pause, Tutorial, Kit, Pick Char, Settlement) ----------

  const _openPauseModal = () => {
    const slot = container.querySelector('#battle-modal-slot');
    slot.innerHTML = `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body">
            <h3>${t(lang, 'battle.pausedTitle')}</h3>
            <p class="muted">${t(lang, 'battle.pausedNote')}</p>
            <div class="modal-btn-col">
              <button class="btn-primary btn-full" id="pm-resume">${t(lang, 'battle.resume')}</button>
              <button class="btn-secondary btn-full" id="pm-ult-toggle">${save.settings.ultMode === 'auto' ? t(lang, 'battle.autoUlt') : t(lang, 'battle.manualUlt')}</button>
              <button class="btn-secondary btn-full" id="pm-save-exit">${t(lang, 'battle.saveExit')}</button>
              <button class="btn-danger btn-full" id="pm-restart">${t(lang, 'battle.restart')}</button>
            </div>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;
    slot.querySelector('#pm-resume').addEventListener('click', () => {
      paused = false;
      slot.innerHTML = '';
    });
    slot.querySelector('#pm-ult-toggle').addEventListener('click', (e) => {
      save.settings.ultMode = save.settings.ultMode === 'auto' ? 'manual' : 'auto';
      writeSave(save);
      e.currentTarget.textContent = save.settings.ultMode === 'auto' ? t(lang, 'battle.autoUlt') : t(lang, 'battle.manualUlt');
      syncHud();
    });
    slot.querySelector('#pm-save-exit').addEventListener('click', () => {
      engine.saveProgress();
      app.navigate('menu');
    });
    slot.querySelector('#pm-restart').addEventListener('click', () => {
      slot.innerHTML = '';
      app.startBattle({ mapId: engine.mapId, mode: engine.mode, chapterId: engine.chapterId, difficulty: engine.difficulty, trainingWave: engine.trainingWave });
    });
  };

  const _openKitModal = () => {
    if (!engine.pendingKitChoices) return;
    const slot = container.querySelector('#battle-modal-slot');
    const rerollsLeft = Math.max(0, CONSTANTS.KIT_REROLL_MAX - (engine.kitRerollsUsed || 0));
    const rerollCost = engine.mode === 'training' ? 0 : CONSTANTS.KIT_REROLL_COST;
    const canReroll = rerollsLeft > 0 && engine.food >= rerollCost;
    let lockedPick = false;

    slot.innerHTML = `
      <div class="modal-backdrop dark">
        <div class="kit-scroll-modal scroll-unfold">
          <div class="scroll-rod"></div>
          <div class="kit-scroll-body">
            <h3 class="kit-modal-title">${t(lang, 'battle.kitTitle')}</h3>
            <div class="kit-scroll-grid">
              ${engine.pendingKitChoices.map(kid => {
                const k = KITS.find(x => x.id === kid) || { rarity: 'common', icon: 'kit_fire' };
                const rKey = k.rarity === 'epic' ? 'rarityEpic' : (k.rarity === 'rare' ? 'rarityRare' : 'rarityCommon');
                return `
                  <button class="kit-scroll-card rarity-${k.rarity}" data-pick-kit="${kid}">
                    <span class="kit-rod-top"></span>
                    <span class="kit-seal">${t(lang, `battle.${rKey}`)}</span>
                    <span class="kit-icon-wrap">${icon(k.icon)}</span>
                    <span class="kit-name">${t(lang, `kits.${kid}.name`)}</span>
                    <span class="kit-desc">${t(lang, `kits.${kid}.desc`)}</span>
                    <span class="kit-rod-bot"></span>
                  </button>
                `;
              }).join('')}
            </div>
            <button class="btn-secondary kit-reroll-btn" id="btn-kit-reroll" ${canReroll ? '' : 'disabled'}>
              ${t(lang, 'battle.kitReroll', { cost: rerollCost, left: rerollsLeft })}
            </button>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;

    slot.querySelectorAll('[data-pick-kit]').forEach(b => {
      b.addEventListener('click', () => {
        if (lockedPick) return;
        lockedPick = true;
        audio.playSfx('click');
        slot.querySelectorAll('[data-pick-kit]').forEach(other => {
          if (other === b) other.classList.add('is-chosen');
          else other.classList.add('is-faded');
        });
        const chosenId = b.dataset.pickKit;
        setTimeout(() => {
          if (destroyed) return;
          slot.innerHTML = '';
          engine.selectKit(chosenId);
          syncHud();
        }, 230);
      });
    });

    slot.querySelector('#btn-kit-reroll')?.addEventListener('click', () => {
      if (lockedPick) return;
      if (engine.rerollKits()) {
        audio.playSfx('recruit');
        _openKitModal();
        syncHud();
      }
    });
  };

  const _openPickCharModal = () => {
    const chars = engine.getFormationPickableChars();
    const slot = container.querySelector('#battle-modal-slot');
    slot.innerHTML = `
      <div class="modal-backdrop dark">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body">
            <h3>${t(lang, 'battle.kitPickTitle')}</h3>
            <div class="char-pick-grid">
              ${chars.map(ch => `<button class="char-pick-tile" data-pick-ch="${ch}">${ch}</button>`).join('')}
            </div>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;
    slot.querySelectorAll('[data-pick-ch]').forEach(b => {
      b.addEventListener('click', () => {
        audio.playSfx('recruit');
        engine.confirmPickChar(b.dataset.pickCh);
        slot.innerHTML = '';
        syncHud();
      });
    });
  };

  const _showStoryDialogue = (key, { midWave = false, forceShow = false, onDone = null } = {}) => {
    if (engine.mode !== 'story' || !engine.chapterId) {
      if (onDone) onDone();
      return;
    }
    const lines = STORY_DIALOGUES[engine.chapterId]?.[key];
    if (!lines || !lines.length) {
      if (onDone) onDone();
      return;
    }
    const alreadySeen = Boolean(save.storyProgress?.[engine.chapterId]?.cleared);
    if (alreadySeen && !forceShow) {
      if (onDone) onDone();
      return;
    }

    const slot = container.querySelector('#story-dialogue-slot');
    if (!slot) { if (onDone) onDone(); return; }

    let idx = 0;
    const prevPaused = paused;
    if (!midWave) paused = true;

    const closeDialogue = () => {
      slot.innerHTML = '';
      if (!midWave) paused = prevPaused;
      if (onDone) onDone();
    };

    const renderLine = () => {
      const ln = lines[idx];
      if (!ln) { closeDialogue(); return; }
      const spName = ln.name?.[lang] || ln.name?.zh || '';
      const spText = ln.text?.[lang] || ln.text?.zh || '';
      const eraLoc = (idx === 0 && key === 'start' && engine.chapter?.eraLoc)
        ? `<div class="dlg-eraloc">${engine.chapter.eraLoc[lang] || engine.chapter.eraLoc.zh}</div>`
        : '';

      if (midWave) {
        slot.innerHTML = `
          <div class="story-dlg-banner">
            <div class="dlg-speaker">${spName}</div>
            <div class="dlg-text">${spText}</div>
          </div>
        `;
        setTimeout(() => {
          if (destroyed) return;
          idx++;
          if (idx < lines.length) renderLine();
          else closeDialogue();
        }, 3000);
      } else {
        slot.innerHTML = `
          <div class="story-dlg-backdrop">
            ${eraLoc}
            <div class="story-dlg-box side-${ln.side || 'left'}">
              <div class="dlg-head-row">
                <div class="dlg-portrait-badge">${spName.slice(0, 1) || '将'}</div>
                <div class="dlg-speaker">${spName}</div>
                <button class="dlg-skip-btn" id="btn-dlg-skip">${t(lang, 'story.skipDialogue')}</button>
              </div>
              <div class="dlg-text">${spText}</div>
              <div class="dlg-next-hint">${t(lang, 'story.nextDialogue')} ▸</div>
            </div>
          </div>
        `;
        slot.querySelector('#btn-dlg-skip')?.addEventListener('click', (e) => {
          e.stopPropagation();
          closeDialogue();
        });
        slot.querySelector('.story-dlg-backdrop')?.addEventListener('click', () => {
          idx++;
          if (idx < lines.length) renderLine();
          else closeDialogue();
        });
      }
    };

    renderLine();
  };

  const _showStoryBossIntro = (bossId) => {
    const bSpec = STORY_BOSSES[bossId];
    if (!bSpec) return;
    const slot = container.querySelector('#story-boss-intro-slot');
    if (!slot) return;
    const bTitle = bSpec.title?.[lang] || bSpec.title?.zh || '';
    const bName = bSpec.name?.[lang] || bSpec.name?.zh || '';
    slot.innerHTML = `
      <div class="story-boss-curtain">
        <div class="boss-curtain-title">${bTitle}</div>
        <div class="boss-curtain-name">${bName}</div>
      </div>
    `;
    setTimeout(() => {
      if (!destroyed) slot.innerHTML = '';
    }, 1450);
  };

  const _openSettlementModal = (summary) => {
    paused = true;
    const slot = container.querySelector('#battle-modal-slot');
    const isWin = summary.result === 'win';
    let selectedFamed = null;

    const renderSettle = () => {
      const starsHtml = isWin ? `<div class="settle-stars">${[1, 2, 3].map(s => `<span class="${s <= summary.stars ? 'star-on' : 'star-off'}">★</span>`).join('')}</div>` : '';
      const dropsHtml = summary.droppedWeapons.map(w => `<span class="drop-chip quality-${w.quality}">${t(lang, `weapons.${w.templateId}`)}</span>`).join('');
      const fragHtml = summary.fragments?.amount > 0
        ? `<div class="settle-line">✦ ${t(lang, `weapons.${summary.fragments.famedId}`)} +${summary.fragments.amount}</div>`
        : (summary.fragments?.ironGain > 0 ? `<div class="settle-line">${icon('iron')} ${t(lang, 'menu.iron')} +${summary.fragments.ironGain}</div>` : '');
      const unlocksHtml = summary.unlockedGroups.map(gid => `<span class="drop-chip">${t(lang, `generals.${gid}.name`)}</span>`).join('');
      const skinHtml = summary.unlockedSkin ? `<div class="settle-line">${icon('palette')} ${t(lang, `skins.${summary.unlockedSkin}`)}</div>` : '';
      const achHtml = summary.achievements.map(aid => `<span class="drop-chip">${icon('trophy')} ${t(lang, `achievementsList.${aid}.name`)}</span>`).join('');

      const famedPickHtml = (summary.firstClearFamedOptions && !selectedFamed) ? `
        <div class="first-famed-box">
          <strong>${t(lang, 'battle.firstClearFamed')}</strong>
          <div class="first-famed-row">
            ${summary.firstClearFamedOptions.map(fid => `
              <button class="famed-pick-btn" data-claim-famed="${fid}">
                <strong>${t(lang, `weapons.${fid}`)}</strong>
                <small>${t(lang, 'battle.pickFamedBtn')}</small>
              </button>
            `).join('')}
          </div>
        </div>
      ` : '';

      const storyBonusHtml = (engine.mode === 'story' && isWin) ? `
        ${summary.isIfEnding && engine.chapter?.ifEnding ? `
          <div class="stage-section story-if-banner">
            <strong>✦ ${t(lang, 'story.ifEndingTitle', { title: engine.chapter.ifEnding.title[lang] || engine.chapter.ifEnding.title.zh })}</strong>
            <div>${t(lang, 'story.ifRewardNote', { title: engine.chapter.ifEnding.rewardTitle[lang] || engine.chapter.ifEnding.rewardTitle.zh })}</div>
          </div>
        ` : ''}
        ${summary.storyClear?.firstClear && summary.storyClear.reward ? `
          <div class="stage-section">
            <strong>${t(lang, 'story.firstClearReward', { iron: summary.storyClear.reward.iron, frag: summary.storyClear.reward.fragments })}</strong>
          </div>
        ` : ''}
      ` : '';

      slot.innerHTML = `
        <div class="modal-backdrop dark">
          <div class="scroll-modal">
            <div class="scroll-rod"></div>
            <div class="scroll-body settle-body">
              <div class="settle-stamp ${isWin ? 'stamp-win' : 'stamp-lose'}">${isWin ? t(lang, 'battle.victory') : t(lang, 'battle.defeat')}</div>
              <p class="muted">${isWin ? t(lang, 'battle.victorySub') : t(lang, 'battle.defeatSub')}</p>
              ${starsHtml}
              ${storyBonusHtml}
              ${famedPickHtml}
              ${(dropsHtml || fragHtml) ? `<div class="stage-section"><strong>${t(lang, 'battle.drops')}</strong><div class="drop-wrap">${dropsHtml}</div>${fragHtml}${skinHtml}</div>` : ''}
              ${unlocksHtml ? `<div class="stage-section"><strong>${t(lang, 'battle.newUnlocks')}</strong><div class="drop-wrap">${unlocksHtml}</div></div>` : ''}
              ${achHtml ? `<div class="stage-section"><strong>${t(lang, 'battle.newAchievements')}</strong><div class="drop-wrap">${achHtml}</div></div>` : ''}
              <div class="modal-btn-col">
                <button class="btn-primary btn-full" id="btn-settle-map">${t(lang, 'battle.backToMap')}</button>
                <button class="btn-secondary btn-full" id="btn-settle-menu">${t(lang, 'battle.backToMenu')}</button>
              </div>
            </div>
            <div class="scroll-rod"></div>
          </div>
        </div>
      `;

      slot.querySelectorAll('[data-claim-famed]').forEach(b => {
        b.addEventListener('click', () => {
          const fid = b.dataset.claimFamed;
          engine.claimFirstClearFamed(fid);
          selectedFamed = fid;
          audio.playSfx('merge');
          renderSettle();
        });
      });

      slot.querySelector('#btn-settle-map').addEventListener('click', () => {
        slot.innerHTML = '';
        if (engine.mode === 'story' && engine.chapter) {
          app.navigate('campaign', { openMode: 'story', storyLine: engine.chapter.line });
        } else {
          app.navigate('campaign');
        }
      });
      slot.querySelector('#btn-settle-menu').addEventListener('click', () => {
        slot.innerHTML = '';
        app.navigate('menu');
      });
    };

    renderSettle();
  };

  // Show pending kit modal immediately if resumed inside 'kit' phase
  if (engine.phase === 'kit') {
    if (engine.pickingCharModal) _openPickCharModal();
    else _openKitModal();
  } else if (engine.mode === 'story' && engine.wave === 1 && !engineSnapshot) {
    _showStoryDialogue('start', { midWave: false });
  } else if (!save.tutorialSeen && engine.mode === 'campaign') {
    paused = true;
    const slot = container.querySelector('#battle-modal-slot');
    slot.innerHTML = `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body">
            <h3>${t(lang, 'battle.tutorialTitle')}</h3>
            <p>${t(lang, 'battle.tutorialBody')}</p>
            <button class="btn-primary btn-full" id="btn-tut-ok">${t(lang, 'battle.tutorialOk')}</button>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;
    slot.querySelector('#btn-tut-ok').addEventListener('click', () => {
      save.tutorialSeen = true;
      writeSave(save);
      paused = false;
      slot.innerHTML = '';
    });
  }

  // ---------- Main Fixed-Timestep Loop ----------

  const FIXED_DT = 1 / 60;
  const renderFrame = () => {
    const { dpr, width, height, cellSize, offsetX, offsetY } = layout;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const shake = fx.getShakeOffset();
    ctx.translate(shake.dx, shake.dy);

    // 1. Map & Grid
    renderMapAndGrid(ctx, engine, layout, uiState);

    // 2. Bond gold lines
    fx.renderBondLines(ctx, engine, layout);

    // 3. Board Tiles
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        const tile = engine.board[r][c];
        if (!tile) continue;
        // Skip drawing tile in its cell while actively dragging it
        if (uiState.dragState?.active && uiState.dragState.source.type === 'board'
            && uiState.dragState.source.col === c && uiState.dragState.source.row === r) {
          continue;
        }
        const formed = engine.getFormedAt(c, r);
        const disabled = engine._isCellDisabled(c, r, formed);
        const switchable = engine.switchableCells?.has(`${c},${r}`);
        const animSt = !formed && tile.kind === 'troop' ? engine.troopAnimStates?.[`${c},${r}`] : null;
        const atkAnim = animSt && animSt.timer > 0 && animSt.dur > 0
          ? { progress: 1 - animSt.timer / animSt.dur, angle: animSt.angle, type: tile.troopType }
          : null;
        drawSingleTile(ctx, tile, offsetX + c * cellSize, offsetY + r * cellSize, cellSize, {
          skinId: save.activeSkin,
          bondGlow: engine.bondHintChars.has(tile.char),
          disabled,
          switchable,
          hideLevelSeal: Boolean(formed),
          atkAnim,
          time: engine.battleTime,
        });
      }
    }

    // 4. Formed General Ink Frames, EXP bars, Ult Rings
    renderFormedGeneralFrames(ctx, engine, layout);

    // 5. Enemies & Formed General Chibis
    renderUnitsAndEnemies(ctx, engine, layout);

    // 6. Weather foreground
    renderWeatherForeground(ctx, engine, layout);

    // 7. Projectiles, Attack FX, Ult FX, Damage Numbers, Banners, Boss Intro
    fx.renderProjectilesAndEffects(ctx, engine, layout);

    ctx.restore();
  };

  const loop = (now) => {
    if (destroyed) return;
    const rawDt = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;

    if (!paused && engine.phase !== 'ended') {
      accum += rawDt * speedMult;
      while (accum >= FIXED_DT) {
        engine.step(FIXED_DT);
        fx.update(FIXED_DT);
        if (autoRecruit && engine.phase !== 'ended' && engine.phase !== 'kit') {
          autoRecruitTimer += FIXED_DT;
          if (autoRecruitTimer >= 0.45) {
            autoRecruitTimer = 0;
            if (!engine.isBenchFull() && engine.food >= engine.getRecruitCost()) {
              const r = engine.recruit();
              if (r.ok) runAutoMerge();
            }
          }
        }
        accum -= FIXED_DT;
      }

      // Periodic auto-save every 3s during active combat
      autoSaveTimer += rawDt;
      if (autoSaveTimer >= 3.0) {
        autoSaveTimer = 0;
        engine.saveProgress();
      }
    } else {
      fx.update(rawDt);
    }

    renderFrame();
    syncHud();
    rafId = requestAnimationFrame(loop);
  };

  syncHud();
  resizeCanvas();
  requestAnimationFrame(resizeCanvas);
  rafId = requestAnimationFrame(loop);

  // Auto-save when tab becomes hidden or page unloads
  const handleAutoSave = () => {
    if (!destroyed && engine.phase !== 'ended') {
      engine.saveProgress();
    }
  };
  document.addEventListener('visibilitychange', handleAutoSave);
  window.addEventListener('beforeunload', handleAutoSave);

  return () => {
    destroyed = true;
    cancelAnimationFrame(rafId);
    handleAutoSave();
    stageResizeObs?.disconnect();
    window.removeEventListener('resize', resizeCanvas);
    window.visualViewport?.removeEventListener('resize', resizeCanvas);
    container.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    document.removeEventListener('visibilitychange', handleAutoSave);
    window.removeEventListener('beforeunload', handleAutoSave);
  };
}
