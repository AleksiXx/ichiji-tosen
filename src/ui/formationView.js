import { CONSTANTS } from '../data/constants.js';
import { GROUP_MAP, GENERAL_MAP } from '../data/generals.js';
import { WEAPON_TEMPLATES, canGeneralEquipWeapon } from '../data/weapons.js';
import { BONDS } from '../data/bonds.js';
import { t } from '../data/i18n.js';
import { getGeneralEquippedWeapon, equipWeapon, unequipWeapon, writeSave } from '../engine/save.js';
import { hydrateCanvasPortraits } from './helpers.js';
import { audio } from '../audio/audio.js';

export function renderFormationView(container, app) {
  const save = app.save;
  const lang = save.language;

  // Compute possible generals from current formation
  const formGenIds = new Set();
  for (const gid of save.formation) {
    const grp = GROUP_MAP[gid];
    if (grp) {
      formGenIds.add(grp.mainId);
      formGenIds.add(grp.juniorId);
    }
  }

  const checkBondPossible = (b) => {
    if (b.type === 'exact') return b.members.every(id => formGenIds.has(id));
    if (b.type === 'subset') return b.pool.filter(id => formGenIds.has(id)).length >= b.count;
    if (b.type === 'junior_count') return Array.from(formGenIds).filter(id => !GENERAL_MAP[id].isMain).length >= b.count;
    if (b.type === 'char_count') return Array.from(formGenIds).filter(id => GENERAL_MAP[id].glyphs.includes(b.char)).length >= b.count;
    return false;
  };

  const slotsHtml = Array.from({ length: CONSTANTS.FORMATION_SIZE }, (_, idx) => {
    const gid = save.formation[idx];
    if (!gid) {
      return `<div class="formation-slot empty"><span>+</span></div>`;
    }
    const grp = GROUP_MAP[gid];
    const main = GENERAL_MAP[grp.mainId];
    const jun = GENERAL_MAP[grp.juniorId];
    const mW = getGeneralEquippedWeapon(save, main.id);
    const jW = getGeneralEquippedWeapon(save, jun.id);
    return `
      <div class="formation-slot filled faction-${grp.faction}" data-slot-gid="${gid}">
        <div class="slot-avatars">
          <canvas width="36" height="36" data-gen-id="${main.id}" data-scale="0.6"></canvas>
          <canvas width="30" height="30" data-gen-id="${jun.id}" data-scale="0.5"></canvas>
        </div>
        <div class="slot-names">
          <strong>${t(lang, `generals.${main.id}.name`)}</strong>
          <small>${t(lang, `generals.${jun.id}.name`)}</small>
        </div>
        <div class="slot-glyphs">${main.glyphs.join('')} / ${jun.glyphs.join('')}</div>
        <div class="slot-weapons">
          <button class="btn-xs btn-secondary" data-equip-gen="${main.id}">${mW ? t(lang, `weapons.${mW.templateId}`) : t(lang, 'formation.equipWeapon')}</button>
          <button class="btn-xs btn-secondary" data-equip-gen="${jun.id}">${jW ? t(lang, `weapons.${jW.templateId}`) : '＋'}</button>
        </div>
        <button class="slot-remove" data-remove-gid="${gid}">✕</button>
      </div>
    `;
  }).join('');

  const availHtml = save.unlockedGroups.map(gid => {
    const grp = GROUP_MAP[gid];
    if (!grp) return '';
    const main = GENERAL_MAP[grp.mainId];
    const jun = GENERAL_MAP[grp.juniorId];
    const inForm = save.formation.includes(gid);
    return `
      <div class="card-ink group-card faction-${grp.faction} ${inForm ? 'in-formation' : ''}" data-toggle-gid="${gid}">
        <div class="group-top">
          <canvas width="40" height="40" data-gen-id="${main.id}" data-scale="0.65"></canvas>
          <canvas width="34" height="34" data-gen-id="${jun.id}" data-scale="0.55"></canvas>
          <div class="group-info">
            <div><strong>${t(lang, `generals.${main.id}.name`)}</strong> <span class="rank-pill rank-general">${t(lang, 'formation.mainTag')}</span> <span class="wclass-pill wclass-${main.weaponClass}">${t(lang, `weaponClass.${main.weaponClass}`)}</span></div>
            <div><small>${t(lang, `generals.${jun.id}.name`)} <span class="rank-pill rank-junior">${t(lang, 'formation.juniorTag')}</span> <span class="wclass-pill wclass-${jun.weaponClass}">${t(lang, `weaponClass.${jun.weaponClass}`)}</span></small></div>
            <div class="kanji-preview">${main.glyphs.join('')} · ${jun.glyphs.join('')}</div>
          </div>
          <span class="check-mark">${inForm ? '✓' : '+'}</span>
        </div>
      </div>
    `;
  }).join('');

  const bondChips = BONDS.filter(b => !b.crossEra).map(b => {
    const lit = checkBondPossible(b);
    return `<span class="bond-chip ${lit ? 'lit' : 'dim'}" title="${t(lang, `bonds.${b.id}.effect`)}">${t(lang, `bonds.${b.id}.name`)}</span>`;
  }).join('');

  container.innerHTML = `
    <div class="page-wrap">
      <div class="page-header">
        <div class="header-title-row">
          <h2>${t(lang, 'formation.title')}</h2>
          <span class="header-kanji-sub">點將臺</span>
        </div>
        <small class="muted">${t(lang, 'formation.need8Hint')}</small>
      </div>

      <div class="section-label">${t(lang, 'formation.slots', { cur: save.formation.length })}</div>
      <div class="formation-grid">${slotsHtml}</div>

      <div class="section-label">${t(lang, 'formation.previewBonds')}</div>
      <div class="bond-chip-wrap">${bondChips}</div>

      <div class="section-label">${t(lang, 'formation.available')}</div>
      <div class="group-list">${availHtml}</div>

      <div id="equip-modal-slot"></div>
    </div>
  `;

  hydrateCanvasPortraits(container);

  container.querySelectorAll('[data-remove-gid]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (save.formation.length <= 1) return;
      const gid = btn.dataset.removeGid;
      save.formation = save.formation.filter(x => x !== gid);
      writeSave(save);
      audio.playSfx('click');
      renderFormationView(container, app);
    });
  });

  container.querySelectorAll('[data-toggle-gid]').forEach(card => {
    card.addEventListener('click', () => {
      const gid = card.dataset.toggleGid;
      if (save.formation.includes(gid)) {
        if (save.formation.length <= 1) return;
        save.formation = save.formation.filter(x => x !== gid);
      } else {
        if (save.formation.length >= CONSTANTS.FORMATION_SIZE) {
          app.toast(t(lang, 'formation.need8Hint'));
          return;
        }
        save.formation.push(gid);
      }
      writeSave(save);
      audio.playSfx('click');
      renderFormationView(container, app);
    });
  });

  container.querySelectorAll('[data-equip-gen]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const genId = btn.dataset.equipGen;
      _openEquipModal(container.querySelector('#equip-modal-slot'), genId, app, () => renderFormationView(container, app));
    });
  });
}

function _openEquipModal(slot, generalId, app, onDone) {
  const save = app.save;
  const lang = save.language;
  const gen = GENERAL_MAP[generalId];
  const curW = getGeneralEquippedWeapon(save, generalId);

  const candidates = save.weapons.filter(w => canGeneralEquipWeapon(gen, WEAPON_TEMPLATES[w.templateId]));

  slot.innerHTML = `
    <div class="modal-backdrop">
      <div class="scroll-modal">
        <div class="scroll-rod"></div>
        <div class="scroll-body">
          <button class="modal-close" id="close-eq">✕</button>
          <h3>${t(lang, `generals.${generalId}.name`)} <span class="wclass-pill wclass-${gen.weaponClass}">${t(lang, `weaponClass.${gen.weaponClass}`)}</span> · ${t(lang, 'formation.equipWeapon')}</h3>
          ${curW ? `<button class="btn-secondary btn-sm" id="btn-unequip">${t(lang, 'armory.unequip')} (${t(lang, `weapons.${curW.templateId}`)})</button>` : ''}
          <div class="equip-list">
            ${candidates.map(w => `
              <div class="equip-row quality-${w.quality} ${w.equippedTo === generalId ? 'active' : ''}" data-w-uid="${w.uid}">
                <div>
                  <strong>${t(lang, `weapons.${w.templateId}`)} ${w.enhance ? `+${w.enhance}` : ''}</strong>
                  <small>${t(lang, `armory.quality.${w.quality}`)} ${w.affix ? `· ${t(lang, `armory.affix.${w.affix}`)}` : ''}</small>
                </div>
                <span class="eq-owner">${w.equippedTo ? t(lang, `generals.${w.equippedTo}.name`) : ''}</span>
              </div>
            `).join('') || `<p class="muted">${t(lang, 'battle.unequipped')}</p>`}
          </div>
        </div>
        <div class="scroll-rod"></div>
      </div>
    </div>
  `;

  slot.querySelector('#close-eq').addEventListener('click', () => { slot.innerHTML = ''; });
  slot.querySelector('#btn-unequip')?.addEventListener('click', () => {
    unequipWeapon(save, curW.uid);
    slot.innerHTML = '';
    onDone();
  });
  slot.querySelectorAll('[data-w-uid]').forEach(row => {
    row.addEventListener('click', () => {
      equipWeapon(save, parseInt(row.dataset.wUid, 10), generalId);
      audio.playSfx('click');
      slot.innerHTML = '';
      onDone();
    });
  });
}
