import { CONSTANTS } from '../data/constants.js';
import { STARTER_UNLOCKED_GROUPS, GROUP_MAP, GENERAL_MAP } from '../data/generals.js';
import { FAMED_MAP, WEAPON_TEMPLATES, canGeneralEquipWeapon } from '../data/weapons.js';
import { MAPS } from '../data/maps.js';
import { ACHIEVEMENT_MAP } from '../data/kits.js';
import { STORY_CHAPTERS, STORY_CHAPTER_MAP } from '../data/storyChapters.js';

export const SAVE_KEY = 'ichiji_tosen_save_v1';
export const BATTLE_SAVE_KEY = 'ichiji_tosen_battle_v1';
export const SAVE_VERSION = 1;

// Safe storage adapter for both browser localStorage and Node testing
const memoryFallback = new Map();
function getStorage() {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch (_) {}
  return {
    getItem: (k) => (memoryFallback.has(k) ? memoryFallback.get(k) : null),
    setItem: (k, v) => { memoryFallback.set(k, String(v)); },
    removeItem: (k) => { memoryFallback.delete(k); },
  };
}

export function createDefaultSave() {
  return {
    version: SAVE_VERSION,
    language: 'zh',
    settings: {
      vfx: 'high', // low | med | high
      grid: 'standard', // standard | clear
      ultMode: 'auto', // auto | manual
      bgm: true,
      sfx: true,
      shake: true,
      bossIntro: true,
    },
    unlockedGroups: [...STARTER_UNLOCKED_GROUPS],
    formation: [...STARTER_UNLOCKED_GROUPS], // up to 8 groups
    mapProgress: {
      // mapId: { cleared: bool, bestDiff: 'normal'|'hard'|'shura'|null, bestStars: 0..3, firstClearFamedClaimed: bool }
    },
    storyProgress: {
      // chapterId: { cleared: bool, stars: 0..3, ifCleared: bool, firstClearClaimed: bool, dialogueSeen: bool }
    },
    unlockedTitles: [],
    unlockedPortraits: [],
    weapons: [], // [{ uid, templateId, quality, enhance, affix, equippedTo }]
    nextWeaponUid: 1,
    iron: 0,
    fragments: {}, // famedWeaponId: count
    fragmentTarget: null, // famedWeaponId or null
    ownedFamed: [], // [famedWeaponId]
    unlockedSkins: ['default'],
    activeSkin: 'default',
    codexSeen: {
      generals: [],
      bonds: [],
      enemies: [],
      bosses: [],
    },
    achievements: [], // unlocked achievement ids
    endlessBest: {}, // mapId: maxWave
    tutorialSeen: false,
    updatedAt: Date.now(),
  };
}

export function migrateSave(raw) {
  const base = createDefaultSave();
  if (!raw || typeof raw !== 'object') return base;
  const merged = {
    ...base,
    ...raw,
    version: SAVE_VERSION,
    settings: { ...base.settings, ...(raw.settings || {}) },
    codexSeen: {
      generals: Array.isArray(raw.codexSeen?.generals) ? raw.codexSeen.generals : [],
      bonds: Array.isArray(raw.codexSeen?.bonds) ? raw.codexSeen.bonds : [],
      enemies: Array.isArray(raw.codexSeen?.enemies) ? raw.codexSeen.enemies : [],
      bosses: Array.isArray(raw.codexSeen?.bosses) ? raw.codexSeen.bosses : [],
    },
    unlockedGroups: Array.isArray(raw.unlockedGroups) && raw.unlockedGroups.length
      ? raw.unlockedGroups
      : [...STARTER_UNLOCKED_GROUPS],
    formation: Array.isArray(raw.formation) && raw.formation.length
      ? raw.formation.slice(0, CONSTANTS.FORMATION_SIZE)
      : [...STARTER_UNLOCKED_GROUPS],
    weapons: Array.isArray(raw.weapons) ? raw.weapons : [],
    ownedFamed: Array.isArray(raw.ownedFamed) ? raw.ownedFamed : [],
    unlockedSkins: Array.isArray(raw.unlockedSkins) && raw.unlockedSkins.includes('default')
      ? raw.unlockedSkins
      : ['default', ...(Array.isArray(raw.unlockedSkins) ? raw.unlockedSkins : [])],
    achievements: Array.isArray(raw.achievements) ? raw.achievements : [],
    mapProgress: raw.mapProgress && typeof raw.mapProgress === 'object' ? raw.mapProgress : {},
    storyProgress: raw.storyProgress && typeof raw.storyProgress === 'object' ? raw.storyProgress : {},
    unlockedTitles: Array.isArray(raw.unlockedTitles) ? raw.unlockedTitles : [],
    unlockedPortraits: Array.isArray(raw.unlockedPortraits) ? raw.unlockedPortraits : [],
    fragments: raw.fragments && typeof raw.fragments === 'object' ? raw.fragments : {},
    endlessBest: raw.endlessBest && typeof raw.endlessBest === 'object' ? raw.endlessBest : {},
  };
  for (const w of merged.weapons) {
    if (w && w.equippedTo) {
      const gen = GENERAL_MAP[w.equippedTo];
      const tpl = WEAPON_TEMPLATES[w.templateId];
      if (!canGeneralEquipWeapon(gen, tpl)) {
        w.equippedTo = null;
      }
    }
  }
  return merged;
}

export function loadSave() {
  const st = getStorage();
  try {
    const raw = st.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    return migrateSave(JSON.parse(raw));
  } catch (err) {
    return createDefaultSave();
  }
}

export function writeSave(save) {
  const st = getStorage();
  save.updatedAt = Date.now();
  try {
    st.setItem(SAVE_KEY, JSON.stringify(save));
    return true;
  } catch (err) {
    return false;
  }
}

export function loadBattleSave() {
  const st = getStorage();
  try {
    const raw = st.getItem(BATTLE_SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.mapId || !Array.isArray(parsed.board)) return null;
    return parsed;
  } catch (_) {
    return null;
  }
}

export function writeBattleSave(snapshot) {
  const st = getStorage();
  if (!snapshot) {
    st.removeItem(BATTLE_SAVE_KEY);
    return;
  }
  try {
    snapshot.savedAt = Date.now();
    st.setItem(BATTLE_SAVE_KEY, JSON.stringify(snapshot));
  } catch (_) {}
}

export function clearBattleSave() {
  getStorage().removeItem(BATTLE_SAVE_KEY);
}

export function clearAllSaves() {
  const st = getStorage();
  st.removeItem(SAVE_KEY);
  st.removeItem(BATTLE_SAVE_KEY);
  return createDefaultSave();
}

export function exportFullSave() {
  return JSON.stringify({
    meta: loadSave(),
    battle: loadBattleSave(),
  }, null, 2);
}

export function importFullSave(jsonStr) {
  try {
    const data = JSON.parse(jsonStr);
    if (!data || typeof data !== 'object') return false;
    const meta = migrateSave(data.meta || data);
    writeSave(meta);
    if (data.battle && data.battle.mapId) {
      writeBattleSave(data.battle);
    } else {
      clearBattleSave();
    }
    return true;
  } catch (_) {
    return false;
  }
}

// ---------- Progression Helpers ----------

export function isMapUnlocked(save, mapId) {
  const idx = MAPS.findIndex(m => m.id === mapId);
  if (idx <= 0) return true;
  if (mapId === '07_ranse') {
    return Boolean(save.mapProgress['06_sekigahara']?.cleared);
  }
  // Standard campaign: 01->02->03->04->05->06
  const prevMap = MAPS[idx - 1];
  return Boolean(save.mapProgress[prevMap.id]?.cleared);
}

export function isDifficultyUnlocked(save, mapId, diff) {
  if (diff === 'normal') return isMapUnlocked(save, mapId);
  const prog = save.mapProgress[mapId];
  if (!prog || !prog.cleared) return false;
  if (diff === 'hard') return true;
  if (diff === 'shura') return prog.bestDiff === 'hard' || prog.bestDiff === 'shura';
  return false;
}

export function isEndlessUnlocked(save) {
  return ['01_kokin', '02_kanto', '03_sekiheki', '04_okehazama', '05_nagashino', '06_sekigahara']
    .every(id => Boolean(save.mapProgress[id]?.cleared));
}

export function isStoryChapterUnlocked(save, chapterId) {
  const ch = STORY_CHAPTER_MAP[chapterId];
  if (!ch) return false;
  if (ch.chapterNum <= 1) return true;
  const prevId = `${ch.line}_${String(ch.chapterNum - 1).padStart(2, '0')}`;
  return Boolean(save.storyProgress?.[prevId]?.cleared);
}

export function recordStoryClear(save, chapterId, stars = 3, isIfEnding = false) {
  if (!save.storyProgress) save.storyProgress = {};
  const ch = STORY_CHAPTER_MAP[chapterId];
  if (!ch) return { firstClear: false, reward: null };
  const prev = save.storyProgress[chapterId] || { cleared: false, stars: 0, ifCleared: false, firstClearClaimed: false, dialogueSeen: false };
  const firstClear = !prev.firstClearClaimed;
  const next = {
    cleared: true,
    stars: Math.max(prev.stars || 0, stars),
    ifCleared: Boolean(prev.ifCleared || isIfEnding),
    firstClearClaimed: true,
    dialogueSeen: true,
  };
  save.storyProgress[chapterId] = next;

  let reward = null;
  if (firstClear && ch.firstClearReward) {
    const r = ch.firstClearReward;
    save.iron = (save.iron || 0) + (r.iron || 0);
    // Grant fragments to fragmentTarget or default famed weapon
    const fragTarget = save.fragmentTarget || 'famed_liubei';
    if (!save.fragments) save.fragments = {};
    save.fragments[fragTarget] = (save.fragments[fragTarget] || 0) + (r.fragments || 0);
    reward = { iron: r.iron || 0, fragments: r.fragments || 0, famedPick: r.famedPick || 0 };
  }

  if (isIfEnding && ch.ifEnding) {
    if (!Array.isArray(save.unlockedTitles)) save.unlockedTitles = [];
    if (!Array.isArray(save.unlockedPortraits)) save.unlockedPortraits = [];
    const titleId = ch.ifEnding.id;
    if (!save.unlockedTitles.includes(titleId)) save.unlockedTitles.push(titleId);
    if (ch.ifEnding.rewardPortrait && !save.unlockedPortraits.includes(ch.ifEnding.rewardPortrait)) {
      save.unlockedPortraits.push(ch.ifEnding.rewardPortrait);
    }
  }
  return { firstClear, reward };
}

export function getStoryLineStars(save, line) {
  let total = 0;
  let max = 0;
  for (const ch of STORY_CHAPTERS) {
    if (ch.line !== line) continue;
    max += 3;
    total += save.storyProgress?.[ch.id]?.stars || 0;
  }
  return { total, max };
}

export function getWeaponStats(weapon, generalId = null) {
  const empty = {
    atkPct: 0, crit: 0, spd: 0, range: 0,
    ultCdRed: 0, extraAura: 0, burnMult: 0, waveFoodBonus: 0, exclusiveActive: false,
  };
  if (!weapon) return empty;
  const tpl = WEAPON_TEMPLATES[weapon.templateId];
  const baseAtk = tpl ? tpl.atkPct : 0.1;
  const enh = (weapon.enhance || 0) * CONSTANTS.ENHANCE_ATK_PER_LV;
  const res = {
    atkPct: baseAtk + enh,
    crit: 0,
    spd: 0,
    range: 0,
    ultCdRed: 0,
    extraAura: 0,
    burnMult: 0,
    waveFoodBonus: 0,
    exclusiveActive: false,
  };
  if (weapon.affix) {
    if (weapon.affix === 'crit') res.crit += 0.10;
    if (weapon.affix === 'spd') res.spd += 0.15;
    if (weapon.affix === 'range') res.range += 0.5;
  }
  const targetGenId = generalId || weapon.equippedTo || null;
  if (tpl && tpl.quality === 'famed' && tpl.exclusive && targetGenId && tpl.owner === targetGenId) {
    res.exclusiveActive = true;
    const ex = tpl.exclusive;
    if (ex.atkPct) res.atkPct += ex.atkPct;
    if (ex.crit) res.crit += ex.crit;
    if (ex.spd) res.spd += ex.spd;
    if (ex.range) res.range += ex.range;
    if (ex.ultCdRed) res.ultCdRed += ex.ultCdRed;
    if (ex.extraAura) res.extraAura += ex.extraAura;
    if (ex.burnMult) res.burnMult += ex.burnMult;
    if (ex.waveFoodBonus) res.waveFoodBonus += ex.waveFoodBonus;
  }
  return res;
}

export function getGeneralEquippedWeapon(save, generalId) {
  return save.weapons.find(w => w.equippedTo === generalId) || null;
}

export function equipWeapon(save, weaponUid, generalId) {
  const weapon = save.weapons.find(w => w.uid === weaponUid);
  if (!weapon) return false;
  const gen = GENERAL_MAP[generalId];
  const tpl = WEAPON_TEMPLATES[weapon.templateId];
  if (!gen || !tpl || !canGeneralEquipWeapon(gen, tpl)) {
    return false;
  }
  // Unequip existing weapon on target general
  for (const w of save.weapons) {
    if (w.equippedTo === generalId) w.equippedTo = null;
  }
  weapon.equippedTo = generalId;
  writeSave(save);
  return true;
}

export function unequipWeapon(save, weaponUid) {
  const weapon = save.weapons.find(w => w.uid === weaponUid);
  if (!weapon) return;
  weapon.equippedTo = null;
  writeSave(save);
}

export function dismantleWeapon(save, weaponUid) {
  const idx = save.weapons.findIndex(w => w.uid === weaponUid);
  if (idx === -1) return 0;
  const w = save.weapons[idx];
  if (w.quality === 'famed') return 0;
  let spentIron = 0;
  for (let lv = 0; lv < (w.enhance || 0); lv++) {
    spentIron += CONSTANTS.ENHANCE_COSTS[lv] || 0;
  }
  const gained = (CONSTANTS.DISMANTLE_IRON[w.quality] || 1) + Math.floor(spentIron / 2);
  save.weapons.splice(idx, 1);
  save.iron += gained;
  writeSave(save);
  return gained;
}

export function addWeaponToInventory(save, { templateId, quality, affix = null }) {
  // Handle duplicate famed weapon
  if (quality === 'famed') {
    if (save.ownedFamed.includes(templateId)) {
      save.iron += CONSTANTS.DUPE_FAMED_IRON;
      return { dupeIron: CONSTANTS.DUPE_FAMED_IRON, weapon: null };
    }
    save.ownedFamed.push(templateId);
    unlockAchievement(save, 'first_famed');
  }

  const weapon = {
    uid: save.nextWeaponUid++,
    templateId,
    quality,
    enhance: 0,
    affix,
    equippedTo: null,
  };
  save.weapons.push(weapon);

  // Enforce backpack cap 30: auto-dismantle weakest unequipped non-famed weapons
  let autoDismantled = 0;
  while (save.weapons.length > CONSTANTS.BACKPACK_CAP) {
    const candidates = save.weapons.filter(w => !w.equippedTo && w.quality !== 'famed');
    if (candidates.length === 0) break;
    candidates.sort((a, b) => {
      const qRank = { iron: 0, fine: 1, famed: 2 };
      if (qRank[a.quality] !== qRank[b.quality]) return qRank[a.quality] - qRank[b.quality];
      return (a.enhance || 0) - (b.enhance || 0);
    });
    autoDismantled += dismantleWeapon(save, candidates[0].uid);
  }
  writeSave(save);
  return { weapon, autoDismantled, dupeIron: 0 };
}

export function enhanceWeapon(save, weaponUid) {
  const w = save.weapons.find(x => x.uid === weaponUid);
  if (!w || (w.enhance || 0) >= 5) return false;
  const cost = CONSTANTS.ENHANCE_COSTS[w.enhance || 0];
  if (save.iron < cost) return false;
  save.iron -= cost;
  w.enhance = (w.enhance || 0) + 1;
  if (w.enhance >= 5) {
    unlockAchievement(save, 'enhance_5');
  }
  writeSave(save);
  return true;
}

export function craftFamedWeapon(save, famedId) {
  const tpl = FAMED_MAP[famedId];
  if (!tpl) return false;
  if (save.ownedFamed.includes(famedId)) return false;
  const count = save.fragments[famedId] || 0;
  if (count < CONSTANTS.FAME_FRAGMENTS_REQ) return false;
  save.fragments[famedId] = count - CONSTANTS.FAME_FRAGMENTS_REQ;
  addWeaponToInventory(save, { templateId: famedId, quality: 'famed' });
  if (save.fragmentTarget === famedId) save.fragmentTarget = null;
  writeSave(save);
  return true;
}

export function unlockAchievement(save, achId) {
  if (!ACHIEVEMENT_MAP[achId]) return false;
  if (save.achievements.includes(achId)) return false;
  save.achievements.push(achId);
  save.iron += ACHIEVEMENT_MAP[achId].iron;
  return true;
}

export function recordCodexGeneral(save, generalId) {
  if (!GENERAL_MAP[generalId]) return;
  if (!save.codexSeen.generals.includes(generalId)) {
    save.codexSeen.generals.push(generalId);
  }
  const allMains = Object.values(GENERAL_MAP).filter(g => g.isMain).map(g => g.id);
  if (allMains.every(id => save.codexSeen.generals.includes(id))) {
    unlockAchievement(save, 'all_mains');
  }
}

export function recordCodexBond(save, bondId) {
  if (!save.codexSeen.bonds.includes(bondId)) {
    save.codexSeen.bonds.push(bondId);
  }
  if (save.codexSeen.bonds.length >= 21) {
    unlockAchievement(save, 'all_bonds');
  }
}
