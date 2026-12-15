// Data-driven Boss & Mid-Boss definitions for all 32 Story Mode chapters
// Base speed is 0.50 * designSpeedMult so boss pacing matches existing campaign bosses.

export const STORY_BOSSES = {
  // ==================== SHU MID-BOSSES ====================
  chengyuanzhi: {
    id: 'chengyuanzhi', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#D9B13A', defeatAnim: 'fall',
    name: { zh: '程远志', ja: '程遠志' }, title: { zh: '黄巾先锋', ja: '黄巾の先鋒' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 10, warnSec: 1.5, params: { type: 'zoku', count: 3 } }],
    lines: {},
  },
  huaxiong: {
    id: 'huaxiong', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#7A3B2E', defeatAnim: 'fall',
    name: { zh: '华雄', ja: '華雄' }, title: { zh: '西凉猛将', ja: '西涼の猛将' },
    weakToGeneral: { id: 'guanyu', mult: 1.5 },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 1, duration: 2.5 } }],
    lines: {},
  },
  yujin: {
    id: 'yujin', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '于禁', ja: '于禁' }, title: { zh: '曹军骁将', ja: '曹軍の驍将' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 12, warnSec: 1.5, params: { ratio: 0.1 } }],
    lines: {},
  },
  yanliang: {
    id: 'yanliang', isMidBoss: true, hpMult: 12, speed: 0.42, color: '#4B6A9B', defeatAnim: 'fall',
    name: { zh: '颜良', ja: '顔良' }, title: { zh: '河北勇将', ja: '河北の勇将' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 10, warnSec: 1.5, params: { dist: 2 } }],
    lines: {},
  },
  lidian: {
    id: 'lidian', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '李典', ja: '李典' }, title: { zh: '博望先遣', ja: '博望の先遣' },
    phases: [{ hpPct: 1.0, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.25, duration: 4 } }],
    lines: {},
  },
  xiahouen: {
    id: 'xiahouen', isMidBoss: true, hpMult: 12, speed: 0.40, color: '#3B5A9A', defeatAnim: 'fall',
    name: { zh: '夏侯恩', ja: '夏侯恩' }, title: { zh: '背剑之将', ja: '青釭の剣持ち' },
    onKillBuffGeneral: { id: 'zhaoyun', atkBonus: 0.30 },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 10, warnSec: 1.5, params: { dist: 2 } }],
    lines: {},
  },
  caimao_story: {
    id: 'caimao_story', isMidBoss: true, hpMult: 12, speed: 0.32, color: '#2B4F8C', defeatAnim: 'retreat',
    name: { zh: '蔡瑁', ja: '蔡瑁' }, title: { zh: '荆州水师都督', ja: '荊州水軍都督' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'zoku', count: 4 } }],
    lines: {},
  },
  yangling: {
    id: 'yangling', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#7A5A3A', defeatAnim: 'fall',
    name: { zh: '杨龄', ja: '楊齢' }, title: { zh: '长沙管军校尉', ja: '長沙の校尉' },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 1, duration: 2 } }],
    lines: {},
  },
  wulan: {
    id: 'wulan', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#6A4E3D', defeatAnim: 'retreat',
    name: { zh: '吴兰', ja: '呉蘭' }, title: { zh: '益州守将', ja: '益州の守将' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'crossbow', count: 3 } }],
    lines: {},
  },
  madai_boss: {
    id: 'madai_boss', isMidBoss: true, hpMult: 12, speed: 0.44, color: '#7D6A54', defeatAnim: 'retreat',
    name: { zh: '马岱', ja: '馬岱' }, title: { zh: '西凉骁骑', ja: '西涼の驍騎' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 9, warnSec: 1.5, params: { dist: 2 } }],
    lines: {},
  },
  xiahoushang: {
    id: 'xiahoushang', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '夏侯尚', ja: '夏侯尚' }, title: { zh: '征蜀先锋', ja: '征蜀の先鋒' },
    phases: [{ hpPct: 1.0, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.3, duration: 4 } }],
    lines: {},
  },
  zhanghe_hanshui: {
    id: 'zhanghe_hanshui', isMidBoss: true, hpMult: 12, speed: 0.42, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '张郃', ja: '張郃' }, title: { zh: '河间名将', ja: '河間の名将' },
    retreatAtHpPct: 0.5,
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2 } }],
    lines: {},
  },
  panzhang: {
    id: 'panzhang', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#9E3A32', defeatAnim: 'retreat',
    name: { zh: '潘璋', ja: '潘璋' }, title: { zh: '东吴伏兵将', ja: '東呉の伏兵将' },
    phases: [{ hpPct: 1.0, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2 } }],
    lines: {},
  },
  zhuran: {
    id: 'zhuran', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#B3422A', defeatAnim: 'retreat',
    name: { zh: '朱然', ja: '朱然' }, title: { zh: '东吴火攻将', ja: '東呉の火攻将' },
    phases: [{ hpPct: 1.0, skill: 'ignite_tiles', cd: 10, warnSec: 1.5, params: { count: 1 } }],
    lines: {},
  },
  simazhao: {
    id: 'simazhao', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#4A4366', defeatAnim: 'retreat',
    name: { zh: '司马昭', ja: '司馬昭' }, title: { zh: '魏军参谋', ja: '魏軍の参謀' },
    phases: [{ hpPct: 1.0, skill: 'slow_aura', cd: 11, warnSec: 1.5, params: { count: 2, duration: 4 } }],
    lines: {},
  },
  guohuai: {
    id: 'guohuai', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '郭淮', ja: '郭淮' }, title: { zh: '雍州刺史', ja: '雍州刺史' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 12, warnSec: 1.5, params: { ratio: 0.1 } }],
    lines: {},
  },
  simayi_probe: {
    id: 'simayi_probe', isMidBoss: true, hpMult: 20, speed: 0.34, color: '#3A3550', defeatAnim: 'retreat',
    name: { zh: '司马懿', ja: '司馬懿' }, title: { zh: '魏军大都督', ja: '魏軍大都督' },
    retreatAtHpPct: 0.5,
    phases: [{ hpPct: 1.0, skill: 'root_all', cd: 14, warnSec: 1.5, params: { duration: 1.5 } }],
    lines: {},
  },

  // ==================== ODA MID-BOSSES ====================
  east_gate_guard: {
    id: 'east_gate_guard', isMidBoss: true, hpMult: 12, speed: 0.32, color: '#6A7F3A', defeatAnim: 'fall',
    name: { zh: '东门守将', ja: '東門の守将' }, title: { zh: '今川砦将', ja: '今川の砦将' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'zoku', count: 3 } }],
    lines: {},
  },
  hayashi_michitomo: {
    id: 'hayashi_michitomo', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#7A5438', defeatAnim: 'fall',
    name: { zh: '林美作守', ja: '林美作守' }, title: { zh: '逆臣先锋', ja: '謀反の先鋒' },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 10, warnSec: 1.5, params: { count: 1, duration: 2 } }],
    lines: {},
  },
  hayashi_yashichiro: {
    id: 'hayashi_yashichiro', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#5A4A6A', defeatAnim: 'fall',
    name: { zh: '林弥七郎', ja: '林弥七郎' }, title: { zh: '岩仓弓手', ja: '岩倉の弓手' },
    phases: [{ hpPct: 1.0, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 1, duration: 2 } }],
    lines: {},
  },
  matsui_munenobu: {
    id: 'matsui_munenobu', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#6A7F3A', defeatAnim: 'fall',
    name: { zh: '松井宗信', ja: '松井宗信' }, title: { zh: '今川旗本', ja: '今川の旗本' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 12, warnSec: 1.5, params: { ratio: 0.1 } }],
    lines: {},
  },
  adachi_rokubei: {
    id: 'adachi_rokubei', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#4B6A42', defeatAnim: 'fall',
    name: { zh: '足立六兵卫', ja: '足立六兵衛' }, title: { zh: '首取足立', ja: '首取り足立' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 10, warnSec: 1.5, params: { dist: 2 } }],
    lines: {},
  },
  nagai_michitoshi: {
    id: 'nagai_michitoshi', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#4B6A42', defeatAnim: 'retreat',
    name: { zh: '长井道利', ja: '長井道利' }, title: { zh: '稻叶山守将', ja: '稲葉山の守将' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'shield', count: 3 } }],
    lines: {},
  },
  yoshida_izumo: {
    id: 'yoshida_izumo', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#5A5040', defeatAnim: 'retreat',
    name: { zh: '吉田出云守', ja: '吉田出雲守' }, title: { zh: '箕作城代', ja: '箕作城代' },
    phases: [{ hpPct: 1.0, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2 } }],
    lines: {},
  },
  yamazaki_yoshiie: {
    id: 'yamazaki_yoshiie', isMidBoss: true, hpMult: 12, speed: 0.40, color: '#465A7A', defeatAnim: 'retreat',
    name: { zh: '山崎吉家', ja: '山崎吉家' }, title: { zh: '朝仓追兵', ja: '朝倉の追撃将' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 9, warnSec: 1.5, params: { dist: 2 } }],
    lines: {},
  },
  isono_kazumasa: {
    id: 'isono_kazumasa', isMidBoss: true, hpMult: 12, speed: 0.42, color: '#3E5A8A', defeatAnim: 'retreat',
    name: { zh: '矶野员昌', ja: '磯野員昌' }, title: { zh: '十一段崩先锋', ja: '十一段崩しの先鋒' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 8, warnSec: 1.5, params: { dist: 3 } }],
    lines: {},
  },
  yamagata_masakage: {
    id: 'yamagata_masakage', isMidBoss: true, hpMult: 12, speed: 0.45, color: '#B02A2A', defeatAnim: 'fall',
    name: { zh: '山县昌景', ja: '山県昌景' }, title: { zh: '赤备笔头', ja: '赤備えの筆頭' },
    phases: [{ hpPct: 1.0, skill: 'speed_aura', cd: 9, warnSec: 1.5, params: { bonus: 0.35, duration: 4 } }],
    lines: {},
  },
  azai_hisamasa: {
    id: 'azai_hisamasa', isMidBoss: true, hpMult: 12, speed: 0.32, color: '#3E5A8A', defeatAnim: 'fall',
    name: { zh: '浅井久政', ja: '浅井久政' }, title: { zh: '小谷老主', ja: '小谷の老主' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 12, warnSec: 1.5, params: { type: 'shield', count: 4 } }],
    lines: {},
  },
  saito_tomonobu: {
    id: 'saito_tomonobu', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#2F4F7A', defeatAnim: 'retreat',
    name: { zh: '斋藤朝信', ja: '斎藤朝信' }, title: { zh: '越后之钟馗', ja: '越後の鍾馗' },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2.5 } }],
    lines: {},
  },
  nomi_munekatsu: {
    id: 'nomi_munekatsu', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#2B4F8C', defeatAnim: 'retreat',
    name: { zh: '乃美宗胜', ja: '乃美宗勝' }, title: { zh: '小早川水军', ja: '小早川水軍' },
    phases: [{ hpPct: 1.0, skill: 'ignite_tiles', cd: 10, warnSec: 1.5, params: { count: 2 } }],
    lines: {},
  },
  nishina_morinobu: {
    id: 'nishina_morinobu', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#B02A2A', defeatAnim: 'fall',
    name: { zh: '仁科盛信', ja: '仁科盛信' }, title: { zh: '高远城主', ja: '高遠城主' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 11, warnSec: 1.5, params: { ratio: 0.12 } }],
    lines: {},
  },
  akechi_hidemitsu: {
    id: 'akechi_hidemitsu', isMidBoss: true, hpMult: 12, speed: 0.40, color: '#4A6FA5', defeatAnim: 'retreat',
    name: { zh: '明智秀满', ja: '明智秀満' }, title: { zh: '左马助先锋', ja: '明智左馬助' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 10, warnSec: 1.5, params: { type: 'crossbow', count: 4 } }],
    lines: {},
  },
  saito_toshimitsu: {
    id: 'saito_toshimitsu', isMidBoss: true, hpMult: 15, speed: 0.38, color: '#4A6FA5', defeatAnim: 'retreat',
    name: { zh: '斋藤利三', ja: '斎藤利三' }, title: { zh: '明智家老', ja: '明智家老' },
    phases: [{ hpPct: 1.0, skill: 'ignite_tiles', cd: 9, warnSec: 1.5, params: { count: 2 } }],
    lines: {},
  },

  // ==================== SHU CHAPTER BOSSES ====================
  zhangjiao_story: {
    id: 'zhangjiao_story', hpMult: 40, speed: 0.30, color: '#D9B13A', defeatAnim: 'retreat',
    name: { zh: '张角', ja: '張角' }, title: { zh: '天公将军', ja: '天公将軍' },
    phases: [
      { hpPct: 1.0, skill: 'summon', cd: 8, warnSec: 1.5, params: { type: 'zoku', count: 4 } },
      { hpPct: 0.6, skill: 'stun_random', cd: 6, warnSec: 1.5, params: { count: 1, duration: 5 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'heal_channel', cd: 14, warnSec: 1.5, params: { duration: 3, healPct: 0.10, vulnBonus: 0.5 } },
    ],
    lines: {
      half: { zh: '黄天在上，护我道众！', ja: '蒼天すでに死せり、黄天我が道を護れ！' },
      defeat: { zh: '天……不助我。', ja: '天は……我に味方せぬか。' },
    },
  },
  lubu_hulao: {
    id: 'lubu_hulao', hpMult: 40, speed: 0.45, color: '#8A1F1F', defeatAnim: 'retreat',
    name: { zh: '吕布', ja: '呂布' }, title: { zh: '飞将', ja: '飛将' },
    phases: [
      { hpPct: 1.0, skill: 'stun_aura', cd: 7, warnSec: 1.5, params: { radius: 2, duration: 3 } },
      { hpPct: 0.6, skill: 'speed_burst', cd: 12, warnSec: 1.5, params: { mult: 2.0, duration: 3 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.5, bypassBond: 'taoyuan' } },
    ],
    lines: {
      half: { zh: '有点意思。', ja: 'ほう、少しは骨があるな。' },
      defeat: { zh: '今日乏了，改日再战！', ja: '今日は疲れた、また日を改めようぞ！' },
    },
  },
  zhangliao_boss: {
    id: 'zhangliao_boss', hpMult: 40, speed: 0.40, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '张辽', ja: '張遼' }, title: { zh: '威震逍遥', ja: '威震逍遥' },
    weakToGeneral: { id: 'guanyu', mult: 1.3 },
    phases: [
      { hpPct: 1.0, skill: 'dash_forward', cd: 10, warnSec: 1.5, params: { dist: 3 } },
      { hpPct: 0.6, skill: 'summon', cd: 15, warnSec: 1.5, params: { type: 'cav', count: 6 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'slow_aura', cd: 10, warnSec: 1.5, params: { count: 2, duration: 5 } },
    ],
    lines: {
      half: { zh: '好刀法。', ja: '見事な太刀筋だ。' },
      defeat: { zh: '云长，后会有期。', ja: '雲長、また相見えよう。' },
    },
  },
  wenchou: {
    id: 'wenchou', hpMult: 40, speed: 0.45, color: '#4B6A9B', defeatAnim: 'fall',
    name: { zh: '文丑', ja: '文醜' }, title: { zh: '河北名将', ja: '河北の名将' },
    phases: [
      { hpPct: 1.0, skill: 'stun_nearest', cd: 12, warnSec: 1.5, params: { count: 1, duration: 3, foodReward: 10 } },
      { hpPct: 0.6, skill: 'stun_random', cd: 5, warnSec: 1.5, params: { count: 1, duration: 2 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 1.8, duration: 4 } },
    ],
    lines: {
      half: { zh: '莫要欺我！', ja: '侮るなよ！' },
      defeat: { zh: '兄长，我来了。', ja: '兄者、今参る。' },
    },
  },
  xiahoudun: {
    id: 'xiahoudun', hpMult: 40, speed: 0.40, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '夏侯惇', ja: '夏侯惇' }, title: { zh: '独目将军', ja: '隻眼の将軍' },
    weakToBurn: 1.5,
    phases: [
      { hpPct: 1.0, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.3, duration: 4 } },
      { hpPct: 0.6, skill: 'cleanse_speed', cd: 12, warnSec: 1.5, params: { bonus: 0.2 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'stun_nearest', cd: 99, warnSec: 1.5, params: { count: 2, duration: 4 } },
    ],
    lines: {
      half: { zh: '父精母血，不可弃也！', ja: '父精母血、捨つるべからず！' },
      defeat: { zh: '撤！快撤！', ja: '退け！急ぎ退け！' },
    },
  },
  zhanghe_changban: {
    id: 'zhanghe_changban', hpMult: 40, speed: 0.50, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '张郃', ja: '張郃' }, title: { zh: '魏之巧将', ja: '魏の巧将' },
    phases: [
      { hpPct: 1.0, skill: 'dash_forward', cd: 8, warnSec: 1.5, params: { dist: 2 } },
      { hpPct: 0.6, skill: 'pitfall_trap', cd: 12, warnSec: 1.5, params: { duration: 6 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 3, duration: 2 } },
    ],
    lines: {
      half: { zh: '此人是何方神将？', ja: '何者だ、この神将は！？' },
      defeat: { zh: '丞相有令，勿放冷箭，且放他去。', ja: '丞相の命だ、矢を射るな、通してやれ。' },
    },
  },
  caocao_chibi: {
    id: 'caocao_chibi', hpMult: 40, speed: 0.30, color: '#2B4F8C', defeatAnim: 'retreat',
    name: { zh: '曹操', ja: '曹操' }, title: { zh: '曹丞相', ja: '曹丞相' },
    phases: [
      { hpPct: 1.0, skill: 'chain_share_aura', cd: 10, warnSec: 1.5, params: {} },
      { hpPct: 0.6, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'shield', count: 4 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 2.2, duration: 4 } },
    ],
    lines: {
      half: { zh: '孤一生何惧！', ja: '余の一生に恐れなどない！' },
      defeat: { zh: '周郎诸葛，终究少算一着。', ja: '周瑜・諸葛亮、惜しくも一手足りなかったな。' },
    },
  },
  huangzhong_boss: {
    id: 'huangzhong_boss', hpMult: 40, speed: 0.25, color: '#B8862F', defeatAnim: 'retreat',
    name: { zh: '黄忠', ja: '黄忠' }, title: { zh: '老将', ja: '老将' },
    phases: [
      { hpPct: 1.0, skill: 'stun_random', cd: 4, warnSec: 1.5, params: { count: 1, duration: 2 } },
      { hpPct: 0.5, skill: 'self_halt', cd: 99, warnSec: 1.5, params: { duration: 5 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'stun_strongest', cd: 10, warnSec: 1.5, params: { duration: 6 } },
    ],
    lines: {
      half: { zh: '好刀！', ja: '見事な太刀だ！' },
      defeat: { zh: '愿降。', ja: '降伏いたす。' },
    },
  },
  zhangren: {
    id: 'zhangren', hpMult: 40, speed: 0.35, color: '#6A4E3D', defeatAnim: 'fall',
    name: { zh: '张任', ja: '張任' }, title: { zh: '蜀中宿将', ja: '蜀中の宿将' },
    phases: [
      { hpPct: 1.0, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 3, duration: 2 } },
      { hpPct: 0.6, skill: 'slow_aura', cd: 10, warnSec: 1.5, params: { count: 2, duration: 3 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.3, speedBonus: 0.3 } },
    ],
    lines: {
      half: { zh: '宁死不降！', ja: '死すとも降らぬ！' },
      defeat: { zh: '但求速死。', ja: 'ただ速やかな死を望む。' },
    },
  },
  machao_boss: {
    id: 'machao_boss', hpMult: 40, speed: 0.55, color: '#DFE4EA', defeatAnim: 'retreat',
    name: { zh: '马超', ja: '馬超' }, title: { zh: '锦马超', ja: '錦馬超' },
    phases: [
      { hpPct: 1.0, skill: 'dash_stun', cd: 10, warnSec: 1.5, params: { dist: 3, stun: 2 } },
      { hpPct: 0.6, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'cav', count: 8 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'self_halt', cd: 12, warnSec: 1.5, params: { duration: 4 } },
    ],
    lines: {
      half: { zh: '好个燕人！', ja: 'やるな、燕人よ！' },
      defeat: { zh: '服了。', ja: '参った。' },
    },
  },
  xiahouyuan: {
    id: 'xiahouyuan', hpMult: 40, speed: 0.60, color: '#3B5A9A', defeatAnim: 'fall',
    name: { zh: '夏侯渊', ja: '夏侯淵' }, title: { zh: '妙才', ja: '妙才' },
    phases: [
      { hpPct: 1.0, skill: 'speed_burst', cd: 8, warnSec: 1.5, params: { mult: 1.7, duration: 2 } },
      { hpPct: 0.6, skill: 'stun_random', cd: 6, warnSec: 1.5, params: { count: 2, duration: 2 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'heal_channel', cd: 14, warnSec: 1.5, params: { duration: 6, healPct: 0.08, vulnBonus: 1.0 } },
    ],
    lines: {
      half: { zh: '不过是个老卒！', ja: 'ただの老兵に過ぎぬ！' },
      defeat: { zh: '大意了。', ja: '油断したか……。' },
    },
  },
  xuhuang: {
    id: 'xuhuang', hpMult: 40, speed: 0.30, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '徐晃', ja: '徐晃' }, title: { zh: '周亚夫之风', ja: '周亜夫の風' },
    phases: [
      { hpPct: 1.0, skill: 'stun_nearest', cd: 8, warnSec: 1.5, params: { count: 1, duration: 4 } },
      { hpPct: 0.6, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.3 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_aura', cd: 12, warnSec: 1.5, params: { bonus: -0.3, duration: 5 } },
    ],
    lines: {
      half: { zh: '有埋伏？', ja: '伏兵か！？' },
      defeat: { zh: '退过汉水！', ja: '漢水を渡って退け！' },
    },
  },
  lumeng: {
    id: 'lumeng', hpMult: 40, speed: 0.35, color: '#9E3A32', defeatAnim: 'retreat',
    name: { zh: '吕蒙', ja: '呂蒙' }, title: { zh: '白衣渡江', ja: '白衣渡江' },
    phases: [
      { hpPct: 1.0, skill: 'stealth', cd: 8, warnSec: 1.5, params: { duration: 5 } },
      { hpPct: 0.6, skill: 'stun_strongest', cd: 12, warnSec: 1.5, params: { duration: 6 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'zoku', count: 8 } },
    ],
    lines: {
      half: { zh: '困兽犹斗。', ja: '窮鼠猫を噛むか。' },
      defeat: { zh: '拦住信使！', ja: '使者を逃がすな！' },
    },
  },
  luxun: {
    id: 'luxun', hpMult: 40, speed: 0.25, color: '#B3422A', defeatAnim: 'retreat',
    name: { zh: '陆逊', ja: '陸遜' }, title: { zh: '书生都督', ja: '書生都督' },
    phases: [
      { hpPct: 1.0, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.6 } },
      { hpPct: 0.6, skill: 'ignite_tiles', cd: 6, warnSec: 1.5, params: { count: 1 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.4, duration: 6 } },
    ],
    lines: {
      half: { zh: '时机到了。', ja: '機は熟した。' },
      defeat: { zh: '穷寇勿追。', ja: '窮寇は追うべからず。' },
    },
  },
  zhanghe_old: {
    id: 'zhanghe_old', hpMult: 40, speed: 0.40, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '张郃', ja: '張郃' }, title: { zh: '魏之老将', ja: '魏の老将' },
    phases: [
      { hpPct: 1.0, skill: 'slow_aura', cd: 10, warnSec: 1.5, params: { count: 1, duration: 5 } },
      { hpPct: 0.6, skill: 'switch_route', cd: 99, warnSec: 1.5, params: {}, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.3 } },
    ],
    lines: {
      half: { zh: '变则通。', ja: '変ずればすなわち通ず。' },
      defeat: { zh: '穷寇莫追，小心有诈。', ja: '深追いは禁物、策があるやもしれぬ。' },
    },
  },
  simayi_final: {
    id: 'simayi_final', hpMult: 60, speed: 0.25, color: '#3A3550', defeatAnim: 'retreat',
    name: { zh: '司马懿', ja: '司馬懿' }, title: { zh: '冢虎', ja: '塚虎' },
    phases: [
      { hpPct: 1.0, skill: 'self_halt', cd: 20, warnSec: 1.5, params: { duration: 10 } },
      { hpPct: 0.7, skill: 'root_all', cd: 15, warnSec: 1.5, params: { duration: 2 }, lineKey: 'half' },
      { hpPct: 0.4, skill: 'stun_strongest', cd: 14, warnSec: 1.5, params: { duration: 8 } },
      { hpPct: 0.15, skill: 'knockback_self', cd: 99, warnSec: 1.5, params: { dist: 4, reqGeneral: 'zhugeliang' } },
    ],
    lines: {
      half: { zh: '亮虽智，奈寿不长。', ja: '孔明は智あれど、命数尽きんとす。' },
      defeat: { zh: '吾头尚在否？', ja: '余の頭はまだ付いておるか？' },
    },
  },

  // ==================== ODA CHAPTER BOSSES ====================
  muraki_lord: {
    id: 'muraki_lord', hpMult: 40, speed: 0.25, color: '#6A7F3A', defeatAnim: 'fall',
    name: { zh: '村木砦大将', ja: '村木砦の大将' }, title: { zh: '今川守将', ja: '今川の守将' },
    phases: [
      { hpPct: 1.0, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.4 } },
      { hpPct: 0.6, skill: 'stun_random', cd: 7, warnSec: 1.5, params: { count: 2, duration: 3 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 2.0, duration: 4 } },
    ],
    lines: {
      half: { zh: '铁炮怎会这么多！', ja: '鉄砲がこれほど多いとは！' },
      defeat: { zh: '大傻瓜……不傻。', ja: '大うつけ……ではなかったか。' },
    },
  },
  katsuie_boss: {
    id: 'katsuie_boss', hpMult: 40, speed: 0.40, color: '#8B2626', defeatAnim: 'retreat',
    name: { zh: '柴田胜家', ja: '柴田勝家' }, title: { zh: '鬼柴田', ja: '鬼柴田' },
    phases: [
      { hpPct: 1.0, skill: 'dash_forward', cd: 9, warnSec: 1.5, params: { dist: 2 } },
      { hpPct: 0.6, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.4, duration: 4 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.4 } },
    ],
    lines: {
      half: { zh: '好一个大傻瓜！', ja: '見事な大うつけぶりだ！' },
      defeat: { zh: '这声喝……像先主公。', ja: 'その一喝……先代様に瓜二つよ。' },
    },
  },
  oda_nobukata: {
    id: 'oda_nobukata', hpMult: 40, speed: 0.35, color: '#5A4A6A', defeatAnim: 'retreat',
    name: { zh: '织田信贤', ja: '織田信賢' }, title: { zh: '岩仓城主', ja: '岩倉城主' },
    phases: [
      { hpPct: 1.0, skill: 'shield_self', cd: 12, warnSec: 1.5, params: { ratio: 0.08 } },
      { hpPct: 0.6, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'shield', count: 6 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 2.0, duration: 4 } },
    ],
    lines: {
      half: { zh: '援军呢！', ja: '援軍はまだか！' },
      defeat: { zh: '岩仓……完了。', ja: '岩倉も……これまでか。' },
    },
  },
  yoshimoto_story: {
    id: 'yoshimoto_story', hpMult: 40, speed: 0.25, color: '#6A7F3A', defeatAnim: 'fall',
    name: { zh: '今川义元', ja: '今川義元' }, title: { zh: '海道第一弓取', ja: '海道一の弓取り' },
    phases: [
      { hpPct: 1.0, skill: 'shield_self', cd: 20, warnSec: 1.5, params: { ratio: 0.3 } },
      { hpPct: 0.6, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 2.4, duration: 4 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'stun_nearest', cd: 8, warnSec: 1.5, params: { count: 2, duration: 3 } },
    ],
    lines: {
      half: { zh: '成何体统！', ja: '無礼者め、何たる体たらく！' },
      defeat: { zh: '东海道……就此而止？', ja: '東海道も……ここまでか。' },
    },
  },
  hibino_kiyozane: {
    id: 'hibino_kiyozane', hpMult: 40, speed: 0.40, color: '#4B6A42', defeatAnim: 'fall',
    name: { zh: '日比野清实', ja: '日比野清実' }, title: { zh: '美浓猛将', ja: '美濃の猛将' },
    phases: [
      { hpPct: 1.0, skill: 'stun_nearest', cd: 8, warnSec: 1.5, params: { count: 2, duration: 2 } },
      { hpPct: 0.6, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'zoku', count: 10 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 1.3, duration: 5 } },
    ],
    lines: {
      half: { zh: '美浓武士不退！', ja: '美濃の武士は退かぬ！' },
      defeat: { zh: '主家……就靠你们了。', ja: 'お家……後は頼んだぞ。' },
    },
  },
  saito_tatsuoki: {
    id: 'saito_tatsuoki', hpMult: 40, speed: 0.30, color: '#4B6A42', defeatAnim: 'retreat',
    name: { zh: '斋藤龙兴', ja: '斎藤龍興' }, title: { zh: '美浓国主', ja: '美濃国主' },
    phases: [
      { hpPct: 1.0, skill: 'stun_random', cd: 6, warnSec: 1.5, params: { count: 1, duration: 3 } },
      { hpPct: 0.6, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'shield', count: 8 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 2.5, duration: 4 } },
    ],
    lines: {
      half: { zh: '守住大手门！', ja: '大手門を守り抜け！' },
      defeat: { zh: '我还会回来的。', ja: '必ずや戻って参るぞ。' },
    },
  },
  rokkaku_jotei: {
    id: 'rokkaku_jotei', hpMult: 40, speed: 0.45, color: '#5A5040', defeatAnim: 'retreat',
    name: { zh: '六角承祯', ja: '六角承禎' }, title: { zh: '近江守护', ja: '近江守護' },
    phases: [
      { hpPct: 1.0, skill: 'switch_route', cd: 10, warnSec: 1.5, params: {} },
      { hpPct: 0.6, skill: 'stun_random', cd: 5, warnSec: 1.5, params: { count: 2, duration: 2 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'stealth', cd: 10, warnSec: 1.5, params: { duration: 4 } },
    ],
    lines: {
      half: { zh: '退守观音寺！', ja: '観音寺城へ退け！' },
      defeat: { zh: '甲贺的山，你找不到我。', ja: '甲賀の山中で我を見つけられまい。' },
    },
  },
  asakura_kagetake: {
    id: 'asakura_kagetake', hpMult: 40, speed: 0.55, color: '#465A7A', defeatAnim: 'retreat',
    name: { zh: '朝仓景健', ja: '朝倉景健' }, title: { zh: '越前追击将', ja: '越前の追撃将' },
    phases: [
      { hpPct: 1.0, skill: 'dash_forward', cd: 9, warnSec: 1.5, params: { dist: 2 } },
      { hpPct: 0.6, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'cav', count: 8 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 99, warnSec: 1.5, params: { mult: 0.75, duration: 10 } },
    ],
    lines: {
      half: { zh: '别让他跑了！', ja: '逃がすな、追え！' },
      defeat: { zh: '到此为止，收兵。', ja: 'ここまでだ、兵を収めよ。' },
    },
  },
  magara_naotaka: {
    id: 'magara_naotaka', hpMult: 40, speed: 0.35, color: '#465A7A', defeatAnim: 'fall',
    name: { zh: '真柄直隆', ja: '真柄直隆' }, title: { zh: '大太刀太郎太刀', ja: '大太刀の豪傑' },
    phases: [
      { hpPct: 1.0, skill: 'stun_aura', cd: 6, warnSec: 1.5, params: { radius: 2, duration: 2 } },
      { hpPct: 0.6, skill: 'self_halt', cd: 14, warnSec: 1.5, params: { duration: 5 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.2, speedBonus: 0.4 } },
    ],
    lines: {
      half: { zh: '好枪！', ja: '見事な槍だ！' },
      defeat: { zh: '拿我的头去请功吧。', ja: '我が首を持って手柄とせよ。' },
    },
  },
  shingen_story: {
    id: 'shingen_story', hpMult: 40, speed: 0.30, color: '#B02A2A', defeatAnim: 'retreat',
    name: { zh: '武田信玄', ja: '武田信玄' }, title: { zh: '甲斐之虎', ja: '甲斐の虎' },
    phases: [
      { hpPct: 1.0, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 1.5, duration: 4 } },
      { hpPct: 0.75, skill: 'stealth', cd: 10, warnSec: 1.5, params: { duration: 3, healPct: 0.05 } },
      { hpPct: 0.50, skill: 'ignite_tiles', cd: 5, warnSec: 1.5, params: { count: 2 }, lineKey: 'half' },
      { hpPct: 0.25, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.6 } },
    ],
    lines: {
      half: { zh: '不动如山。', ja: '動かざること山の如し。' },
      defeat: { zh: '旧疾……收兵。', ja: '持病が……兵を引くぞ。' },
    },
  },
  azai_nagamasa: {
    id: 'azai_nagamasa', hpMult: 40, speed: 0.35, color: '#3E5A8A', defeatAnim: 'fall',
    name: { zh: '浅井长政', ja: '浅井長政' }, title: { zh: '近江之鹰', ja: '近江の若鷹' },
    phases: [
      { hpPct: 1.0, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.2, duration: 4 } },
      { hpPct: 0.6, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 1.3, duration: 5 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'self_halt', cd: 99, warnSec: 1.5, params: { duration: 5 } },
    ],
    lines: {
      half: { zh: '浅井无悔。', ja: '浅井に悔いなし。' },
      defeat: { zh: '阿市，活下去。', ja: 'お市、生き延びよ。' },
    },
  },
  katsuyori_story: {
    id: 'katsuyori_story', hpMult: 40, speed: 0.50, color: '#B02A2A', defeatAnim: 'retreat',
    name: { zh: '武田胜赖', ja: '武田勝頼' }, title: { zh: '甲斐四郎', ja: '甲斐の四郎' },
    phases: [
      { hpPct: 1.0, skill: 'dash_forward', cd: 11, warnSec: 1.5, params: { dist: 3 } },
      { hpPct: 0.6, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.5, duration: 4 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.3 } },
    ],
    lines: {
      half: { zh: '武田的旗不会倒！', ja: '武田の旗は倒れぬ！' },
      defeat: { zh: '父亲……', ja: '父上……。' },
    },
  },
  kenshin_story: {
    id: 'kenshin_story', hpMult: 40, speed: 0.40, color: '#2F4F7A', defeatAnim: 'retreat',
    name: { zh: '上杉谦信', ja: '上杉謙信' }, title: { zh: '越后之龙', ja: '越後の龍' },
    phases: [
      { hpPct: 1.0, skill: 'stun_aura', cd: 8, warnSec: 1.5, params: { radius: 2, duration: 3 } },
      { hpPct: 0.6, skill: 'slow_aura', cd: 12, warnSec: 1.5, params: { count: 3, duration: 5 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dash_forward', cd: 12, warnSec: 1.5, params: { dist: 4 } },
    ],
    lines: {
      half: { zh: '有点骨气。', ja: '少しは骨があるようだな。' },
      defeat: { zh: '穷寇不追。', ja: '窮寇は追わぬ。' },
    },
  },
  murakami_motoyoshi: {
    id: 'murakami_motoyoshi', hpMult: 40, speed: 0.40, color: '#2B4F8C', defeatAnim: 'retreat',
    name: { zh: '村上元吉', ja: '村上元吉' }, title: { zh: '村上水军大将', ja: '村上水軍大将' },
    phases: [
      { hpPct: 1.0, skill: 'ignite_tiles', cd: 9, warnSec: 1.5, params: { count: 3 } },
      { hpPct: 0.6, skill: 'stun_random', cd: 10, warnSec: 1.5, params: { count: 1, duration: 5 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 1.8, duration: 4 } },
    ],
    lines: {
      half: { zh: '这船是铁打的？！', ja: 'この船は鉄で出来ているのか！？' },
      defeat: { zh: '退潮了，走！', ja: '潮が引いたぞ、退くぞ！' },
    },
  },
  tsuchiya_masatsune: {
    id: 'tsuchiya_masatsune', hpMult: 40, speed: 0.18, color: '#B02A2A', defeatAnim: 'fall',
    name: { zh: '土屋昌恒', ja: '土屋昌恒' }, title: { zh: '片手千人斩', ja: '片手千人斬り' },
    phases: [
      { hpPct: 1.0, skill: 'stun_nearest', cd: 4, warnSec: 1.5, params: { count: 1, duration: 2 } },
      { hpPct: 0.6, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.35 }, lineKey: 'half' },
      { hpPct: 0.3, skill: 'dmg_reduction', cd: 99, warnSec: 1.5, params: { dmgRed: 0.5 } },
    ],
    lines: {
      half: { zh: '主公，请从容些。', ja: '御屋形様、どうかご緩りと。' },
      defeat: { zh: '昌恒，先行一步。', ja: '昌恒、お先に参ります。' },
    },
  },
  akechi_mitsuhide: {
    id: 'akechi_mitsuhide', hpMult: 60, speed: 0.30, color: '#4A6FA5', defeatAnim: 'retreat',
    name: { zh: '明智光秀', ja: '明智光秀' }, title: { zh: '桔梗之谋', ja: '桔梗の謀' },
    phases: [
      { hpPct: 1.0, skill: 'stun_random', cd: 7, warnSec: 1.5, params: { count: 3, duration: 2 } },
      { hpPct: 0.7, skill: 'summon', cd: 14, warnSec: 1.5, params: { type: 'shield', count: 10 }, lineKey: 'half' },
      { hpPct: 0.4, skill: 'ignite_tiles', cd: 5, warnSec: 1.5, params: { count: 2 } },
      { hpPct: 0.15, skill: 'speed_burst', cd: 10, warnSec: 1.5, params: { mult: 2.2, duration: 6 } },
    ],
    lines: {
      half: { zh: '已经回不了头了。', ja: 'もはや引き返せぬのだ。' },
      defeat: { zh: '天下……三日也好。', ja: '天下……三日でもよい。' },
    },
  },
};
