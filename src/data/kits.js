// All 10 Stratagem Kits (Section 2.10) & 23 Achievements (Section 7.6)
export const KITS = [
  { id: 'fire', color: 'red', rarity: 'rare', icon: 'kit_fire' },
  { id: 'discount', color: 'blue', rarity: 'epic', icon: 'kit_discount' },
  { id: 'pick', color: 'green', rarity: 'epic', icon: 'kit_pick' },
  { id: 'food', color: 'blue', rarity: 'common', icon: 'kit_food' },
  { id: 'drum', color: 'red', rarity: 'rare', icon: 'kit_drum' },
  { id: 'wall', color: 'green', rarity: 'epic', icon: 'kit_wall' },
  { id: 'seek', color: 'green', rarity: 'rare', icon: 'kit_seek' },
  { id: 'whetstone', color: 'red', rarity: 'common', icon: 'kit_whetstone' },
  { id: 'ambush', color: 'blue', rarity: 'rare', icon: 'kit_ambush' },
  { id: 'gale', color: 'green', rarity: 'epic', icon: 'kit_gale' },
];

export const ACHIEVEMENTS = [
  { id: 'first_general', iron: 3 },
  { id: 'first_bond', iron: 3 },
  { id: 'three_char', iron: 5 },
  { id: 'max_tile', iron: 8 },
  { id: 'clear_01', iron: 3 },
  { id: 'clear_02', iron: 3 },
  { id: 'clear_03', iron: 3 },
  { id: 'clear_04', iron: 3 },
  { id: 'clear_05', iron: 3 },
  { id: 'clear_06', iron: 5 },
  { id: 'clear_07', iron: 10 },
  { id: 'perfect_campaign', iron: 10 },
  { id: 'clear_hard', iron: 5 },
  { id: 'clear_shura', iron: 10 },
  { id: 'endless_20', iron: 6 },
  { id: 'endless_40', iron: 12 },
  { id: 'all_bonds', iron: 15 },
  { id: 'all_mains', iron: 12 },
  { id: 'first_famed', iron: 3 },
  { id: 'enhance_5', iron: 6 },
  { id: 'first_ult', iron: 2 },
  { id: 'no_damage_clear', iron: 4 },
  { id: 'first_skin', iron: 3 },
];

export const ACHIEVEMENT_MAP = Object.fromEntries(ACHIEVEMENTS.map(a => [a.id, a]));
