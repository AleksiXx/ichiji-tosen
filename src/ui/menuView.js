import { t } from '../data/i18n.js';
import { STORY_CHAPTER_MAP } from '../data/storyChapters.js';
import { isEndlessUnlocked, loadBattleSave, clearBattleSave } from '../engine/save.js';
import { audio } from '../audio/audio.js';
import { icon } from './icons.js';

export function renderMenuView(container, app) {
  const save = app.save;
  const lang = save.language;
  const battleSnap = loadBattleSave();
  const endlessOpen = isEndlessUnlocked(save);
  const totalFrags = Object.values(save.fragments || {}).reduce((a, b) => a + b, 0);

  let resumeHtml = '';
  if (battleSnap) {
    const ch = battleSnap.mode === 'story' && battleSnap.chapterId ? STORY_CHAPTER_MAP[battleSnap.chapterId] : null;
    const mapName = ch ? (ch.title[lang] || ch.title.zh) : t(lang, `maps.${battleSnap.mapId}.name`);
    const modeName = t(lang, `mode.${battleSnap.mode || 'campaign'}`);
    const desc = t(lang, 'menu.resumeDesc', {
      map: mapName,
      wave: battleSnap.wave || 1,
      mode: modeName,
    });
    resumeHtml = `
      <div class="resume-banner">
        <div class="resume-stamp">続</div>
        <div class="resume-info">
          <div class="resume-title">${t(lang, 'menu.resumeBattle')}</div>
          <div class="resume-sub">${desc}</div>
        </div>
        <div class="resume-actions">
          <button class="btn-primary btn-sm" id="btn-resume-battle">${t(lang, 'battle.resume')}</button>
          <button class="btn-secondary btn-xs" id="btn-discard-battle">${t(lang, 'menu.discardBattle')}</button>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="menu-screen">
      <div class="menu-art-layer"></div>
      <div class="menu-vignette"></div>

      <div class="menu-top-bar">
        <button class="res-pill" id="btn-top-iron">
          <span class="res-icon">${icon('iron')}</span>
          <span>${t(lang, 'menu.iron')}</span>
          <strong>${save.iron}</strong>
        </button>
        <button class="res-pill" id="btn-top-frag">
          <span class="res-icon">✦</span>
          <span>${t(lang, 'menu.fragments')}</span>
          <strong>${totalFrags}</strong>
        </button>
      </div>

      <div class="menu-hero">
        <div class="title-plaque">
          <div class="plaque-faction-tags">
            <span class="faction-tag-sg">${t(lang, 'menu.sgBanner')}</span>
            <span class="plaque-cross">×</span>
            <span class="faction-tag-sk">${t(lang, 'menu.skBanner')}</span>
          </div>
          <h1 class="game-title-kanji">${t(lang, 'gameTitle')}</h1>
          <div class="title-seal-mark">印</div>
          <p class="game-subtitle">${t(lang, 'subtitle')}</p>
        </div>
      </div>

      ${resumeHtml}

      <div class="menu-center">
        <button class="sortie-plaque-btn" id="btn-main-sortie">
          <span class="sortie-ornament">❖</span>
          <span class="sortie-text-col">
            <span class="sortie-kanji">${t(lang, 'menu.sortie')}</span>
            <span class="sortie-sub">${t(lang, 'campaign.title')}</span>
          </span>
          <span class="sortie-ornament">❖</span>
        </button>
      </div>

      <div class="menu-side-row">
        <button class="talisman-btn" id="btn-achievements">
          <span class="talisman-icon">${icon('scroll')}</span>
          <span class="talisman-label">${t(lang, 'menu.achievements')}</span>
          <span class="talisman-sub">${save.achievements.length}/23</span>
        </button>
        <button class="talisman-btn" id="btn-training">
          <span class="talisman-icon">${icon('target')}</span>
          <span class="talisman-label">${t(lang, 'menu.training')}</span>
          <span class="talisman-sub">演武</span>
        </button>
        <button class="talisman-btn ${endlessOpen ? '' : 'locked'}" id="btn-endless">
          <span class="talisman-icon">${endlessOpen ? icon('taiji') : icon('lock')}</span>
          <span class="talisman-label">${t(lang, 'menu.endless')}</span>
          <span class="talisman-sub">${endlessOpen ? '∞' : '0/6'}</span>
        </button>
      </div>
    </div>
  `;

  container.querySelector('#btn-main-sortie').addEventListener('click', () => {
    audio.playSfx('sortie');
    app.navigate('campaign');
  });

  container.querySelector('#btn-achievements').addEventListener('click', () => {
    audio.playSfx('click');
    app.navigate('achievements');
  });

  container.querySelector('#btn-training').addEventListener('click', () => {
    audio.playSfx('click');
    app.navigate('campaign', { openMode: 'training' });
  });

  container.querySelector('#btn-endless').addEventListener('click', () => {
    audio.playSfx('click');
    if (!endlessOpen) {
      app.toast(t(lang, 'menu.endlessLocked'));
      return;
    }
    app.navigate('campaign', { openMode: 'endless' });
  });

  container.querySelector('#btn-top-iron')?.addEventListener('click', () => app.navigate('armory'));
  container.querySelector('#btn-top-frag')?.addEventListener('click', () => app.navigate('armory', { tab: 'fragments' }));

  if (battleSnap) {
    container.querySelector('#btn-resume-battle').addEventListener('click', () => {
      audio.playSfx('sortie');
      app.resumeSavedBattle();
    });
    container.querySelector('#btn-discard-battle').addEventListener('click', () => {
      audio.playSfx('click');
      clearBattleSave();
      renderMenuView(container, app);
    });
  }
}
