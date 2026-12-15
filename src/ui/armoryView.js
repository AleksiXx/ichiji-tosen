import { CONSTANTS } from '../data/constants.js';
import { FAMED_WEAPONS, TILE_SKINS, WEAPON_TEMPLATES, canGeneralEquipWeapon } from '../data/weapons.js';
import { GENERALS } from '../data/generals.js';
import { t } from '../data/i18n.js';
import {
  getWeaponStats,
  enhanceWeapon,
  dismantleWeapon,
  equipWeapon,
  unequipWeapon,
  craftFamedWeapon,
  writeSave,
} from '../engine/save.js';
import { audio } from '../audio/audio.js';
import { hydrateCanvasPortraits } from './helpers.js';
import { icon } from './icons.js';

const WEAPON_ARCHETYPES = {
  // Guandao / Crescent Glaive
  famed_guanyu: 'guandao',
  // Spears / Yari
  iron_qiang: 'spear',
  fine_diangang: 'spear',
  famed_zhangfei: 'spear',
  famed_zhaoyun: 'spear',
  famed_machao: 'spear',
  famed_tadakatsu: 'spear',
  famed_yukimura: 'spear',
  // Bows
  iron_gong: 'bow',
  iron_taigong: 'bow',
  fine_shigeto: 'bow',
  famed_huangzhong: 'bow',
  // War Fans
  famed_zhugeliang: 'fan',
  famed_simayi: 'fan',
  // Guqin
  famed_zhouyu: 'qin',
  // Matchlocks / Arquebus
  iron_pao: 'gun',
  fine_kunitomo: 'gun',
  famed_yoshihiro: 'gun',
  // Dual Swords
  famed_liubei: 'dual_swords',
  // Calabash / Tessen / Gunbai / Mace / Whip
  fine_huwei: 'whip',
  famed_ieyasu: 'katana',
  famed_shingen: 'fan',
  // Katana / Tachi / Odachi
  fine_bizen: 'katana',
  fine_dodanuki: 'katana',
  famed_nobunaga: 'katana',
  famed_hideyoshi: 'katana',
  famed_kenshin: 'katana',
  famed_masamune: 'katana',
  // Jian & Sabre
  iron_jian: 'blade',
  iron_dao: 'blade',
  fine_bailian: 'blade',
  fine_huanshou: 'blade',
};

const QUALITY_PALETTES = {
  iron: { primary: '#5c6670', secondary: '#8e99a4', accent: '#b7a994', wood: '#5f4632', glow: 'rgba(122,126,133,0.18)' },
  fine: { primary: '#2d6ea3', secondary: '#67aee0', accent: '#d9c088', wood: '#533925', glow: 'rgba(43,108,176,0.22)' },
  famed: { primary: '#b7791f', secondary: '#f2c76b', accent: '#a82d24', wood: '#432519', glow: 'rgba(183,121,31,0.28)' },
};

function renderWeaponSvg(templateId, quality = 'iron') {
  const type = WEAPON_ARCHETYPES[templateId] || 'blade';
  const pal = QUALITY_PALETTES[quality] || QUALITY_PALETTES.iron;
  const uid = `${templateId}_${quality}_${Math.random().toString(36).slice(2, 6)}`;
  let shape = '';

  if (type === 'guandao') {
    shape = `
      <line x1="14" y1="54" x2="42" y2="26" stroke="${pal.wood}" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 28 Q50 18 54 10 Q59 18 50 30 Q45 34 40 28 Z" fill="url(#${uid})" stroke="#241c14" stroke-width="1.4"/>
      <circle cx="38" cy="30" r="3" fill="${pal.accent}" stroke="#241c14" stroke-width="1"/>
      <path d="M12 52 L16 56 L10 58 Z" fill="${pal.secondary}"/>
    `;
  } else if (type === 'spear') {
    shape = `
      <line x1="12" y1="54" x2="46" y2="20" stroke="${pal.wood}" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="44,18 57,9 48,22" fill="url(#${uid})" stroke="#241c14" stroke-width="1.2"/>
      <path d="M40 23 Q44 27 42 32 Q37 29 37 25 Z" fill="${pal.accent}"/>
      <circle cx="44" cy="20" r="2.2" fill="${pal.secondary}"/>
    `;
  } else if (type === 'bow') {
    shape = `
      <path d="M22 10 Q48 32 22 54" fill="none" stroke="${pal.wood}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M22 10 Q44 32 22 54" fill="none" stroke="${pal.accent}" stroke-width="1.3"/>
      <line x1="22" y1="11" x2="22" y2="53" stroke="#efe6d3" stroke-width="1.1"/>
      <line x1="14" y1="32" x2="52" y2="32" stroke="${pal.secondary}" stroke-width="1.8"/>
      <polygon points="50,29 58,32 50,35" fill="url(#${uid})"/>
    `;
  } else if (type === 'fan') {
    shape = `
      <path d="M32 48 L12 24 Q32 10 52 24 Z" fill="url(#${uid})" stroke="#241c14" stroke-width="1.4"/>
      <line x1="32" y1="48" x2="20" y2="20" stroke="${pal.wood}" stroke-width="1.1"/>
      <line x1="32" y1="48" x2="32" y2="16" stroke="${pal.wood}" stroke-width="1.1"/>
      <line x1="32" y1="48" x2="44" y2="20" stroke="${pal.wood}" stroke-width="1.1"/>
      <circle cx="32" cy="50" r="2.8" fill="${pal.accent}" stroke="#241c14" stroke-width="1"/>
      <path d="M32 53 L35 59 L29 59 Z" fill="${pal.accent}"/>
    `;
  } else if (type === 'qin') {
    shape = `
      <path d="M12 40 L48 16 Q54 18 52 24 L18 48 Q12 46 12 40 Z" fill="${pal.wood}" stroke="#241c14" stroke-width="1.5"/>
      <line x1="16" y1="41" x2="48" y2="19" stroke="${pal.secondary}" stroke-width="1"/>
      <line x1="18" y1="43" x2="49" y2="21" stroke="${pal.secondary}" stroke-width="1"/>
      <line x1="20" y1="45" x2="50" y2="23" stroke="${pal.secondary}" stroke-width="1"/>
      <circle cx="44" cy="23" r="2.3" fill="${pal.accent}"/>
    `;
  } else if (type === 'gun') {
    shape = `
      <path d="M10 42 L26 36 L54 21 L56 24 L27 40 L16 48 Z" fill="${pal.wood}" stroke="#241c14" stroke-width="1.4"/>
      <line x1="24" y1="36" x2="55" y2="20" stroke="url(#${uid})" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="30" cy="36" r="2.2" fill="${pal.accent}"/>
      <path d="M24 39 L26 44" stroke="#241c14" stroke-width="1.6"/>
    `;
  } else if (type === 'dual_swords') {
    shape = `
      <line x1="14" y1="50" x2="46" y2="14" stroke="url(#${uid})" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="50" y1="50" x2="18" y2="14" stroke="url(#${uid})" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="16" y1="42" x2="22" y2="48" stroke="${pal.accent}" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="48" y1="42" x2="42" y2="48" stroke="${pal.accent}" stroke-width="2.4" stroke-linecap="round"/>
    `;
  } else if (type === 'whip') {
    shape = `
      <path d="M12 52 Q24 44 26 32 Q28 20 44 16 Q52 14 54 10" fill="none" stroke="url(#${uid})" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="26" cy="32" r="2.4" fill="${pal.accent}"/>
      <circle cx="38" cy="19" r="2.4" fill="${pal.accent}"/>
      <line x1="10" y1="54" x2="17" y2="47" stroke="${pal.wood}" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (type === 'katana') {
    shape = `
      <path d="M13 51 L22 42 Q38 25 53 11 Q51 19 36 34 L25 45 Z" fill="url(#${uid})" stroke="#241c14" stroke-width="1.3"/>
      <line x1="20" y1="39" x2="27" y2="46" stroke="${pal.accent}" stroke-width="3" stroke-linecap="round"/>
      <line x1="12" y1="52" x2="22" y2="42" stroke="${pal.wood}" stroke-width="3.8" stroke-linecap="round"/>
    `;
  } else {
    shape = `
      <polygon points="22,42 52,11 45,25 25,45" fill="url(#${uid})" stroke="#241c14" stroke-width="1.3"/>
      <line x1="19" y1="39" x2="27" y2="47" stroke="${pal.accent}" stroke-width="3" stroke-linecap="round"/>
      <line x1="12" y1="52" x2="22" y2="42" stroke="${pal.wood}" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="12" cy="52" r="2.6" fill="${pal.accent}"/>
    `;
  }

  return `
    <svg class="weapon-svg" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${pal.primary}"/>
          <stop offset="65%" stop-color="${pal.secondary}"/>
          <stop offset="100%" stop-color="#fff4d6"/>
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="26" fill="${pal.glow}"/>
      ${shape}
    </svg>
  `;
}

function renderEnhPips(enhance = 0) {
  let html = '<div class="enh-pips" aria-label="Enhancement level">';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="enh-pip ${i <= enhance ? 'filled' : ''}">${i <= enhance ? '◆' : '◇'}</span>`;
  }
  html += '</div>';
  return html;
}

export function renderArmoryView(container, app, params = {}) {
  const save = app.save;
  const lang = save.language;
  let activeTab = params.tab || 'weapons'; // 'weapons' | 'fragments' | 'skins'
  let qualityFilter = 'all';
  let selectedUid = save.weapons[0]?.uid ?? null;
  let selectedFamedId = save.fragmentTarget || FAMED_WEAPONS[0]?.id || null;

  const render = () => {
    let bodyHtml = '';

    if (activeTab === 'weapons') {
      const filtered = save.weapons.filter(w => qualityFilter === 'all' || w.quality === qualityFilter);
      const selected = filtered.find(w => Number(w.uid) === Number(selectedUid)) || filtered[0] || null;
      if (selected) selectedUid = selected.uid;

      let showcaseHtml = `
        <div class="armory-showcase empty">
          <div class="showcase-empty-text">${t(lang, 'battle.unequipped')}</div>
        </div>
      `;

      if (selected) {
        const tpl = WEAPON_TEMPLATES[selected.templateId];
        const isExclusiveActive = !!(selected.quality === 'famed' && tpl && tpl.owner === selected.equippedTo);
        const ws = getWeaponStats(selected, null);
        const baseAtk = tpl ? tpl.atkPct : 0.1;
        const enhLv = selected.enhance || 0;
        const enhAtk = baseAtk + enhLv * CONSTANTS.ENHANCE_ATK_PER_LV;
        const enhCost = enhLv < 5 ? CONSTANTS.ENHANCE_COSTS[enhLv] : null;
        const dismantleVal = selected.quality === 'famed' ? 0 : (CONSTANTS.DISMANTLE_IRON[selected.quality] || 1);
        const unlockedGenOptions = GENERALS.filter(g => {
          if (!canGeneralEquipWeapon(g, tpl)) return false;
          const grpId = g.isMain ? g.id : g.pairId;
          return save.unlockedGroups.includes(grpId);
        });
        const wCls = tpl?.weaponClass || 'blade';

        showcaseHtml = `
          <div class="armory-showcase quality-${selected.quality}">
            <div class="showcase-top">
              <div class="showcase-emblem quality-${selected.quality}">
                ${renderWeaponSvg(selected.templateId, selected.quality)}
              </div>
              <div class="showcase-meta">
                <div class="showcase-title-row">
                  <h3 class="showcase-title">${t(lang, `weapons.${selected.templateId}`)}${enhLv ? ` <span class="showcase-enh">+${enhLv}</span>` : ''}</h3>
                  <span class="quality-seal quality-${selected.quality}">${t(lang, `armory.quality.${selected.quality}`)}</span>
                </div>
                ${renderEnhPips(enhLv)}
                <div class="showcase-stats">
                  <span class="wclass-pill wclass-${wCls}">${t(lang, `weaponClass.${wCls}Weapon`)}</span>
                  <span class="stat-chip">${t(lang, 'battle.statsAtk')} +${Math.round(enhAtk * 100)}%${isExclusiveActive && ws.exclusiveActive && tpl.exclusive?.atkPct ? ` <strong class="exclusive-plus">+${Math.round(tpl.exclusive.atkPct * 100)}%</strong>` : ''}</span>
                  ${selected.affix ? `<span class="stat-chip affix">${t(lang, `armory.affix.${selected.affix}`)}</span>` : ''}
                  ${selected.equippedTo ? `<span class="stat-chip equipped">${icon('swords')} ${t(lang, `generals.${selected.equippedTo}.name`)}</span>` : ''}
                </div>
              </div>
            </div>

            ${selected.quality === 'famed' && tpl ? `
              <div class="weapon-exclusive-box ${isExclusiveActive ? 'active' : ''}">
                <canvas class="we-owner-portrait" width="44" height="44" data-gen-id="${tpl.owner}" data-scale="0.72"></canvas>
                <div class="we-body">
                  <div class="we-head">
                    <span>✦ ${t(lang, 'armory.exclusiveOwner', { name: t(lang, `generals.${tpl.owner}.name`) })}</span>
                    ${isExclusiveActive ? `<span class="we-active-pill">${t(lang, 'armory.exclusiveActive')}</span>` : ''}
                  </div>
                  <div class="we-history"><span class="we-history-tag">${t(lang, 'armory.historyLabel')}</span> ${t(lang, `weaponHistory.${selected.templateId}`)}</div>
                  ${tpl.exclusive ? `<div class="we-desc">✦ ${t(lang, 'armory.exclusiveLabel')}：${t(lang, `famedBonus.${selected.templateId}`)}</div>` : ''}
                </div>
              </div>
            ` : ''}

            <div class="showcase-controls">
              <label class="equip-select-wrap">
                <span class="equip-label">${t(lang, 'armory.equipTo')} <small class="muted">(${t(lang, 'armory.classOnly', { cls: t(lang, `weaponClass.${wCls}`) })})</small></span>
                <select id="sel-equip-gen" class="armory-select">
                  <option value="">— ${t(lang, 'armory.unequip')} —</option>
                  ${unlockedGenOptions.map(g => `<option value="${g.id}" ${selected.equippedTo === g.id ? 'selected' : ''}>${t(lang, `generals.${g.id}.name`)} (${t(lang, `weaponClass.${g.weaponClass}`)})</option>`).join('')}
                </select>
              </label>
              <div class="showcase-actions">
                ${enhCost !== null
                  ? `<button class="btn-primary btn-sm" id="btn-enh" ${save.iron < enhCost ? 'disabled' : ''}>${t(lang, 'armory.enhance', { cost: enhCost })}</button>`
                  : `<button class="btn-secondary btn-sm" disabled>${t(lang, 'armory.maxed')}</button>`
                }
                ${selected.quality !== 'famed'
                  ? `<button class="btn-secondary btn-sm" id="btn-dis">${t(lang, 'armory.dismantle', { val: dismantleVal })}</button>`
                  : ''
                }
              </div>
            </div>
          </div>
        `;
      }

      const rackHtml = filtered.map(w => {
        const enhLv = w.enhance || 0;
        const wTpl = WEAPON_TEMPLATES[w.templateId];
        return `
          <button type="button" class="armory-tile quality-${w.quality} ${selected?.uid === w.uid ? 'selected' : ''}" data-w-uid="${w.uid}">
            ${enhLv ? `<span class="tile-enh">+${enhLv}</span>` : ''}
            ${w.equippedTo ? `<span class="tile-eq-badge">${t(lang, `generals.${w.equippedTo}.name`)}</span>` : ''}
            <div class="tile-svg-wrap">${renderWeaponSvg(w.templateId, w.quality)}</div>
            <div class="tile-name">${t(lang, `weapons.${w.templateId}`)}</div>
            <div class="tile-quality">${t(lang, `armory.quality.${w.quality}`)}${wTpl ? ` · <span class="wclass-pill wclass-${wTpl.weaponClass}">${t(lang, `weaponClass.${wTpl.weaponClass}Weapon`)}</span>` : ''}</div>
          </button>
        `;
      }).join('');

      bodyHtml = `
        <div class="armory-toolbar">
          <div class="filter-chips">
            ${['all', 'iron', 'fine', 'famed'].map(f => `
              <button class="chip-btn ${qualityFilter === f ? 'active' : ''}" data-qfilter="${f}">
                ${f === 'all' ? t(lang, 'armory.filterAll') : t(lang, `armory.quality.${f}`)}
              </button>
            `).join('')}
          </div>
          <div class="armory-res-pills">
            <span class="res-pill iron">${icon('iron')} ${save.iron}</span>
            <span class="res-pill cap">${save.weapons.length}/${CONSTANTS.BACKPACK_CAP}</span>
          </div>
        </div>
        ${showcaseHtml}
        <div class="armory-grid">
          ${rackHtml || `<p class="muted armory-grid-empty">${t(lang, 'battle.unequipped')}</p>`}
        </div>
      `;
    } else if (activeTab === 'fragments') {
      const selectedFamed = FAMED_WEAPONS.find(f => f.id === selectedFamedId) || FAMED_WEAPONS[0];
      if (selectedFamed) selectedFamedId = selectedFamed.id;
      const selCount = selectedFamed ? (save.fragments[selectedFamed.id] || 0) : 0;
      const selIsTarget = selectedFamed ? save.fragmentTarget === selectedFamed.id : false;
      const selOwned = selectedFamed ? save.ownedFamed.includes(selectedFamed.id) : false;
      const selPct = Math.min(100, Math.round((selCount / CONSTANTS.FAME_FRAGMENTS_REQ) * 100));

      const famedShowcaseHtml = selectedFamed ? `
        <div class="armory-showcase quality-famed">
          <div class="showcase-top">
            <div class="showcase-emblem quality-famed">
              ${renderWeaponSvg(selectedFamed.id, 'famed')}
            </div>
            <div class="showcase-meta">
              <div class="showcase-title-row">
                <h3 class="showcase-title">${t(lang, `weapons.${selectedFamed.id}`)}</h3>
                <span class="quality-seal quality-famed">${t(lang, 'armory.quality.famed')}</span>
              </div>
              <div class="showcase-stats">
                <span class="wclass-pill wclass-${selectedFamed.weaponClass}">${t(lang, `weaponClass.${selectedFamed.weaponClass}Weapon`)}</span>
                <span class="stat-chip">${t(lang, 'battle.statsAtk')} +${Math.round((selectedFamed.atkPct || 0.3) * 100)}%</span>
                <span class="stat-chip">${selCount}/${CONSTANTS.FAME_FRAGMENTS_REQ}</span>
              </div>
            </div>
          </div>
          <div class="weapon-exclusive-box ${selOwned ? 'active' : ''}">
            <canvas class="we-owner-portrait" width="44" height="44" data-gen-id="${selectedFamed.owner}" data-scale="0.72"></canvas>
            <div class="we-body">
              <div class="we-head">
                <span>✦ ${t(lang, 'armory.exclusiveOwner', { name: t(lang, `generals.${selectedFamed.owner}.name`) })}</span>
                ${selOwned ? `<span class="we-active-pill">${t(lang, 'armory.owned')}</span>` : ''}
              </div>
              <div class="we-history"><span class="we-history-tag">${t(lang, 'armory.historyLabel')}</span> ${t(lang, `weaponHistory.${selectedFamed.id}`)}</div>
              ${selectedFamed.exclusive ? `<div class="we-desc">✦ ${t(lang, 'armory.exclusiveLabel')}：${t(lang, `famedBonus.${selectedFamed.id}`)}</div>` : ''}
            </div>
          </div>
          <div class="frag-progress-row">
            <div class="frag-progress-track"><div class="frag-progress-fill" style="width:${selPct}%"></div></div>
            <span class="frag-progress-num">${selCount}/${CONSTANTS.FAME_FRAGMENTS_REQ}</span>
          </div>
          <div class="frag-actions">
            ${!selOwned ? `<button class="btn-secondary btn-sm" data-target-famed="${selectedFamed.id}">${selIsTarget ? '★ ' : ''}${t(lang, 'armory.targetLabel')}</button>` : ''}
            ${!selOwned && selCount >= CONSTANTS.FAME_FRAGMENTS_REQ
              ? `<button class="btn-primary btn-sm" data-craft-famed="${selectedFamed.id}">${t(lang, 'armory.craftFamed')}</button>`
              : selOwned ? `<span class="owned-badge">✓ ${t(lang, 'armory.owned')}</span>` : ''
            }
          </div>
        </div>
      ` : '';

      bodyHtml = `
        <div class="frag-banner">
          <span>✦ ${t(lang, 'armory.targetHint')}</span>
          <span class="res-pill iron">${icon('iron')} ${save.iron}</span>
        </div>
        ${famedShowcaseHtml}
        <div class="frag-grid">
          ${FAMED_WEAPONS.map(fw => {
            const count = save.fragments[fw.id] || 0;
            const isTarget = save.fragmentTarget === fw.id;
            const owned = save.ownedFamed.includes(fw.id);
            const tpl = WEAPON_TEMPLATES[fw.id];
            const pct = Math.min(100, Math.round((count / CONSTANTS.FAME_FRAGMENTS_REQ) * 100));
            return `
              <div class="frag-card-v2 ${selectedFamedId === fw.id ? 'selected' : ''} ${isTarget ? 'target' : ''} ${owned ? 'owned' : ''}" data-famed-id="${fw.id}">
                <div class="frag-v2-head">
                  <div class="frag-v2-art">${renderWeaponSvg(fw.id, 'famed')}</div>
                  <div class="frag-v2-info">
                    <div class="frag-v2-title-row">
                      <span class="frag-v2-name">${t(lang, `weapons.${fw.id}`)}</span>
                      <canvas class="frag-v2-portrait" width="32" height="32" data-gen-id="${fw.owner}" data-scale="0.54"></canvas>
                    </div>
                    <div class="frag-v2-owner">${t(lang, 'armory.exclusiveOwner', { name: t(lang, `generals.${fw.owner}.name`) })}</div>
                    ${tpl?.exclusive ? `<div class="frag-v2-bonus">✦ ${t(lang, `famedBonus.${fw.id}`)}</div>` : ''}
                  </div>
                </div>
                <div class="frag-progress-row">
                  <div class="frag-progress-track"><div class="frag-progress-fill" style="width:${pct}%"></div></div>
                  <span class="frag-progress-num">${count}/${CONSTANTS.FAME_FRAGMENTS_REQ}</span>
                </div>
                <div class="frag-actions">
                  ${!owned ? `<button class="btn-secondary btn-xs" data-target-famed="${fw.id}">${isTarget ? '★ ' : ''}${t(lang, 'armory.targetLabel')}</button>` : ''}
                  ${!owned && count >= CONSTANTS.FAME_FRAGMENTS_REQ
                    ? `<button class="btn-primary btn-xs" data-craft-famed="${fw.id}">${t(lang, 'armory.craftFamed')}</button>`
                    : owned ? `<span class="owned-badge">✓ ${t(lang, 'armory.owned')}</span>` : ''
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="skins-grid">
          ${TILE_SKINS.map(sk => {
            const unlocked = save.unlockedSkins.includes(sk.id);
            const active = save.activeSkin === sk.id;
            return `
              <div class="skin-card-v2 ${active ? 'active' : ''} ${unlocked ? '' : 'locked'}">
                <div class="skin-tile-mock" style="background:${sk.bg}; color:${sk.text}; border-color:${sk.border}">
                  <span class="mock-kanji">武</span>
                  <span class="mock-seal">5</span>
                </div>
                <div class="skin-info">
                  <div class="skin-name">${t(lang, `skins.${sk.id}`)}</div>
                  <div class="skin-sub">${unlocked ? '' : t(lang, 'armory.lockedMap')}</div>
                </div>
                <div class="skin-action">
                  ${unlocked
                    ? `<button class="btn-${active ? 'primary' : 'secondary'} btn-sm" data-use-skin="${sk.id}" ${active ? 'disabled' : ''}>${active ? t(lang, 'armory.skinActive') : t(lang, 'armory.skinUse')}</button>`
                    : `<span class="locked-tag">${t(lang, 'armory.skinLocked')}</span>`
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="armory-view">
        <div class="armory-header">
          <button class="btn-back" id="btn-back">←</button>
          <h2>${t(lang, 'armory.title')}</h2>
        </div>
        <div class="tabs-row armory-tabs">
          <button class="tab-btn ${activeTab === 'weapons' ? 'active' : ''}" data-tab="weapons">${t(lang, 'armory.tabWeapons')}</button>
          <button class="tab-btn ${activeTab === 'fragments' ? 'active' : ''}" data-tab="fragments">${t(lang, 'armory.tabFragments')}</button>
          <button class="tab-btn ${activeTab === 'skins' ? 'active' : ''}" data-tab="skins">${t(lang, 'armory.tabSkins')}</button>
        </div>
        ${bodyHtml}
      </div>
    `;

    hydrateCanvasPortraits(container);

    container.querySelector('#btn-back').addEventListener('click', () => {
      audio.playSfx('click');
      app.navigate('menu');
    });

    container.querySelectorAll('[data-tab]').forEach(el => {
      el.addEventListener('click', () => {
        audio.playSfx('click');
        activeTab = el.dataset.tab;
        render();
      });
    });

    container.querySelectorAll('[data-qfilter]').forEach(el => {
      el.addEventListener('click', () => {
        audio.playSfx('click');
        qualityFilter = el.dataset.qfilter;
        render();
      });
    });

    container.querySelectorAll('[data-w-uid]').forEach(el => {
      el.addEventListener('click', () => {
        audio.playSfx('click');
        selectedUid = Number(el.dataset.wUid);
        render();
      });
    });

    container.querySelectorAll('[data-famed-id]').forEach(el => {
      el.addEventListener('click', () => {
        audio.playSfx('click');
        selectedFamedId = el.dataset.famedId;
        render();
      });
    });

    container.querySelector('#btn-enh')?.addEventListener('click', () => {
      if (enhanceWeapon(save, selectedUid)) {
        audio.playSfx('merge');
        render();
      }
    });

    container.querySelector('#btn-dis')?.addEventListener('click', () => {
      if (dismantleWeapon(save, selectedUid)) {
        audio.playSfx('click');
        selectedUid = save.weapons[0]?.uid ?? null;
        render();
      }
    });

    container.querySelector('#sel-equip-gen')?.addEventListener('change', (e) => {
      const val = e.target.value;
      if (!val) unequipWeapon(save, selectedUid);
      else equipWeapon(save, selectedUid, val);
      audio.playSfx('click');
      render();
    });

    container.querySelectorAll('[data-target-famed]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        save.fragmentTarget = el.dataset.targetFamed;
        selectedFamedId = el.dataset.targetFamed;
        writeSave(save);
        audio.playSfx('click');
        render();
      });
    });

    container.querySelectorAll('[data-craft-famed]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = el.dataset.craftFamed;
        if (craftFamedWeapon(save, id)) {
          audio.playSfx('merge');
          const crafted = save.weapons.find(w => w.templateId === id);
          selectedUid = crafted?.uid ?? save.weapons[0]?.uid ?? null;
          activeTab = 'weapons';
          render();
        }
      });
    });

    container.querySelectorAll('[data-use-skin]').forEach(el => {
      el.addEventListener('click', () => {
        save.activeSkin = el.dataset.useSkin;
        writeSave(save);
        audio.playSfx('click');
        render();
      });
    });
  };

  render();
}
