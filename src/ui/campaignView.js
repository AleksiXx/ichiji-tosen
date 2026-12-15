import { MAPS } from '../data/maps.js';
import { STORY_VOLUMES, STORY_CHAPTERS } from '../data/storyChapters.js';
import { t } from '../data/i18n.js';
import { getMapArtUrl } from '../render/assets.js';
import { isMapUnlocked, isDifficultyUnlocked, isEndlessUnlocked, isStoryChapterUnlocked, getStoryLineStars } from '../engine/save.js';
import { hydrateCanvasPortraits } from './helpers.js';
import { audio } from '../audio/audio.js';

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

  const getPos = (id) => MAPS.find(m => m.id === id)?.worldPos || { x: 50, y: 50 };
  const p1 = getPos('01_kokin');
  const p2 = getPos('02_kanto');
  const p3 = getPos('03_sekiheki');
  const p4 = getPos('04_okehazama');
  const p5 = getPos('05_nagashino');
  const p6 = getPos('06_sekigahara');
  const p7 = getPos('07_ranse');

  const renderMapNode = (m, idx) => {
    const unlocked = isMapUnlocked(save, m.id);
    const prog = save.mapProgress[m.id] || { cleared: false, bestStars: 0, bestDiff: null };
    const isCurrent = m.id === currentMapId;
    const starsHtml = [1, 2, 3].map(s => `<span class="${s <= prog.bestStars ? 'star-on' : 'star-off'}">★</span>`).join('');
    const diffBadge = prog.bestDiff ? `<span class="diff-seal">${t(lang, `diff.short.${prog.bestDiff}`)}</span>` : '';
    const factionCls = m.faction === 'sg' ? 'node-sg' : (m.faction === 'sk' ? 'node-sk' : 'node-mix');
    const numKanji = ['壱', '弐', '参', '肆', '伍', '陸', '秘'][idx] || '戦';

    return `
      <button class="map-node ${factionCls} ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current-pulse' : ''}"
        style="left:${m.worldPos.x}%; top:${m.worldPos.y}%"
        data-map-id="${m.id}">
        <div class="node-medallion">
          <span class="node-num">${unlocked ? numKanji : (m.hidden ? '？' : '🔒')}</span>
        </div>
        <div class="node-plaque">
          <span class="node-title">${unlocked ? t(lang, `maps.${m.id}.name`) : (m.hidden ? '???' : t(lang, `maps.${m.id}.name`))}</span>
          <div class="node-stars">${starsHtml}${diffBadge}</div>
        </div>
      </button>
    `;
  };

  let bodyHtml = '';
  if (modeTab === 'story') {
    const shuStars = getStoryLineStars(save, 'shu');
    const odaStars = getStoryLineStars(save, 'oda');
    const vols = STORY_VOLUMES.filter(v => v.line === storyLine);
    bodyHtml = `
      <div class="story-mode-panel">
        <div class="story-line-switch">
          <button class="story-line-btn ${storyLine === 'shu' ? 'active shu' : ''}" data-story-line="shu">
            <span class="story-line-name">${t(lang, 'story.shuLine')}</span>
            <span class="story-line-stars">★ ${shuStars.total}/${shuStars.max}</span>
          </button>
          <button class="story-line-btn ${storyLine === 'oda' ? 'active oda' : ''}" data-story-line="oda">
            <span class="story-line-name">${t(lang, 'story.odaLine')}</span>
            <span class="story-line-stars">★ ${odaStars.total}/${odaStars.max}</span>
          </button>
        </div>
        <div class="story-volumes-wrap">
          ${vols.map(v => {
            const chs = STORY_CHAPTERS.filter(c => c.line === storyLine && c.volume === v.volume);
            return `
              <div class="story-volume-group">
                <div class="story-volume-title">${v.title[lang] || v.title.zh}</div>
                <div class="story-chapter-list">
                  ${chs.map(ch => {
                    const unlocked = isStoryChapterUnlocked(save, ch.id);
                    const prog = save.storyProgress?.[ch.id] || { cleared: false, stars: 0, ifCleared: false, firstClearClaimed: false };
                    const starsHtml = [1, 2, 3].map(s => `<span class="${s <= (prog.stars || 0) ? 'star-on' : 'star-off'}">★</span>`).join('');
                    const reward = ch.firstClearReward;
                    const rewardHtml = !prog.firstClearClaimed && reward
                      ? `<div class="story-reward-tag">${t(lang, 'story.firstClearReward', { iron: reward.iron, frag: reward.fragments })}${reward.famedPick ? t(lang, 'story.famedPickBonus') : ''}</div>`
                      : '';
                    return `
                      <div class="story-ch-card ${unlocked ? 'unlocked' : 'locked'} ${prog.cleared ? 'cleared' : ''}" data-story-ch="${ch.id}">
                        <div class="story-ch-art" style="background-image:url('${getMapArtUrl(ch.mapId)}')"></div>
                        <div class="story-ch-body">
                          <div class="story-ch-top">
                            <span class="story-ch-title">${unlocked ? (ch.title[lang] || ch.title.zh) : `🔒 ${ch.title[lang] || ch.title.zh}`}</span>
                            <span class="story-ch-waves">${t(lang, 'story.wavesCount', { n: ch.maxWaves })}</span>
                          </div>
                          <div class="story-ch-eraloc">${ch.eraLoc[lang] || ch.eraLoc.zh}</div>
                          <div class="story-ch-obj">${ch.objective.desc[lang] || ch.objective.desc.zh}</div>
                          <div class="story-ch-meta">
                            <div class="story-ch-stars">${starsHtml}</div>
                            <div class="story-ch-tags">
                              ${ch.mandatoryLoss ? `<span class="story-tag loss">${t(lang, 'story.mandatoryLossTag')}</span>` : ''}
                              ${prog.ifCleared ? `<span class="story-tag if-tag">${t(lang, 'story.ifClearedBadge')}</span>` : ''}
                            </div>
                          </div>
                          ${rewardHtml}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  } else if (modeTab === 'campaign') {
    bodyHtml = `
      <div class="campaign-scroll-frame scroll-unfold">
        <div class="scroll-rod-top"></div>
        <div class="world-scroll">
          <div class="world-art-bg"></div>
          <div class="region-cartouche region-sg">
            <span>${t(lang, 'campaign.sgLine')}</span>
          </div>
          <div class="region-cartouche region-sk">
            <span>${t(lang, 'campaign.skLine')}</span>
          </div>
          <svg class="world-routes" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M ${p1.x} ${p1.y} Q ${(p1.x + p2.x) / 2} ${p1.y - 5} ${p2.x} ${p2.y}" class="${save.mapProgress['01_kokin']?.cleared ? 'ink-path' : 'ink-dash'}" />
            <path d="M ${p2.x} ${p2.y} Q ${p2.x + 5} ${(p2.y + p3.y) / 2} ${p3.x} ${p3.y}" class="${save.mapProgress['02_kanto']?.cleared ? 'ink-path' : 'ink-dash'}" />
            <path d="M ${p3.x} ${p3.y} Q ${p3.x - 12} ${(p3.y + p4.y) / 2} ${p4.x} ${p4.y}" class="${save.mapProgress['03_sekiheki']?.cleared ? 'ink-path' : 'ink-dash'}" />
            <path d="M ${p4.x} ${p4.y} Q ${(p4.x + p5.x) / 2} ${p4.y - 4} ${p5.x} ${p5.y}" class="${save.mapProgress['04_okehazama']?.cleared ? 'ink-path' : 'ink-dash'}" />
            <path d="M ${p5.x} ${p5.y} Q ${(p5.x + p6.x) / 2} ${p5.y + 8} ${p6.x} ${p6.y}" class="${save.mapProgress['05_nagashino']?.cleared ? 'ink-path' : 'ink-dash'}" />
            <path d="M ${p6.x} ${p6.y} Q ${p6.x - 10} ${(p6.y + p7.y) / 2} ${p7.x} ${p7.y}" class="${save.mapProgress['06_sekigahara']?.cleared ? 'ink-path' : 'ink-dash'}" />
          </svg>
          ${MAPS.map((m, i) => renderMapNode(m, i)).join('')}
        </div>
        <div class="scroll-rod-bottom"></div>
      </div>
    `;
  } else if (modeTab === 'endless') {
    const unlockedMaps = MAPS.filter(m => save.mapProgress[m.id]?.cleared);
    bodyHtml = `
      <div class="mode-list-panel">
        <div class="card-ink mode-intro">
          <h3>☯ ${t(lang, 'campaign.endlessTitle')}</h3>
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
          <h3>🎯 ${t(lang, 'campaign.trainingTitle')}</h3>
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
    container.querySelectorAll('[data-story-line]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.playSfx('click');
        renderCampaignView(container, app, { openMode: 'story', storyLine: btn.dataset.storyLine });
      });
    });
    container.querySelectorAll('[data-story-ch]').forEach(card => {
      card.addEventListener('click', () => {
        const chId = card.dataset.storyCh;
        if (!isStoryChapterUnlocked(save, chId)) {
          app.toast(t(lang, 'story.lockedHint'));
          return;
        }
        const ch = STORY_CHAPTERS.find(c => c.id === chId);
        if (!ch) return;
        audio.playSfx('sortie');
        app.startBattle({ mapId: ch.mapId, mode: 'story', chapterId: ch.id, difficulty: 'normal' });
      });
    });
  } else if (modeTab === 'campaign') {
    container.querySelectorAll('.map-node').forEach(btn => {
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
              <strong>🛡 ${t(lang, 'campaign.mapProtect')}：${t(lang, `maps.${mapId}.protectName`)}</strong>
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
            <button class="btn-primary btn-full btn-sortie-go" id="btn-launch-stage">⚔ ${t(lang, 'campaign.startSortie')}</button>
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
