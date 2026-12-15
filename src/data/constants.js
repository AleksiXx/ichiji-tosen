// Tunable parameters from Appendix A & design document v1.0
export const CONSTANTS = {
  BOARD_COLS: 7,
  BOARD_ROWS: 10,
  BENCH_SIZE: 7,
  FORMATION_SIZE: 8,
  BASE_MAX_HP: 3,
  MAX_WAVES: 20,
  MID_BOSS_WAVE: 10,
  GRAND_BOSS_WAVE: 20,
  WAVE_HP_GROWTH: 1.20,
  WAVE_SPEED_GROWTH: 0.008,
  MAX_LEVEL: 5,
  MAX_BONDS: 3,
  BACKPACK_CAP: 30,
  FAME_FRAGMENTS_REQ: 30,
  INITIAL_RECLAIMED_LAND: 8,
  HOE_WAVE_INTERVAL: 3,
  HOE_BUY_COST: 25,

  // Food & Economy
  INITIAL_FOOD_BASE: 50,
  INITIAL_FOOD_PER_MAP: 20,
  ENDLESS_INITIAL_FOOD: 50,
  WAVE_END_FOOD_BASE: 22,
  WAVE_END_FOOD_PER_WAVE: 10,
  KILL_FOOD_WAVE_SCALE: 0.12,
  HIDEYOSHI_WAVE_FOOD: 3,
  PREP_REROLL_COST: 12,
  KIT_REROLL_COST: 15,
  KIT_REROLL_MAX: 2,
  RECRUIT_BASE_COST: 10,
  RECRUIT_COST_INC: 2,
  RECRUIT_MIN_COST: 2,
  SELL_BASE_PRICE: 5,

  // Timers & Waves
  PREP_FIRST_WAVE: 10,
  PREP_NEXT_WAVE: 3,
  SPAWN_BASE_INTERVAL: 1.15,
  SPAWN_JITTER_MIN: 0.75,
  SPAWN_JITTER_MAX: 1.25,
  WAVE_COUNT_BASE: 5,
  WAVE_COUNT_PER_WAVE: 1.5,
  ENDLESS_COUNT_BASE: 8,
  ENDLESS_COUNT_CAP: 40,

  // Draw rates & Pity
  EARLY_RECRUIT_COUNT: 5,
  EARLY_TROOP_RATE: 0.65,
  LATE_TROOP_RATE: 0.55,
  MAIN_GLYPH_WEIGHT: 1,
  JUNIOR_GLYPH_WEIGHT: 2,
  PITY_HALF_MULT: 8,
  PITY_THREE_CHAR_LAST_MULT: 12,

  // Combat & Growth
  ATTACK_PER_LEVEL: 2.1,
  GENERAL_ATK_PER_LEVEL: 1.65,
  GENERAL_POWER_BASE_MULT: 4.0,
  GENERAL_BASE_ATK_SPEED: 0.80,
  GENERAL_ATK_SPEED_PER_LV: 0.075,
  MAX_SINGLE_ATK_SPEED_BONUS: 0.60,
  BASE_CRIT_CHANCE: 0.05,
  CRIT_MULT: 2.0,
  MIN_ATTACK_SPEED_MOD: -0.80,
  ULT_INITIAL_CD: 7,
  ULT_MIN_CD: 3,
  JUNIOR_ULT_SCALE: 0.5,
  JUNIOR_ULT_CD_MULT: 1.5,
  HERITAGE_JUNIOR_ATK: 0.30,
  HERITAGE_MAIN_CD_RED: 2,

  // EXP
  KILL_EXP: {
    normal: 1,
    elite: 5,
    guard: 5,
    boss: 20,
  },
  EXP_TO_NEXT: [18, 42, 75, 120], // Lv1->2, Lv2->3, Lv3->4, Lv4->5

  // Troops (Section 3.7)
  TROOPS: {
    blade: {
      id: 'blade',
      glyph: '刀',
      range: 1.5,
      atk: 20,
      interval: 0.6,
      effect: 'single',
    },
    spear: {
      id: 'spear',
      glyph: '槍',
      range: 2.0,
      atk: 24,
      interval: 0.9,
      effect: 'line',
      lineHalfWidth: 0.45,
    },
    bow: {
      id: 'bow',
      glyph: '弓',
      range: 3.5,
      atk: 26,
      interval: 1.0,
      effect: 'projectile',
      projSpeed: 12,
    },
    cannon: {
      id: 'cannon',
      glyph: '砲',
      range: 3.0,
      atk: 32,
      interval: 1.6,
      effect: 'aoe',
      aoeRadius: 1.0,
      aoeSplashRatio: 0.70,
    },
  },

  // Enemies (Section 3.8)
  ENEMIES: {
    zoku: { id: 'zoku', hp: 140, speed: 0.50, food: 1, exp: 1, block: 0, dodge: 0, leakDmg: 1 },
    shield: { id: 'shield', hp: 220, speed: 0.40, food: 2, exp: 1, block: 7, dodge: 0, leakDmg: 1 },
    cav: { id: 'cav', hp: 115, speed: 0.98, food: 2, exp: 1, block: 0, dodge: 0, leakDmg: 1 },
    ninja: { id: 'ninja', hp: 105, speed: 0.70, food: 2, exp: 1, block: 0, dodge: 0.25, leakDmg: 1 },
    crossbow: { id: 'crossbow', hp: 126, speed: 0.45, food: 2, exp: 2, block: 0, dodge: 0, leakDmg: 1, stunOnPass: 1.0 },
    elite: { id: 'elite', hp: 1400, speed: 0.40, food: 8, exp: 5, block: 0, dodge: 0, leakDmg: 1, immuneKnockback: true },
  },

  // Story Mode Scaling (tuned for 20/30-wave restricted-pool playability)
  STORY_WAVE_HP_GROWTH: 1.07,
  STORY_CHAPTER_HP_INC: 0.035,
  STORY_MIDBOSS_MULT: 8,
  STORY_BOSS_MULT: 20,
  STORY_FINAL_BOSS_MULT: 28,
  STORY_PITY_HALF_MULT: 6,
  STORY_PITY_NO_NAME_STREAK: 8,

  // Difficulty
  DIFFICULTY: {
    normal: { id: 'normal', hpMult: 1.0, speedMult: 1.0, fragMult: 1 },
    hard: { id: 'hard', hpMult: 1.6, speedMult: 1.06, fragMult: 2 },
    shura: { id: 'shura', hpMult: 2.4, speedMult: 1.12, fragMult: 3 },
  },

  // Weapons
  WAVE_IRON_DROP_CHANCE: 0.30,
  ENHANCE_COSTS: [2, 4, 6, 8, 10],
  ENHANCE_ATK_PER_LV: 0.05,
  DISMANTLE_IRON: { iron: 1, fine: 3 },
  DUPE_FAMED_IRON: 10,
  MIN_FRAG_DROP: 5,
  MAX_FRAG_DROP: 8,
};
