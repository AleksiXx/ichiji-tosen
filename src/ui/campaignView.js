import { MAPS } from '../data/maps.js';
import { GEO_MAPS, projectLatLngPct, resolveNodeLayout } from '../data/geoData.js';
import { renderStoryMapView } from './storyMapView.js';
import { t } from '../data/i18n.js';
import { getMapArtUrl } from '../render/assets.js';
import { isMapUnlocked, isDifficultyUnlocked, isEndlessUnlocked } from '../engine/save.js';
import { hydrateCanvasPortraits } from './helpers.js';
import { audio } from '../audio/audio.js';
import { icon } from './icons.js';

export function renderCampaignView(container, app, params = {}) {
  const save = app.save;
  const lang = save.language;
  const modeTab = params.openMode || 'campaign';
  const storyLine = params.storyLine || 'shu';
  const endlessOpen = isEndlessUnlocked(save);

  let currentMapId = '01_kokin';
  for (const m of MAPS) {
    if (isMapUnlocked(save, m.id) && !save.mapProgress[m.id]?.cleared) {
      currentMapId = m.id;
      break;
    }
  }

  const renderSplitSubmap = (meta, stageList, titleText, badgeCls) => {
    const pts = stageList.map(m => {
      const lat = m.lat != null ? m.lat : 35.01;
      const lng = m.lng != null ? m.lng : 135.75;
      const pt = projectLatLngPct(lat, lng, meta);
      return { m, px: pt.x, py: pt.y };
    });
    const layout = resolveNodeLayout(pts, 350, 242, 96, 82);

    let svgHtml = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const cleared = Boolean(save.mapProgress[a.m.id]?.cleared);
      const mx = (a.px + b.px) / 2;
      const my = (a.py + b.py) / 2 - 4;
      svgHtml += `<path d="M ${a.px.toFixed(2)} ${a.py.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${b.px.toFixed(2)} ${b.py.toFixed(2)}" fill="none" stroke="${cleared ? '#2B2622' : 'rgba(43,38,34,0.45)'}" stroke-width="${cleared ? '0.85' : '0.65'}" ${cleared ? '' : 'stroke-dasharray="1.8,1.3"'} stroke-linecap="round" />`;
    }
    for (let i = 0; i < layout.length; i++) {
      const l = layout[i];
      if (l.displaced) {
        svgHtml += `<line x1="${l.px.toFixed(2)}" y1="${l.py.toFixed(2)}" x2="${l.bx.toFixed(2)}" y2="${l.by.toFixed(2)}" stroke="#2B2622" stroke-width="0.5" />`;
      }
      svgHtml += `<circle cx="${l.px.toFixed(2)}" cy="${l.py.toFixed(2)}" r="1.4" fill="#2B2622" stroke="#EFE4CC" stroke-width="0.45" />`;
    }

    const nodesHtml = layout.map((l, i) => {
      const m = pts[i].m;
      const unlocked = isMapUnlocked(save, m.id);
      const prog = save.mapProgress[m.id] || { cleared: false, bestStars: 0, bestDiff: null };
      const isCurrent = m.id === currentMapId;
      const numKanji = ['壱', '弐', '参', '肆', '伍', '陸', '秘'][m.index] || '戦';
      const factionCls = m.faction === 'sg' ? 'shu' : (m.faction === 'sk' ? 'oda' : 'mix');
      const starsHtml = prog.bestStars > 0
        ? `<div class="geo-node-stars">${[1, 2, 3].map(s => `<span class="${s <= prog.bestStars ? 'star-on' : 'star-off'}">★</span>`).join('')}</div>`
        : '';

      return `
        <button class="geo-node-wrap ${factionCls} ${unlocked ? 'unlocked' : 'locked'} ${prog.cleared ? 'cleared' : ''} ${isCurrent ? 'is-current' : ''}"
          style="left:${l.bx.toFixed(2)}%; top:${l.by.toFixed(2)}%"
          data-map-id="${m.id}">
          <span class="geo-node-medallion">
            ${unlocked ? `<span class="geo-node-seq">${numKanji}</span>` : (m.hidden ? '<span class="geo-node-seq">？</span>' : icon('lock'))}
          </span>
          <span class="geo-node-plaque">
            <span class="geo-node-name">${unlocked ? t(lang, `maps.${m.id}.name`) : (m.hidden ? '???' : t(lang, `maps.${m.id}.name`))}</span>
            ${starsHtml}
          </span>
        </button>
      `;
    }).join('');

    return `
      <div class="campaign-submap scroll-unfold">
        <img class="geo-basemap-img" src="${meta.img}" alt="" draggable="false" />
        <svg class="geo-overlay-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${svgHtml}</svg>
        <div class="geo-nodes-layer">${nodesHtml}</div>
        <div class="submap-cartouche ${badgeCls}">${titleText}</div>
      </div>
    `;
  };

  let bodyHtml = '';
  if (modeTab === 'story') {
    bodyHtml = `<div id="story-map-host" class="story-map-host"></div>`;
  } else if (modeTab === 'campaign') {
    const cnStages = MAPS.slice(0, 3);
    const jpStages = MAPS.slice(3);
    bodyHtml = `
      <div class="campaign-split-wrap">
        ${renderSplitSubmap(GEO_MAPS.campaign_cn, cnStages, t(lang, 'campaign.sgLine'), 'sg')}
        ${renderSplitSubmap(GEO_MAPS.campaign_jp, jpStages, t(lang, 'campaign.skLine'), 'sk')}
      </div>
    `;
  } else if (modeTab === 'endless') {
    const unlockedMaps = MAPS.filter(m => save.mapProgress[m.id]?.cleared);
    bodyHtml = `
      <div class="mode-list-panel">
        <div class="card-ink mode-intro">
          <h3>${icon('taiji')} ${t(lang, 'campaign.endlessTitle')}</h3>
          <p class="muted">${endlessOpen ? t(lang, 'campaign.trainingDesc') : t(lang, 'menu.endlessLocked')}</p>
        </div>
        <div class="stage-card-list">
          ${unlockedMaps.map(m => `
            <div class="stage-banner-card faction-${m.faction}">
              <div class="stage-banner-art" style="background-image:url('${getMapArtUrl(m.id)}')"></div>
              <div class="stage-banner-overlay">
                <div>
                  <div class="stage-row-title">${t(lang, `maps.${m.id}.name`)} · <small>${t(lang, `maps.${m.id}.shape`)}</small></div>
                  <div class="stage-row-sub">${t(lang, 'campaign.endlessBest', { wave: save.endlessBest[m.id] || 0 })}</div>
                </div>
                <button class="btn-primary btn-sm" data-start-endless="${m.id}">${t(lang, 'campaign.startSortie')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    const unlockedMaps = MAPS.filter(m => isMapUnlocked(save, m.id));
    bodyHtml = `
      <div class="mode-list-panel">
        <div class="card-ink mode-intro">
          <h3>${icon('target')} ${t(lang, 'campaign.trainingTitle')}</h3>
          <p class="muted">${t(lang, 'campaign.trainingDesc')}</p>
          <div class="training-wave-row">
            <label>${t(lang, 'battle.trainingWavePick')}:
              <input type="range" id="training-wave-slider" min="1" max="20" value="1">
              <strong id="training-wave-val" class="wave-badge">1</strong>
            </label>
          </div>
        </div>
        <div class="stage-card-list">
          ${unlockedMaps.map(m => `
            <div class="stage-banner-card faction-${m.faction}">
              <div class="stage-banner-art" style="background-image:url('${getMapArtUrl(m.id)}')"></div>
              <div class="stage-banner-overlay">
                <div>
                  <div class="stage-row-title">${t(lang, `maps.${m.id}.name`)}</div>
                  <div class="stage-row-sub">${t(lang, `maps.${m.id}.shape`)}</div>
                </div>
                <button class="btn-primary btn-sm" data-start-training="${m.id}">${t(lang, 'campaign.startSortie')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-wrap campaign-page">
      <div class="page-header">
        <div class="header-title-row">
          <h2>${t(lang, 'campaign.title')}</h2>
          <span class="header-kanji-sub">天下図</span>
        </div>
        <div class="tab-bar">
          <button class="tab-btn ${modeTab === 'story' ? 'active' : ''}" data-mode="story">${t(lang, 'campaign.storyTab')}</button>
          <button class="tab-btn ${modeTab === 'campaign' ? 'active' : ''}" data-mode="campaign">${t(lang, 'mode.campaign')}</button>
          <button class="tab-btn ${modeTab === 'training' ? 'active' : ''}" data-mode="training">${t(lang, 'mode.training')}</button>
          <button class="tab-btn ${modeTab === 'endless' ? 'active' : ''} ${endlessOpen ? '' : 'disabled'}" data-mode="endless">${t(lang, 'mode.endless')}</button>
        </div>
      </div>
      ${bodyHtml}
      <div id="stage-modal-slot"></div>
    </div>
  `;

  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.mode;
      if (m === 'endless' && !endlessOpen) {
        app.toast(t(lang, 'menu.endlessLocked'));
        return;
      }
      audio.playSfx('click');
      renderCampaignView(container, app, { openMode: m, storyLine });
    });
  });

  if (modeTab === 'story') {
    const host = container.querySelector('#story-map-host');
    if (host) renderStoryMapView(host, app, { storyLine });
  } else if (modeTab === 'campaign') {
    container.querySelectorAll('[data-map-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mapId = btn.dataset.mapId;
        if (!isMapUnlocked(save, mapId)) {
          app.toast(t(lang, 'campaign.unlockHint'));
          return;
        }
        audio.playSfx('click');
        _openStageModal(container.querySelector('#stage-modal-slot'), mapId, app);
      });
    });
  } else if (modeTab === 'endless') {
    container.querySelectorAll('[data-start-endless]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.playSfx('sortie');
        app.startBattle({ mapId: btn.dataset.startEndless, mode: 'endless', difficulty: 'normal' });
      });
    });
  } else {
    const slider = container.querySelector('#training-wave-slider');
    const valEl = container.querySelector('#training-wave-val');
    slider?.addEventListener('input', () => { valEl.textContent = slider.value; });
    container.querySelectorAll('[data-start-training]').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = parseInt(slider?.value || '1', 10);
        audio.playSfx('sortie');
        app.startBattle({ mapId: btn.dataset.startTraining, mode: 'training', difficulty: 'normal', trainingWave: w });
      });
    });
  }
}

function _openStageModal(slot, mapId, app) {
  const save = app.save;
  const lang = save.language;
  const map = MAPS.find(m => m.id === mapId);
  const prog = save.mapProgress[mapId];
  let selectedDiff = 'normal';

  const renderModal = () => {
    const famedHtml = (map.famedIds || []).map(fid => {
      const owned = save.ownedFamed.includes(fid);
      return `<span class="famed-chip ${owned ? 'owned' : ''}">${owned ? t(lang, `weapons.${fid}`) : '???'}</span>`;
    }).join('');

    const diffs = ['normal', 'hard', 'shura'];
    const diffBtns = diffs.map(d => {
      const open = isDifficultyUnlocked(save, mapId, d);
      return `<button class="diff-pick-btn ${selectedDiff === d ? 'active' : ''} ${open ? '' : 'locked'}" data-diff="${d}" ${open ? '' : 'disabled'}>
        <span class="diff-seal-mini">${t(lang, `diff.short.${d}`)}</span> ${t(lang, `diff.${d}`)}
      </button>`;
    }).join('');

    slot.innerHTML = `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body stage-modal-body">
            <div class="stage-hero-banner">
              <img class="stage-hero-img" src="${getMapArtUrl(mapId)}" alt="" />
              <button class="modal-close light" id="close-stage-modal">✕</button>
              <div class="stage-hero-scrim">
                <div class="stage-hero-title">${t(lang, `maps.${mapId}.name`)}</div>
                <div class="stage-hero-shape">${t(lang, `maps.${mapId}.shape`)}</div>
              </div>
            </div>
            ${prog ? `<div class="best-rec">★ ${t(lang, 'campaign.bestRecord', { diff: t(lang, `diff.${prog.bestDiff || 'normal'}`), stars: prog.bestStars })}</div>` : ''}
            <div class="stage-section card-inset">
              <strong>${t(lang, 'campaign.mapFeature')}</strong>
              <p>${t(lang, `maps.${mapId}.feature`)}</p>
            </div>
            <div class="stage-section card-inset">
              <strong>${icon('shield')} ${t(lang, 'campaign.mapProtect')}：${t(lang, `maps.${mapId}.protectName`)}</strong>
              <p>${t(lang, `maps.${mapId}.protectDesc`)}</p>
            </div>
            <div class="stage-section card-inset boss-preview-row">
              <div class="boss-medallion">
                <canvas width="64" height="64" data-boss-id="${map.bossId}" data-scale="0.85"></canvas>
              </div>
              <div>
                <strong>${t(lang, 'campaign.mapBoss')}: ${t(lang, `bosses.${map.bossId}.title`)} · ${t(lang, `bosses.${map.bossId}.name`)}</strong>
                <p>${t(lang, `bosses.${map.bossId}.skill`)}</p>
              </div>
            </div>
            ${famedHtml ? `<div class="stage-section"><strong>${t(lang, 'campaign.mapFamed')}</strong><div class="famed-row">${famedHtml}</div></div>` : ''}
            <div class="stage-section">
              <strong>${t(lang, 'campaign.selectDiff')}</strong>
              <div class="diff-row">${diffBtns}</div>
            </div>
            <button class="btn-primary btn-full btn-sortie-go" id="btn-launch-stage">${icon('swords')} ${t(lang, 'campaign.startSortie')}</button>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;

    hydrateCanvasPortraits(slot);
    slot.querySelector('#close-stage-modal').addEventListener('click', () => { slot.innerHTML = ''; });
    slot.querySelector('.modal-backdrop').addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop')) slot.innerHTML = '';
    });
    slot.querySelectorAll('.diff-pick-btn').forEach(b => {
      b.addEventListener('click', () => {
        selectedDiff = b.dataset.diff;
        renderModal();
      });
    });
    slot.querySelector('#btn-launch-stage').addEventListener('click', () => {
      audio.playSfx('sortie');
      slot.innerHTML = '';
      app.startBattle({ mapId, mode: 'campaign', difficulty: selectedDiff });
    });
  };

  renderModal();
}
