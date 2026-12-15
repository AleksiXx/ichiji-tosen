// Weapons (Section 6) & Tile Skins (Section 8.9.4)
export const IRON_WEAPONS = [
  { id: 'iron_jian', quality: 'iron', weaponClass: 'blade', atkPct: 0.10 },
  { id: 'iron_dao', quality: 'iron', weaponClass: 'blade', atkPct: 0.10 },
  { id: 'iron_qiang', quality: 'iron', weaponClass: 'spear', atkPct: 0.10 },
  { id: 'iron_gong', quality: 'iron', weaponClass: 'bow', atkPct: 0.10 },
  { id: 'iron_taigong', quality: 'iron', weaponClass: 'bow', atkPct: 0.10 },
  { id: 'iron_pao', quality: 'iron', weaponClass: 'bow', atkPct: 0.10 },
];

export const FINE_WEAPONS = [
  { id: 'fine_bailian', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
  { id: 'fine_huanshou', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
  { id: 'fine_diangang', quality: 'fine', weaponClass: 'spear', atkPct: 0.20 },
  { id: 'fine_shigeto', quality: 'fine', weaponClass: 'bow', atkPct: 0.20 },
  { id: 'fine_bizen', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
  { id: 'fine_kunitomo', quality: 'fine', weaponClass: 'bow', atkPct: 0.20 },
  { id: 'fine_huwei', quality: 'fine', weaponClass: 'spear', atkPct: 0.20 },
  { id: 'fine_dodanuki', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
];

export const FINE_AFFIXES = [
  { id: 'crit', stat: 'crit', value: 0.10 },
  { id: 'spd', stat: 'spd', value: 0.15 },
  { id: 'range', stat: 'range', value: 0.5 },
];

export const FAMED_WEAPONS = [
  // Map 1: Huangjin
  { id: 'famed_liubei', owner: 'liubei', mapId: '01_kokin', quality: 'famed', weaponClass: 'blade', atkPct: 0.30, exclusive: { atkPct: 0.10, extraAura: 0.10 } },
  { id: 'famed_guanyu', owner: 'guanyu', mapId: '01_kokin', quality: 'famed', weaponClass: 'blade', atkPct: 0.30, exclusive: { crit: 0.15, atkPct: 0.10 } },
  { id: 'famed_zhangfei', owner: 'zhangfei', mapId: '01_kokin', quality: 'famed', weaponClass: 'spear', atkPct: 0.30, exclusive: { spd: 0.20, range: 0.5 } },
  // Map 2: Guandu
  { id: 'famed_zhaoyun', owner: 'zhaoyun', mapId: '02_kanto', quality: 'famed', weaponClass: 'spear', atkPct: 0.30, exclusive: { spd: 0.25, crit: 0.10 } },
  { id: 'famed_huangzhong', owner: 'huangzhong', mapId: '02_kanto', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { range: 1, crit: 0.15 } },
  { id: 'famed_machao', owner: 'machao', mapId: '02_kanto', quality: 'famed', weaponClass: 'spear', atkPct: 0.30, exclusive: { atkPct: 0.15, spd: 0.15 } },
  // Map 3: Chibi
  { id: 'famed_zhugeliang', owner: 'zhugeliang', mapId: '03_sekiheki', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { ultCdRed: 3, range: 0.5 } },
  { id: 'famed_zhouyu', owner: 'zhouyu', mapId: '03_sekiheki', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { burnMult: 0.50, spd: 0.15 } },
  { id: 'famed_simayi', owner: 'simayi', mapId: '03_sekiheki', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { ultCdRed: 3, atkPct: 0.15 } },
  // Map 4: Okehazama
  { id: 'famed_nobunaga', owner: 'nobunaga', mapId: '04_okehazama', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { atkPct: 0.15, spd: 0.20 } },
  { id: 'famed_hideyoshi', owner: 'hideyoshi', mapId: '04_okehazama', quality: 'famed', weaponClass: 'blade', atkPct: 0.30, exclusive: { waveFoodBonus: 3, spd: 0.15 } },
  { id: 'famed_ieyasu', owner: 'ieyasu', mapId: '04_okehazama', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { ultCdRed: 2, atkPct: 0.15 } },
  // Map 5: Nagashino
  { id: 'famed_shingen', owner: 'shingen', mapId: '05_nagashino', quality: 'famed', weaponClass: 'blade', atkPct: 0.30, exclusive: { atkPct: 0.15, ultCdRed: 2 } },
  { id: 'famed_kenshin', owner: 'kenshin', mapId: '05_nagashino', quality: 'famed', weaponClass: 'blade', atkPct: 0.30, exclusive: { crit: 0.20, spd: 0.15 } },
  { id: 'famed_tadakatsu', owner: 'tadakatsu', mapId: '05_nagashino', quality: 'famed', weaponClass: 'spear', atkPct: 0.30, exclusive: { atkPct: 0.20, range: 0.5 } },
  // Map 6: Sekigahara
  { id: 'famed_yukimura', owner: 'yukimura', mapId: '06_sekigahara', quality: 'famed', weaponClass: 'spear', atkPct: 0.30, exclusive: { crit: 0.15, spd: 0.20 } },
  { id: 'famed_masamune', owner: 'masamune', mapId: '06_sekigahara', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { range: 1, spd: 0.15 } },
  { id: 'famed_yoshihiro', owner: 'yoshihiro', mapId: '06_sekigahara', quality: 'famed', weaponClass: 'bow', atkPct: 0.30, exclusive: { atkPct: 0.20, crit: 0.15 } },
];

export const FAMED_MAP = Object.fromEntries(FAMED_WEAPONS.map(w => [w.id, w]));
export const WEAPON_TEMPLATES = Object.fromEntries(
  [...IRON_WEAPONS, ...FINE_WEAPONS, ...FAMED_WEAPONS].map(w => [w.id, w])
);

export function canGeneralEquipWeapon(general, weaponTemplate) {
  if (!general || !weaponTemplate) return false;
  if (weaponTemplate.quality === 'famed') {
    return weaponTemplate.owner === general.id;
  }
  const genCls = general.weaponClass || (general.troop === 'blade' ? 'blade' : general.troop === 'spear' ? 'spear' : 'bow');
  return weaponTemplate.weaponClass === genCls;
}

export const TILE_SKINS = [
  { id: 'default', mapId: null, bg: '#F3EAD6', border: '#1A1714', text: '#1A1714', motif: null },
  { id: 'kokin', mapId: '01_kokin', bg: '#F4DC8A', border: '#6A4A10', text: '#3A2608', motif: 'talisman' },
  { id: 'kanto', mapId: '02_kanto', bg: '#F3C9A8', border: '#8A2A12', text: '#4A1608', motif: 'flame' },
  { id: 'sekiheki', mapId: '03_sekiheki', bg: '#CFE1E4', border: '#1F3F6A', text: '#0F2440', motif: 'wave' },
  { id: 'okehazama', mapId: '04_okehazama', bg: '#C9CCD6', border: '#2A2F44', text: '#141828', motif: 'rain' },
  { id: 'nagashino', mapId: '05_nagashino', bg: '#E8A8A0', border: '#7A1010', text: '#3A0606', motif: 'sixcoin' },
  { id: 'sekigahara', mapId: '06_sekigahara', bg: '#E2D4A8', border: '#5A4810', text: '#2A2208', motif: 'aoi' },
  { id: 'ranse', mapId: '07_ranse', bg: '#2A2422', border: '#C9A227', text: '#F1E6C8', motif: 'crack' },
];

export const TILE_SKIN_MAP = Object.fromEntries(TILE_SKINS.map(s => [s.id, s]));
