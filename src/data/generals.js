// All 18 Main Generals & 18 Junior Generals (Section 3 & 8.4/8.6)
export const GENERALS = [
  // ============ THREE KINGDOMS (SG) - MAIN ============
  {
    id: 'liubei', faction: 'sg', kingdom: 'shu', pairId: 'liufeng', isMain: true,
    glyphs: ['劉', '備'], troop: 'blade', power: 100, range: 1.5, ultCd: 18,
    famedWeaponId: 'famed_liubei',
    colors: ['#D9B44A', '#2F6F5E', '#EFD2AD'],
    visual: { hat: 'crown', weapon: 'dual_swords', beard: 'short', cloak: true },
  },
  {
    id: 'guanyu', faction: 'sg', kingdom: 'shu', pairId: 'guanping', isMain: true,
    glyphs: ['関', '羽'], troop: 'blade', power: 100, range: 2.0, ultCd: 15,
    famedWeaponId: 'famed_guanyu',
    colors: ['#2F7D5B', '#1D3B2F', '#B5372B'],
    visual: { hat: 'turban_ribbon', weapon: 'guandao', beard: 'long', cloak: true, redFace: true },
  },
  {
    id: 'zhangfei', faction: 'sg', kingdom: 'shu', pairId: 'zhangbao', isMain: true,
    glyphs: ['張', '飛'], troop: 'spear', power: 100, range: 2.0, ultCd: 14,
    famedWeaponId: 'famed_zhangfei',
    colors: ['#2A2A2A', '#8A2A2A', '#E0B48C'],
    visual: { hat: 'headband', weapon: 'serpent_spear', beard: 'wild', bulk: 1.15 },
  },
  {
    id: 'zhaoyun', faction: 'sg', kingdom: 'shu', pairId: 'zhaoguang', isMain: true,
    glyphs: ['趙', '雲'], troop: 'spear', power: 100, range: 2.5, ultCd: 12,
    famedWeaponId: 'famed_zhaoyun',
    colors: ['#E9E6DC', '#3C6E9E', '#F1D6B4'],
    visual: { hat: 'white_plume', weapon: 'silver_spear', cloak: true },
  },
  {
    id: 'huangzhong', faction: 'sg', kingdom: 'shu', pairId: 'huangxu', isMain: true,
    glyphs: ['黄', '忠'], troop: 'bow', power: 100, range: 4.5, ultCd: 16,
    famedWeaponId: 'famed_huangzhong',
    colors: ['#B8862F', '#5A3A1A', '#F3F0E6'],
    visual: { hat: 'iron_helm', weapon: 'great_bow', beard: 'white_long', cloak: true },
  },
  {
    id: 'zhugeliang', faction: 'sg', kingdom: 'shu', pairId: 'zhugezhan', isMain: true,
    glyphs: ['諸', '葛', '亮'], troop: 'bow', power: 180, range: 4.5, ultCd: 20,
    famedWeaponId: 'famed_zhugeliang',
    colors: ['#F3F0E6', '#2E4C7A', '#F2DCC0'],
    visual: { hat: 'lunjin', weapon: 'feather_fan', beard: 'short', robe: 'crane' },
    exclusiveAtk: 'wind_blade',
  },
  {
    id: 'machao', faction: 'sg', kingdom: 'shu', pairId: 'madai', isMain: true,
    glyphs: ['馬', '超'], troop: 'spear', power: 100, range: 2.5, ultCd: 15,
    famedWeaponId: 'famed_machao',
    colors: ['#DFE4EA', '#A33B2D', '#F0D2B0'],
    visual: { hat: 'lion_helm', weapon: 'wide_spear', cloak: true },
  },
  {
    id: 'zhouyu', faction: 'sg', kingdom: 'wu', pairId: 'huanggai', isMain: true,
    glyphs: ['周', '瑜'], troop: 'bow', power: 100, range: 3.5, ultCd: 18,
    famedWeaponId: 'famed_zhouyu',
    colors: ['#C2473A', '#F1C45A', '#F3DCC2'],
    visual: { hat: 'gold_crown', weapon: 'guqin', robe: 'noble' },
    exclusiveAtk: 'fire_feather',
  },
  {
    id: 'simayi', faction: 'sg', kingdom: 'wei', pairId: 'dengai', isMain: true,
    glyphs: ['司', '馬', '懿'], troop: 'bow', power: 200, range: 4.5, ultCd: 20,
    famedWeaponId: 'famed_simayi',
    colors: ['#3A3550', '#9A8A5A', '#E2C6A2'],
    visual: { hat: 'tall_crown', weapon: 'black_fan', cloak: true, spiked: true },
    exclusiveAtk: 'dark_blade',
  },

  // ============ THREE KINGDOMS (SG) - JUNIOR ============
  {
    id: 'liufeng', faction: 'sg', kingdom: 'shu', pairId: 'liubei', isMain: false,
    glyphs: ['劉', '封'], troop: 'blade', power: 60, range: 1.5, ultCd: 27,
    colors: ['#E3C56A', '#2F6F5E', '#EFD2AD'],
    visual: { hat: 'small_helm', weapon: 'ring_blade', bag: true },
  },
  {
    id: 'guanping', faction: 'sg', kingdom: 'shu', pairId: 'guanyu', isMain: false,
    glyphs: ['関', '平'], troop: 'blade', power: 60, range: 1.5, ultCd: 22.5,
    colors: ['#5A9A7A', '#1D3B2F', '#EFD2AD'],
    visual: { hat: 'turban', weapon: 'small_guandao', cloak: true },
  },
  {
    id: 'zhangbao', faction: 'sg', kingdom: 'shu', pairId: 'zhangfei', isMain: false,
    glyphs: ['張', '苞'], troop: 'spear', power: 60, range: 2.0, ultCd: 21,
    colors: ['#3A3A3A', '#A83A3A', '#E0B48C'],
    visual: { hat: 'headband', weapon: 'short_serpent', gourd: true },
  },
  {
    id: 'zhaoguang', faction: 'sg', kingdom: 'shu', pairId: 'zhaoyun', isMain: false,
    glyphs: ['趙', '広'], troop: 'spear', power: 60, range: 2.0, ultCd: 18,
    colors: ['#E4E2D8', '#5A86B4', '#F1D6B4'],
    visual: { hat: 'small_plume', weapon: 'slender_spear' },
  },
  {
    id: 'huangxu', faction: 'sg', kingdom: 'shu', pairId: 'huangzhong', isMain: false,
    glyphs: ['黄', '叙'], troop: 'bow', power: 60, range: 3.5, ultCd: 24,
    colors: ['#C9A36A', '#6A4A2A', '#EED5B7'],
    visual: { hat: 'straw_hat', weapon: 'short_bow' },
  },
  {
    id: 'zhugezhan', faction: 'sg', kingdom: 'shu', pairId: 'zhugeliang', isMain: false,
    glyphs: ['諸', '葛', '瞻'], troop: 'bow', power: 110, range: 4.5, ultCd: 30,
    colors: ['#F1EEE4', '#4A6A9A', '#F2DCC0'],
    visual: { hat: 'small_lunjin', weapon: 'small_fan', book: true },
    exclusiveAtk: 'fire_feather',
  },
  {
    id: 'madai', faction: 'sg', kingdom: 'shu', pairId: 'machao', isMain: false,
    glyphs: ['馬', '岱'], troop: 'blade', power: 60, range: 1.5, ultCd: 22.5,
    colors: ['#D4DAE0', '#B4544A', '#F0D2B0'],
    visual: { hat: 'small_lion', weapon: 'twin_daggers' },
  },
  {
    id: 'huanggai', faction: 'sg', kingdom: 'wu', pairId: 'zhouyu', isMain: false,
    glyphs: ['黄', '蓋'], troop: 'blade', power: 60, range: 1.5, ultCd: 27,
    colors: ['#9A6A3A', '#E8742A', '#E2BF98'],
    visual: { hat: 'bald_white', weapon: 'iron_whip', beard: 'white_short' },
  },
  {
    id: 'dengai', faction: 'sg', kingdom: 'wei', pairId: 'simayi', isMain: false,
    glyphs: ['鄧', '艾'], troop: 'spear', power: 60, range: 3.0, ultCd: 30,
    colors: ['#5A5070', '#A08A5A', '#E2C6A2'],
    visual: { hat: 'back_hat', weapon: 'hook_spear', mapScroll: true },
  },

  // ============ SENGOKU (SK) - MAIN ============
  {
    id: 'nobunaga', faction: 'sk', pairId: 'nobutada', isMain: true,
    glyphs: ['信', '長'], troop: 'cannon', power: 100, range: 3.5, ultCd: 18,
    famedWeaponId: 'famed_nobunaga',
    colors: ['#1D1A1A', '#B3262A', '#C9A227'],
    visual: { hat: 'chasen', weapon: 'matchlock', cloak: true, highCollar: true, kamon: 'oda' },
    exclusiveAtk: 'matchlock',
  },
  {
    id: 'shingen', faction: 'sk', pairId: 'masakage', isMain: true,
    glyphs: ['信', '玄'], troop: 'blade', power: 100, range: 2.0, ultCd: 18,
    famedWeaponId: 'famed_shingen',
    colors: ['#A02424', '#E7C35A', '#F3F0E6'],
    visual: { hat: 'white_fur_helm', weapon: 'gunbai_katana', beard: 'full', kamon: 'takeda' },
  },
  {
    id: 'kenshin', faction: 'sk', pairId: 'kagekatsu', isMain: true,
    glyphs: ['謙', '信'], troop: 'blade', power: 100, range: 2.0, ultCd: 15,
    famedWeaponId: 'famed_kenshin',
    colors: ['#E8E6E0', '#2D4B7A', '#F1D8BC'],
    visual: { hat: 'monk_cowl', weapon: 'katana', bannerText: '毘', kamon: 'uesugi' },
  },
  {
    id: 'yukimura', faction: 'sk', pairId: 'nobuyuki', isMain: true,
    glyphs: ['幸', '村'], troop: 'spear', power: 100, range: 2.5, ultCd: 14,
    famedWeaponId: 'famed_yukimura',
    colors: ['#C22A22', '#2A2A2A', '#C9A227'],
    visual: { hat: 'deer_horn_red', weapon: 'cross_spear', kamon: 'sanada' },
  },
  {
    id: 'masamune', faction: 'sk', pairId: 'kagetsuna', isMain: true,
    glyphs: ['政', '宗'], troop: 'cannon', power: 100, range: 3.0, ultCd: 13,
    famedWeaponId: 'famed_masamune',
    colors: ['#1C2A44', '#D9B54A', '#4FA3FF'],
    visual: { hat: 'crescent_moon', weapon: 'twin_pistols', eyepatch: true, cloak: true, kamon: 'date' },
    exclusiveAtk: 'twin_pistols',
  },
  {
    id: 'tadakatsu', faction: 'sk', pairId: 'tadamasa', isMain: true,
    glyphs: ['忠', '勝'], troop: 'spear', power: 100, range: 2.5, ultCd: 15,
    famedWeaponId: 'famed_tadakatsu',
    colors: ['#1E1E1E', '#C9A227', '#E6C49E'],
    visual: { hat: 'giant_deer_horn', weapon: 'tonbogiri', beads: true, kamon: 'honda' },
  },
  {
    id: 'hideyoshi', faction: 'sk', pairId: 'kiyomasa', isMain: true,
    glyphs: ['秀', '吉'], troop: 'blade', power: 100, range: 1.5, ultCd: 20,
    famedWeaponId: 'famed_hideyoshi',
    colors: ['#C9A227', '#7A2A1A', '#E9C8A0'],
    visual: { hat: 'sunburst_helm', weapon: 'gold_fan_katana', kamon: 'toyotomi' },
  },
  {
    id: 'ieyasu', faction: 'sk', pairId: 'naomasa', isMain: true,
    glyphs: ['家', '康'], troop: 'bow', power: 100, range: 3.5, ultCd: 25,
    famedWeaponId: 'famed_ieyasu',
    colors: ['#6A4A2A', '#D8B04A', '#EAD0AE'],
    visual: { hat: 'aoi_helm', weapon: 'bow_shield', bulk: 1.15, kamon: 'tokugawa' },
  },
  {
    id: 'yoshihiro', faction: 'sk', pairId: 'toyohisa', isMain: true,
    glyphs: ['義', '弘'], troop: 'cannon', power: 100, range: 3.0, ultCd: 16,
    famedWeaponId: 'famed_yoshihiro',
    colors: ['#262626', '#E9E6DC', '#E2BF98'],
    visual: { hat: 'suji_kabuto', weapon: 'heavy_cannon', beard: 'full', kamon: 'shimazu' },
    exclusiveAtk: 'matchlock',
  },

  // ============ SENGOKU (SK) - JUNIOR ============
  {
    id: 'nobutada', faction: 'sk', pairId: 'nobunaga', isMain: false,
    glyphs: ['信', '忠'], troop: 'cannon', power: 60, range: 3.0, ultCd: 27,
    colors: ['#2A2424', '#C44A3A', '#EFD2AD'],
    visual: { hat: 'small_helm', weapon: 'hand_cannon', cloak: true, kamon: 'oda' },
  },
  {
    id: 'masakage', faction: 'sk', pairId: 'shingen', isMain: false,
    glyphs: ['昌', '景'], troop: 'spear', power: 60, range: 2.0, ultCd: 27,
    colors: ['#C43A30', '#E7C35A', '#EFD2AD'],
    visual: { hat: 'red_kabuto', weapon: 'short_spear', kamon: 'takeda' },
  },
  {
    id: 'kagekatsu', faction: 'sk', pairId: 'kenshin', isMain: false,
    glyphs: ['景', '勝'], troop: 'blade', power: 60, range: 1.5, ultCd: 22.5,
    colors: ['#3A5A8A', '#E8E6E0', '#F1D8BC'],
    visual: { hat: 'cowl', weapon: 'katana', kamon: 'uesugi' },
  },
  {
    id: 'nobuyuki', faction: 'sk', pairId: 'yukimura', isMain: false,
    glyphs: ['信', '之'], troop: 'bow', power: 60, range: 3.5, ultCd: 21,
    colors: ['#2E2E2E', '#C22A22', '#C9A227'],
    visual: { hat: 'black_kabuto', weapon: 'yumi', kamon: 'sanada' },
  },
  {
    id: 'kagetsuna', faction: 'sk', pairId: 'masamune', isMain: false,
    glyphs: ['景', '綱'], troop: 'blade', power: 60, range: 1.5, ultCd: 19.5,
    colors: ['#2A3A5A', '#D9B54A', '#EFD2AD'],
    visual: { hat: 'headband', weapon: 'katana_fan', kamon: 'date' },
  },
  {
    id: 'tadamasa', faction: 'sk', pairId: 'tadakatsu', isMain: false,
    glyphs: ['忠', '政'], troop: 'spear', power: 60, range: 2.0, ultCd: 22.5,
    colors: ['#2A2A2A', '#D8B44A', '#E6C49E'],
    visual: { hat: 'small_deer_horn', weapon: 'long_spear', kamon: 'honda' },
  },
  {
    id: 'kiyomasa', faction: 'sk', pairId: 'hideyoshi', isMain: false,
    glyphs: ['清', '正'], troop: 'spear', power: 60, range: 2.0, ultCd: 30,
    colors: ['#1E1E1E', '#E9E6DC', '#E9C8A0'],
    visual: { hat: 'tall_eboshi', weapon: 'katakama_spear', kamon: 'kato' },
  },
  {
    id: 'naomasa', faction: 'sk', pairId: 'ieyasu', isMain: false,
    glyphs: ['直', '政'], troop: 'blade', power: 60, range: 1.5, ultCd: 37.5,
    colors: ['#D0352A', '#C9A227', '#EAD0AE'],
    visual: { hat: 'gold_tall_horn', weapon: 'katana', kamon: 'ii' },
  },
  {
    id: 'toyohisa', faction: 'sk', pairId: 'yoshihiro', isMain: false,
    glyphs: ['豊', '久'], troop: 'cannon', power: 60, range: 3.0, ultCd: 24,
    colors: ['#2A2A2A', '#F1EEE4', '#E2BF98'],
    visual: { hat: 'white_band', weapon: 'matchlock', kamon: 'shimazu' },
  },
];

export const STORY_GENERALS = [
  {
    id: 'weiyan', faction: 'sg', kingdom: 'shu', pairId: null, isMain: true, isStory: true,
    glyphs: ['魏', '延'], troop: 'blade', power: 100, range: 1.5, ultCd: 15,
    colors: ['#6E3B3B', '#2C2A29', '#E6C29F'],
    visual: { hat: 'iron_helm', weapon: 'guandao', beard: 'short', cloak: true },
  },
  {
    id: 'jiangwei', faction: 'sg', kingdom: 'shu', pairId: null, isMain: true, isStory: true,
    glyphs: ['姜', '維'], troop: 'spear', power: 100, range: 2.5, ultCd: 16,
    colors: ['#3E7B6E', '#1F463E', '#EED3B2'],
    visual: { hat: 'white_plume', weapon: 'silver_spear', cloak: true },
  },
  {
    id: 'pangtong', faction: 'sg', kingdom: 'shu', pairId: null, isMain: true, isStory: true,
    glyphs: ['龐', '統'], troop: 'bow', power: 100, range: 4.0, ultCd: 18,
    colors: ['#4B3F6E', '#C49A45', '#DFC09C'],
    visual: { hat: 'lunjin', weapon: 'feather_fan', beard: 'short', robe: 'noble' },
    exclusiveAtk: 'fire_feather',
  },
  {
    id: 'katsuie', faction: 'sk', kingdom: 'oda', pairId: null, isMain: true, isStory: true,
    glyphs: ['勝', '家'], troop: 'blade', power: 100, range: 2.0, ultCd: 16,
    colors: ['#8B2626', '#2B2320', '#E2BA92'],
    visual: { hat: 'iron_helm', weapon: 'dual_swords', beard: 'wild', bulk: 1.15 },
  },
  {
    id: 'toshiie', faction: 'sk', kingdom: 'oda', pairId: null, isMain: true, isStory: true,
    glyphs: ['利', '家'], troop: 'spear', power: 100, range: 2.5, ultCd: 14,
    colors: ['#B32E2E', '#D4A543', '#EED1AE'],
    visual: { hat: 'gold_crown', weapon: 'wide_spear', cloak: true },
  },
  {
    id: 'nagahide', faction: 'sk', kingdom: 'oda', pairId: null, isMain: true, isStory: true,
    glyphs: ['長', '秀'], troop: 'cannon', power: 100, range: 3.0, ultCd: 20,
    colors: ['#4C5B42', '#A88A4F', '#E8CCB0'],
    visual: { hat: 'kabuto', weapon: 'matchlock', beard: 'short', robe: 'noble' },
    exclusiveAtk: 'matchlock',
  },
  {
    id: 'ranmaru', faction: 'sk', kingdom: 'oda', pairId: null, isMain: false, isStory: true,
    glyphs: ['蘭', '丸'], troop: 'blade', power: 65, range: 1.5, ultCd: 0,
    colors: ['#C96B84', '#2F2630', '#F5DEC8'],
    visual: { hat: 'headband', weapon: 'katana', cloak: false },
  },
  {
    id: 'zhangliao', faction: 'sg', kingdom: 'wei', pairId: null, isMain: true, isStory: true, isGuest: true,
    glyphs: ['張', '遼'], troop: 'spear', power: 100, range: 2.5, ultCd: 15,
    colors: ['#2C4D7A', '#A8B8CC', '#EAD0B0'],
    visual: { hat: 'iron_helm', weapon: 'wide_spear', beard: 'short', cloak: true },
  },
  {
    id: 'yoshitaka', faction: 'sk', kingdom: 'oda', pairId: null, isMain: true, isStory: true, isGuest: true,
    glyphs: ['嘉', '隆'], troop: 'cannon', power: 100, range: 3.5, ultCd: 18,
    colors: ['#274B6E', '#C49A45', '#E8CAA6'],
    visual: { hat: 'kabuto', weapon: 'matchlock', beard: 'short', cloak: true },
    exclusiveAtk: 'matchlock',
  },
  {
    id: 'kazumasu', faction: 'sk', kingdom: 'oda', pairId: null, isMain: true, isStory: true, isGuest: true,
    glyphs: ['一', '益'], troop: 'cannon', power: 100, range: 3.5, ultCd: 16,
    colors: ['#3C3A4E', '#9C4238', '#E9CEAE'],
    visual: { hat: 'kabuto', weapon: 'matchlock', beard: 'short' },
    exclusiveAtk: 'matchlock',
  },
];

export const ALL_GENERALS = [...GENERALS, ...STORY_GENERALS];

export function getGeneralWeaponClass(gen) {
  if (!gen) return 'blade';
  if (gen.weaponClass) return gen.weaponClass;
  if (gen.troop === 'blade') return 'blade';
  if (gen.troop === 'spear') return 'spear';
  if (gen.troop === 'cannon') return 'cannon';
  return 'bow';
}

for (const g of ALL_GENERALS) {
  g.weaponClass = getGeneralWeaponClass(g);
}

export const GENERAL_MAP = Object.fromEntries(ALL_GENERALS.map(g => [g.id, g]));

// Groups: 18 pairs (1 main + 1 junior)
export const GROUPS = GENERALS.filter(g => g.isMain).map(main => ({
  id: main.id,
  mainId: main.id,
  juniorId: main.pairId,
  faction: main.faction,
}));

export const GROUP_MAP = Object.fromEntries(GROUPS.map(gr => [gr.id, gr]));

export const STARTER_UNLOCKED_GROUPS = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin'];
