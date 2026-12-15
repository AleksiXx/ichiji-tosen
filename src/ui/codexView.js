import { GENERALS, ALL_GENERALS, GENERAL_MAP } from '../data/generals.js';
import { BONDS } from '../data/bonds.js';
import { MAPS, BOSSES } from '../data/maps.js';
import { FAMED_WEAPONS } from '../data/weapons.js';
import { STORY_CHAPTERS } from '../data/storyChapters.js';
import { STORY_DIALOGUES } from '../data/storyDialogues.js';
import { isStoryChapterUnlocked } from '../engine/save.js';
import { t } from '../data/i18n.js';
import { hydrateCanvasPortraits } from './helpers.js';
import { audio } from '../audio/audio.js';

export function renderCodexView(container, app) {
  const save = app.save;
  const lang = save.language;
  let activeTab = 'generals'; // 'generals' | 'bonds' | 'enemies' | 'famed'

  const render = () => {
    let bodyHtml = '';

    if (activeTab === 'generals') {
      bodyHtml = `
        <div class="codex-grid-6">
          ${ALL_GENERALS.map(g => {
            const seen = save.codexSeen.generals.includes(g.id);
            return `
              <button class="codex-cell ${seen ? 'seen' : 'unseen'}" data-codex-gen="${g.id}">
                <canvas width="56" height="56" data-gen-id="${g.id}" data-silhouette="${seen ? '0' : '1'}" data-scale="0.86"></canvas>
                <span>${seen ? t(lang, `generals.${g.id}.name`) : '???'}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeTab === 'story') {
      const available = STORY_CHAPTERS.filter(ch => isStoryChapterUnlocked(save, ch.id) || save.storyProgress?.[ch.id]?.cleared);
      bodyHtml = available.length === 0
        ? `<div class="card-ink codex-bond-card"><p class="cb-story">${t(lang, 'story.replayNoUnlocked')}</p></div>`
        : `<div class="codex-bond-list">
            ${available.map(ch => `
              <button class="card-ink codex-bond-card codex-story-btn" data-replay-ch="${ch.id}">
                <div class="cb-head">
                  <strong>${ch.title[lang] || ch.title.zh}</strong>
                  <span class="muted">${ch.eraLoc[lang] || ch.eraLoc.zh}</span>
                </div>
                <p class="cb-story">${ch.objective.desc[lang] || ch.objective.desc.zh}</p>
              </button>
            `).join('')}
          </div>`;
    } else if (activeTab === 'bonds') {
      bodyHtml = `
        <div class="codex-bond-list">
          ${BONDS.map(b => {
            const seen = save.codexSeen.bonds.includes(b.id);
            return `
              <div class="card-ink codex-bond-card ${seen ? '' : 'dim'}">
                <div class="cb-head">
                  <strong>${t(lang, `bonds.${b.id}.name`)}</strong>
                  ${b.crossEra ? `<span class="cross-tag">${t(lang, 'codex.crossEraTag')}</span>` : ''}
                </div>
                <div class="cb-effect">${t(lang, `bonds.${b.id}.effect`)}</div>
                <p class="cb-story">${seen ? t(lang, `bonds.${b.id}.story`) : t(lang, 'codex.unseen')}</p>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeTab === 'enemies') {
      const enemyTypes = ['zoku', 'shield', 'cav', 'ninja', 'crossbow', 'elite'];
      const bossIds = Object.keys(BOSSES);
      bodyHtml = `
        <div class="codex-bond-list">
          ${enemyTypes.map(et => `
            <div class="card-ink codex-bond-card">
              <strong>${t(lang, `enemies.${et}.name`)}</strong>
              <p class="cb-story">${t(lang, `enemies.${et}.desc`)}</p>
            </div>
          `).join('')}
          ${bossIds.map(bid => {
            const seen = save.codexSeen.bosses.includes(bid);
            return `
              <div class="card-ink codex-bond-card boss-codex-row">
                <canvas width="52" height="52" data-boss-id="${bid}" data-scale="0.7"></canvas>
                <div>
                  <strong>${t(lang, `bosses.${bid}.title`)} ${t(lang, `bosses.${bid}.name`)}</strong>
                  <p class="cb-story">${seen ? t(lang, `bosses.${bid}.skill`) : t(lang, 'codex.unseen')}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="codex-bond-list">
          ${FAMED_WEAPONS.map(fw => {
            const owned = save.ownedFamed.includes(fw.id);
            return `
              <div class="card-ink codex-bond-card quality-famed">
                <strong>${owned ? t(lang, `weapons.${fw.id}`) : '???'}</strong>
                <small> · ${t(lang, `generals.${fw.owner}.name`)}</small>
                <div class="detail-exclusive-line">✦ ${t(lang, 'armory.exclusiveLabel')}: ${t(lang, `famedBonus.${fw.id}`)}</div>
                <p class="cb-story">${t(lang, `generals.${fw.owner}.ultDesc`)}</p>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="page-wrap">
        <div class="page-header">
          <div class="header-title-row">
            <h2>${t(lang, 'codex.title')}</h2>
            <span class="header-kanji-sub">英雄譜</span>
          </div>
          <div class="tab-bar">
            <button class="tab-btn ${activeTab === 'generals' ? 'active' : ''}" data-tab="generals">${t(lang, 'codex.tabGenerals')}</button>
            <button class="tab-btn ${activeTab === 'bonds' ? 'active' : ''}" data-tab="bonds">${t(lang, 'codex.tabBonds')}</button>
            <button class="tab-btn ${activeTab === 'enemies' ? 'active' : ''}" data-tab="enemies">${t(lang, 'codex.tabEnemies')}</button>
            <button class="tab-btn ${activeTab === 'famed' ? 'active' : ''}" data-tab="famed">${t(lang, 'codex.tabFamed')}</button>
            <button class="tab-btn ${activeTab === 'story' ? 'active' : ''}" data-tab="story">${t(lang, 'codex.tabStory')}</button>
          </div>
        </div>
        ${bodyHtml}
        <div id="codex-modal-slot"></div>
      </div>
    `;

    hydrateCanvasPortraits(container);
    container.querySelectorAll('[data-tab]').forEach(b => {
      b.addEventListener('click', () => { activeTab = b.dataset.tab; audio.playSfx('click'); render(); });
    });

    container.querySelectorAll('[data-replay-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chId = btn.dataset.replayCh;
        const ch = STORY_CHAPTERS.find(c => c.id === chId);
        const dlgs = STORY_DIALOGUES[chId] || {};
        const lines = [];
        for (const [key, arr] of Object.entries(dlgs)) {
          for (const item of arr) lines.push({ key, ...item });
        }
        const slot = container.querySelector('#codex-modal-slot');
        slot.innerHTML = `
          <div class="modal-backdrop">
            <div class="scroll-modal">
              <div class="scroll-rod"></div>
              <div class="scroll-body codex-story-replay-body">
                <button class="modal-close" id="close-story-replay">✕</button>
                <h3>${ch?.title[lang] || chId}</h3>
                <div class="muted">${ch?.eraLoc[lang] || ''}</div>
                <div class="story-replay-lines">
                  ${lines.map(ln => `
                    <div class="replay-line">
                      <strong>${ln.name?.[lang] || ln.name?.zh || ''}：</strong>
                      <span>${ln.text?.[lang] || ln.text?.zh || ''}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="scroll-rod"></div>
            </div>
          </div>
        `;
        slot.querySelector('#close-story-replay').addEventListener('click', () => { slot.innerHTML = ''; });
        slot.querySelector('.modal-backdrop').addEventListener('click', (e) => {
          if (e.target.classList.contains('modal-backdrop')) slot.innerHTML = '';
        });
      });
    });

    container.querySelectorAll('[data-codex-gen]').forEach(btn => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.codexGen;
        const g = GENERAL_MAP[gid];
        const seen = save.codexSeen.generals.includes(gid);
        const genName = t(lang, `generals.${gid}.name`);
        const genKana = lang === 'ja' ? t(lang, `generals.${gid}.kana`) : '';
        const codexTitle = seen
          ? (genKana && genKana !== `generals.${gid}.kana` ? `<ruby>${genName}<rt>${genKana}</rt></ruby>` : genName)
          : '???';
        const slot = container.querySelector('#codex-modal-slot');
        slot.innerHTML = `
          <div class="modal-backdrop">
            <div class="scroll-modal">
              <div class="scroll-rod"></div>
              <div class="scroll-body">
                <button class="modal-close" id="close-codex-m">✕</button>
                <div class="codex-detail-head">
                  <canvas width="104" height="104" data-gen-id="${gid}" data-silhouette="${seen ? '0' : '1'}" data-scale="1.7"></canvas>
                  <div>
                    <h3>${codexTitle} <span class="rank-pill ${g.isMain ? 'rank-general' : 'rank-junior'}">${t(lang, g.isMain ? 'formation.mainTag' : 'formation.juniorTag')}</span> <span class="wclass-pill wclass-${g.weaponClass}">${t(lang, `weaponClass.${g.weaponClass}`)}</span></h3>
                    <div>${t(lang, 'codex.glyphLabel')}<strong class="kanji-preview">${g.glyphs.join('')}</strong></div>
                    <div>${t(lang, `troop.${g.troop}Name`)} · ${t(lang, 'battle.statsRange')} ${g.range}</div>
                  </div>
                </div>
                <p>${seen ? t(lang, `generals.${gid}.bio`) : t(lang, 'codex.unseen')}</p>
                ${seen ? `
                  <div class="stage-section"><strong>${t(lang, 'battle.statsPassive')}</strong><p>${t(lang, `generals.${gid}.passive`)}</p></div>
                  <div class="stage-section"><strong>${t(lang, 'battle.statsUlt')}: ${t(lang, `generals.${gid}.ultName`)}</strong><p>${t(lang, `generals.${gid}.ultDesc`)}</p></div>
                ` : ''}
              </div>
              <div class="scroll-rod"></div>
            </div>
          </div>
        `;
        hydrateCanvasPortraits(slot);
        slot.querySelector('#close-codex-m').addEventListener('click', () => { slot.innerHTML = ''; });
        slot.querySelector('.modal-backdrop').addEventListener('click', (e) => {
          if (e.target.classList.contains('modal-backdrop')) slot.innerHTML = '';
        });
      });
    });
  };

  render();
}
