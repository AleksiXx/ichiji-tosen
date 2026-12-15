import { t } from '../data/i18n.js';
import { writeSave, clearAllSaves, exportFullSave, importFullSave } from '../engine/save.js';
import { audio } from '../audio/audio.js';

export function renderSettingsView(container, app) {
  const save = app.save;
  const lang = save.language;
  const s = save.settings;

  const seg = (key, curVal, options) => `
    <div class="seg-group" data-setting="${key}">
      ${options.map(opt => `
        <button class="seg-btn ${curVal === opt.val ? 'active' : ''}" data-val="${opt.val}">${opt.label}</button>
      `).join('')}
    </div>
  `;

  container.innerHTML = `
    <div class="page-wrap">
      <div class="page-header">
        <div class="header-title-row">
          <h2>${t(lang, 'settings.title')}</h2>
          <span class="header-kanji-sub">軍帳令</span>
        </div>
      </div>
      <div class="card-ink settings-list">
        <div class="setting-row">
          <span>${t(lang, 'settings.language')}</span>
          ${seg('language', lang, [{ val: 'zh', label: '简体中文' }, { val: 'ja', label: '日本語' }])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.vfx')}</span>
          ${seg('vfx', s.vfx, [
            { val: 'low', label: t(lang, 'settings.vfxLow') },
            { val: 'med', label: t(lang, 'settings.vfxMed') },
            { val: 'high', label: t(lang, 'settings.vfxHigh') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.grid')}</span>
          ${seg('grid', s.grid, [
            { val: 'standard', label: t(lang, 'settings.gridStd') },
            { val: 'clear', label: t(lang, 'settings.gridClear') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.ultMode')}</span>
          ${seg('ultMode', s.ultMode, [
            { val: 'auto', label: t(lang, 'settings.ultAuto') },
            { val: 'manual', label: t(lang, 'settings.ultManual') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.bgm')}</span>
          ${seg('bgm', String(s.bgm), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.sfx')}</span>
          ${seg('sfx', String(s.sfx), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.shake')}</span>
          ${seg('shake', String(s.shake), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'story.bossIntroToggle')}</span>
          ${seg('bossIntro', String(s.bossIntro !== false), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
      </div>

      <div class="card-ink settings-save-box">
        <h3>${t(lang, 'settings.saveSection')}</h3>
        <div class="save-btn-row">
          <button class="btn-secondary btn-sm" id="btn-export-save">${t(lang, 'settings.exportSave')}</button>
          <button class="btn-secondary btn-sm" id="btn-import-save">${t(lang, 'settings.importSave')}</button>
          <button class="btn-danger btn-sm" id="btn-clear-save">${t(lang, 'settings.clearSave')}</button>
        </div>
        <textarea id="save-io-box" class="save-textarea" placeholder="JSON..."></textarea>
      </div>
    </div>
  `;

  container.querySelectorAll('.seg-group').forEach(grp => {
    const key = grp.dataset.setting;
    grp.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.val;
        if (key === 'language') {
          save.language = val;
        } else if (key === 'bgm' || key === 'sfx' || key === 'shake' || key === 'bossIntro') {
          save.settings[key] = val === 'true';
        } else {
          save.settings[key] = val;
        }
        writeSave(save);
        audio.applySettings(save.settings);
        audio.playSfx('click');
        app.renderNav();
        renderSettingsView(container, app);
      });
    });
  });

  const ioBox = container.querySelector('#save-io-box');
  container.querySelector('#btn-export-save').addEventListener('click', () => {
    const str = exportFullSave();
    ioBox.value = str;
    navigator.clipboard?.writeText(str).then(() => app.toast(t(lang, 'settings.copied'))).catch(() => {});
  });
  container.querySelector('#btn-import-save').addEventListener('click', () => {
    if (importFullSave(ioBox.value)) {
      app.reloadSave();
      app.toast(t(lang, 'settings.importSuccess'));
      app.renderNav();
      renderSettingsView(container, app);
    } else {
      app.toast(t(lang, 'settings.importFail'));
    }
  });
  container.querySelector('#btn-clear-save').addEventListener('click', () => {
    if (window.confirm(t(lang, 'settings.clearConfirm'))) {
      app.save = clearAllSaves();
      app.renderNav();
      renderSettingsView(container, app);
    }
  });
}
