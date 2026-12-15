import { t } from '../data/i18n.js';
import { ALL_GENERALS } from '../data/generals.js';
import { loadSave, loadBattleSave, writeSave } from '../engine/save.js';
import { initAssets } from '../render/assets.js';
import { audio } from '../audio/audio.js';
import { showToast } from './helpers.js';
import { renderMenuView } from './menuView.js';
import { renderCampaignView } from './campaignView.js';
import { renderFormationView } from './formationView.js';
import { renderArmoryView } from './armoryView.js';
import { renderCodexView } from './codexView.js';
import { renderAchievementsView } from './achievementsView.js';
import { renderSettingsView } from './settingsView.js';
import { mountBattleView } from './battleView.js';
import { icon } from './icons.js';

class AppController {
  constructor() {
    this.save = loadSave();
    this.currentView = 'menu';
    this.battleCleanup = null;
    this.mainEl = document.getElementById('app-main');
    this.navEl = document.getElementById('app-nav');
    audio.applySettings(this.save.settings);
  }

  reloadSave() {
    this.save = loadSave();
    audio.applySettings(this.save.settings);
  }

  toast(msg) {
    showToast(msg);
  }

  renderNav() {
    const lang = this.save.language;
    const isBattle = this.currentView === 'battle';
    document.getElementById('phone-shell')?.classList.toggle('in-battle', isBattle);
    this.navEl.style.display = isBattle ? 'none' : 'flex';
    if (isBattle) return;

    const items = [
      { id: 'formation', icon: icon('flag'), label: t(lang, 'nav.formation') },
      { id: 'armory', icon: icon('swords'), label: t(lang, 'nav.armory') },
      { id: 'campaign', icon: icon('map'), label: t(lang, 'nav.campaign') },
      { id: 'codex', icon: icon('book'), label: t(lang, 'nav.codex') },
      { id: 'settings', icon: icon('gear'), label: t(lang, 'nav.settings') },
    ];

    this.navEl.innerHTML = items.map(it => `
      <button class="nav-btn ${this.currentView === it.id ? 'active' : ''}" data-nav="${it.id}">
        <span class="nav-icon">${it.icon}</span>
        <span class="nav-label">${it.label}</span>
      </button>
    `).join('');

    this.navEl.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.playSfx('taiko');
        const target = btn.dataset.nav;
        if (target === this.currentView && target === 'menu') return;
        this.navigate(target);
      });
    });
  }

  navigate(viewId, params = {}) {
    if (this.battleCleanup) {
      this.battleCleanup();
      this.battleCleanup = null;
    }
    this.currentView = viewId;
    this.renderNav();
    this.mainEl.scrollTop = 0;
    this.mainEl.innerHTML = '';

    if (viewId === 'menu') {
      audio.playBgm('menu');
      renderMenuView(this.mainEl, this);
    } else if (viewId === 'campaign') {
      audio.playBgm('map');
      renderCampaignView(this.mainEl, this, params);
    } else if (viewId === 'formation') {
      audio.playBgm('map');
      renderFormationView(this.mainEl, this);
    } else if (viewId === 'armory') {
      audio.playBgm('map');
      renderArmoryView(this.mainEl, this, params);
    } else if (viewId === 'codex') {
      audio.playBgm('codex');
      renderCodexView(this.mainEl, this);
    } else if (viewId === 'achievements') {
      audio.playBgm('map');
      renderAchievementsView(this.mainEl, this);
    } else if (viewId === 'settings') {
      audio.playBgm('menu');
      renderSettingsView(this.mainEl, this);
    }
  }

  startBattle(battleConfig) {
    if (this.battleCleanup) {
      this.battleCleanup();
      this.battleCleanup = null;
    }
    this.currentView = 'battle';
    this.renderNav();
    this.mainEl.innerHTML = '';
    this.battleCleanup = mountBattleView(this.mainEl, this, { battleConfig });
  }

  resumeSavedBattle() {
    const snap = loadBattleSave();
    if (!snap) {
      this.navigate('menu');
      return;
    }
    if (this.battleCleanup) {
      this.battleCleanup();
      this.battleCleanup = null;
    }
    this.currentView = 'battle';
    this.renderNav();
    this.mainEl.innerHTML = '';
    this.battleCleanup = mountBattleView(this.mainEl, this, { engineSnapshot: snap });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initAssets();
  // Prevent mobile Safari/WebView pinch-zoom and double-tap zoom without swallowing rapid button clicks
  const preventZoom = (e) => e.preventDefault();
  document.addEventListener('gesturestart', preventZoom, { passive: false });
  document.addEventListener('gesturechange', preventZoom, { passive: false });
  document.addEventListener('gestureend', preventZoom, { passive: false });
  document.addEventListener('dblclick', preventZoom, { passive: false });

  const app = new AppController();
  window.__ICHIJI_APP__ = app;

  const syncAudioHint = (blocked) => {
    const existing = document.getElementById('audio-unlock-hint');
    if (!blocked || !audio.bgmEnabled) {
      existing?.remove();
      return;
    }
    if (existing) return;
    const shell = document.getElementById('phone-shell') || document.body;
    const pill = document.createElement('button');
    pill.id = 'audio-unlock-hint';
    pill.className = 'audio-unlock-hint';
    pill.type = 'button';
    const lang = app.save?.language || 'zh';
    pill.innerHTML = `${icon('bell')} <span>${lang === 'ja' ? 'タップで音楽ON' : '轻触屏幕开启音乐'}</span>`;
    pill.addEventListener('click', () => audio.unlock());
    shell.appendChild(pill);
  };
  audio.onAutoplayChange = syncAudioHint;

  const unlockAudio = () => audio.unlock();
  window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
  window.addEventListener('click', unlockAudio, { capture: true, passive: true });
  window.addEventListener('keydown', unlockAudio, { capture: true, passive: true });

  // Home button click on title header if desired
  document.getElementById('app-home-btn')?.addEventListener('click', () => {
    if (app.currentView !== 'battle') app.navigate('menu');
  });

  // Register Service Worker if served over http(s)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const allGlyphs = Array.from(new Set(['刀', '槍', '弓', '砲', ...ALL_GENERALS.flatMap(g => g.glyphs)])).join('');
  const fontReady = document.fonts
    ? Promise.race([
        Promise.all([
          document.fonts.ready,
          document.fonts.load('bold 24px "Yuji Syuku"', allGlyphs).catch(() => {}),
        ]),
        new Promise(r => setTimeout(r, 1500)),
      ])
    : Promise.resolve();
  fontReady.finally(() => {
    app.navigate('menu');
  });
});
