import { ACHIEVEMENTS } from '../data/kits.js';
import { t } from '../data/i18n.js';
import { icon } from './icons.js';

export function renderAchievementsView(container, app) {
  const save = app.save;
  const lang = save.language;

  container.innerHTML = `
    <div class="page-wrap">
      <div class="page-header">
        <div class="header-title-row">
          <h2>${t(lang, 'achievements.title')}</h2>
          <span class="header-kanji-sub">功勳錄</span>
        </div>
        <span class="muted">${t(lang, 'achievements.progress', { cur: save.achievements.length, total: ACHIEVEMENTS.length })}</span>
      </div>
      <div class="ach-list">
        ${ACHIEVEMENTS.map(a => {
          const done = save.achievements.includes(a.id);
          return `
            <div class="card-ink ach-row ${done ? 'done' : 'pending'}">
              <div>
                <strong>${t(lang, `achievementsList.${a.id}.name`)}</strong>
                <div class="muted">${t(lang, `achievementsList.${a.id}.desc`)}</div>
              </div>
              <div class="ach-reward">
                <span>${icon('iron')} +${a.iron}</span>
                ${done ? `<span class="claimed-pill">${t(lang, 'achievements.claimed')}</span>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
