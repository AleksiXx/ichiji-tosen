// Data-driven Boss & Mid-Boss definitions for all 32 Story Mode chapters
// Base speed is 0.50 * designSpeedMult so boss pacing matches existing campaign bosses.

export const STORY_BOSSES = {
  // ==================== SHU MID-BOSSES ====================
  chengyuanzhi: {
    id: 'chengyuanzhi', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#D9B13A', defeatAnim: 'fall',
    name: { zh: '程远志', ja: '程遠志' }, title: { zh: '黄巾先锋', ja: '黄巾の先鋒' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 10, warnSec: 1.5, params: { type: 'zoku', count: 3 } }],
    lines: {
      intro: { zh: '黄巾军先锋在此，休想越雷池一步！', ja: '黄巾の先鋒ここにあり！一歩も通さん！' },
      defeat: { zh: '怎会……竟然败在无名义军手里……', ja: 'まさか……名もなき義勇軍に敗れるとは……' },
    },
  },
  huaxiong: {
    id: 'huaxiong', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#7A3B2E', defeatAnim: 'fall',
    name: { zh: '华雄', ja: '華雄' }, title: { zh: '西凉猛将', ja: '西涼の猛将' },
    weakToGeneral: { id: 'guanyu', mult: 1.5 },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 1, duration: 2.5 } }],
    lines: {
      intro: { zh: '关东诸侯皆鼠辈，谁敢与华雄一战！', ja: '関東の諸侯など鼠輩よ！華雄と戦う者はおらぬか！' },
      defeat: { zh: '好快的刀……温酒尚未凉透……', ja: 'なんという太刀筋……酒もまだ冷めぬうちに……' },
    },
  },
  yujin: {
    id: 'yujin', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '于禁', ja: '于禁' }, title: { zh: '曹军骁将', ja: '曹軍の驍将' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 12, warnSec: 1.5, params: { ratio: 0.1 } }],
    lines: {
      intro: { zh: '奉丞相之命整肃军纪，徐州岂容你们作乱！', ja: '丞相の命により軍紀を正す！徐州で暴れるな！' },
      defeat: { zh: '暂且退兵，待主力合围！', ja: 'ここは退く、本隊の包囲を待つのだ！' },
    },
  },
  yanliang: {
    id: 'yanliang', isMidBoss: true, hpMult: 12, speed: 0.42, color: '#4B6A9B', defeatAnim: 'fall',
    name: { zh: '颜良', ja: '顔良' }, title: { zh: '河北勇将', ja: '河北の勇将' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 10, warnSec: 1.5, params: { dist: 2 } }],
    lines: {
      intro: { zh: '河北名将颜良在此，白马阵前谁来受死！', ja: '河北の名将・顔良見参！白馬の前に誰か出よ！' },
      defeat: { zh: '红脸长髯的将军……是何人……', ja: '赤い顔に長い髭の将……何者だ……' },
    },
  },
  lidian: {
    id: 'lidian', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '李典', ja: '李典' }, title: { zh: '博望先遣', ja: '博望の先遣' },
    phases: [{ hpPct: 1.0, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.25, duration: 4 } }],
    lines: {
      intro: { zh: '山谷狭窄恐有埋伏，全军加速突破！', ja: '谷が狭い、伏兵の恐れあり！全軍駆け抜けよ！' },
      defeat: { zh: '果然中计了……速退回禀夏侯将军！', ja: 'やはり罠か……急ぎ夏侯殿に知らせよ！' },
    },
  },
  xiahouen: {
    id: 'xiahouen', isMidBoss: true, hpMult: 12, speed: 0.40, color: '#3B5A9A', defeatAnim: 'fall',
    name: { zh: '夏侯恩', ja: '夏侯恩' }, title: { zh: '背剑之将', ja: '青釭の剣持ち' },
    onKillBuffGeneral: { id: 'zhaoyun', atkBonus: 0.30 },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 10, warnSec: 1.5, params: { dist: 2 } }],
    lines: {
      intro: { zh: '背负青釭宝剑，乱军之中谁能拦我！', ja: '青釭の剣を背負い、この乱軍を斬り抜ける！' },
      defeat: { zh: '啊……青釭剑竟被常山赵子龙夺去！', ja: 'ぐあっ……青釭の剣を趙子龍に奪われたか！' },
    },
  },
  caimao_story: {
    id: 'caimao_story', isMidBoss: true, hpMult: 12, speed: 0.32, color: '#2B4F8C', defeatAnim: 'retreat',
    name: { zh: '蔡瑁', ja: '蔡瑁' }, title: { zh: '荆州水师都督', ja: '荊州水軍都督' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'zoku', count: 4 } }],
    lines: {
      intro: { zh: '荆州水军连环锁船，任你插翅难飞！', ja: '荊州水軍の連環の陣、翼があろうと逃げられぬ！' },
      defeat: { zh: '这风向……莫非真的变了？！', ja: 'この風向き……まさか本当に変わったのか！？' },
    },
  },
  yangling: {
    id: 'yangling', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#7A5A3A', defeatAnim: 'fall',
    name: { zh: '杨龄', ja: '楊齢' }, title: { zh: '长沙管军校尉', ja: '長沙の校尉' },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 1, duration: 2 } }],
    lines: {
      intro: { zh: '长沙军中岂容老将专美，看我取你首级！', ja: '長沙の軍で老将に遅れは取らぬ！首を置いていけ！' },
      defeat: { zh: '好猛的张翼德……', ja: '凄まじきは張翼徳……' },
    },
  },
  wulan: {
    id: 'wulan', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#6A4E3D', defeatAnim: 'retreat',
    name: { zh: '吴兰', ja: '呉蘭' }, title: { zh: '益州守将', ja: '益州の守将' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'crossbow', count: 3 } }],
    lines: {
      intro: { zh: '落凤坡险要，蜀中弩阵已列好！', ja: '落鳳坡の険所、蜀の弩陣はすでに整った！' },
      defeat: { zh: '且退守关隘，再作计较！', ja: 'ひとまず関所へ退き、立て直す！' },
    },
  },
  madai_boss: {
    id: 'madai_boss', isMidBoss: true, hpMult: 12, speed: 0.44, color: '#7D6A54', defeatAnim: 'retreat',
    name: { zh: '马岱', ja: '馬岱' }, title: { zh: '西凉骁骑', ja: '西涼の驍騎' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 9, warnSec: 1.5, params: { dist: 2 } }],
    lines: {
      intro: { zh: '西凉马岱在此，葭萌关前试我枪锋！', ja: '西涼の馬岱、葭萌関の前に槍を交えよう！' },
      defeat: { zh: '刘皇叔仁德之师，果然名不虚传。', ja: '劉皇叔の仁義の軍、聞きしに勝る強さだ。' },
    },
  },
  xiahoushang: {
    id: 'xiahoushang', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '夏侯尚', ja: '夏侯尚' }, title: { zh: '征蜀先锋', ja: '征蜀の先鋒' },
    phases: [{ hpPct: 1.0, skill: 'speed_aura', cd: 10, warnSec: 1.5, params: { bonus: 0.3, duration: 4 } }],
    lines: {
      intro: { zh: '定军山前锋在此，休要轻敌！', ja: '定軍山の先鋒ここにあり！侮るなよ！' },
      defeat: { zh: '山势被蜀军抢占……快报夏侯渊将军！', ja: '山の高所を取られた……夏侯淵殿に急報せよ！' },
    },
  },
  zhanghe_hanshui: {
    id: 'zhanghe_hanshui', isMidBoss: true, hpMult: 12, speed: 0.42, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '张郃', ja: '張郃' }, title: { zh: '河间名将', ja: '河間の名将' },
    retreatAtHpPct: 0.5,
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2 } }],
    lines: {
      intro: { zh: '汉水空营？且让我张郃一探虚实！', ja: '漢水に空陣だと？この張郃が見極めてくれよう！' },
      defeat: { zh: '子龙一身是胆，不可力敌，撤！', ja: '趙雲の胆力、力押しは無謀だ！退くぞ！' },
    },
  },
  panzhang: {
    id: 'panzhang', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#9E3A32', defeatAnim: 'retreat',
    name: { zh: '潘璋', ja: '潘璋' }, title: { zh: '东吴伏兵将', ja: '東呉の伏兵将' },
    phases: [{ hpPct: 1.0, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2 } }],
    lines: {
      intro: { zh: '麦城四面皆伏兵，关羽插翅难逃！', ja: '麦城は四方を伏兵に囲まれた！逃がさぬぞ！' },
      defeat: { zh: '唔……先收拢伏兵，稳守要道！', ja: 'くっ……伏兵を立て直し、要路を固めよ！' },
    },
  },
  zhuran: {
    id: 'zhuran', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#B3422A', defeatAnim: 'retreat',
    name: { zh: '朱然', ja: '朱然' }, title: { zh: '东吴火攻将', ja: '東呉の火攻将' },
    phases: [{ hpPct: 1.0, skill: 'ignite_tiles', cd: 10, warnSec: 1.5, params: { count: 1 } }],
    lines: {
      intro: { zh: '七百里连营皆是枯木，看我先烧一营！', ja: '七百里の連営は乾いた薪同然！まず一陣焼くぞ！' },
      defeat: { zh: '火势已起，大都督的主力就在前方！', ja: '火の手は上がった、都督の本隊がすぐそこに！' },
    },
  },
  simazhao: {
    id: 'simazhao', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#4A4366', defeatAnim: 'retreat',
    name: { zh: '司马昭', ja: '司馬昭' }, title: { zh: '魏军参谋', ja: '魏軍の参謀' },
    phases: [{ hpPct: 1.0, skill: 'slow_aura', cd: 11, warnSec: 1.5, params: { count: 2, duration: 4 } }],
    lines: {
      intro: { zh: '街亭水源已断，蜀军何以持久！', ja: '街亭の水源は絶った！蜀軍に勝ち目はない！' },
      defeat: { zh: '先退回大营，父帅自有妙算！', ja: '本陣へ退く、父上の策が待っている！' },
    },
  },
  guohuai: {
    id: 'guohuai', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#3B5A9A', defeatAnim: 'retreat',
    name: { zh: '郭淮', ja: '郭淮' }, title: { zh: '雍州刺史', ja: '雍州刺史' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 12, warnSec: 1.5, params: { ratio: 0.1 } }],
    lines: {
      intro: { zh: '五丈原外稳守不出，看诸葛亮奈我何！', ja: '五丈原は堅守あるのみ！諸葛亮に何ができる！' },
      defeat: { zh: '守军后撤，交由仲达大人调度！', ja: '守備隊を下げ、仲達殿の指揮を仰ぐ！' },
    },
  },
  simayi_probe: {
    id: 'simayi_probe', isMidBoss: true, hpMult: 20, speed: 0.34, color: '#3A3550', defeatAnim: 'retreat',
    name: { zh: '司马懿', ja: '司馬懿' }, title: { zh: '魏军大都督', ja: '魏軍大都督' },
    retreatAtHpPct: 0.5,
    phases: [{ hpPct: 1.0, skill: 'root_all', cd: 14, warnSec: 1.5, params: { duration: 1.5 } }],
    lines: {
      intro: { zh: '且试探诸葛村夫之阵，虚实一探便知！', ja: '諸葛亮の陣、その虚実を探ってくれよう！' },
      defeat: { zh: '鸣金收兵，今日先到此为止！', ja: '鐘を鳴らせ、本日の探りはこれまでだ！' },
    },
  },

  // ==================== ODA MID-BOSSES ====================
  east_gate_guard: {
    id: 'east_gate_guard', isMidBoss: true, hpMult: 12, speed: 0.32, color: '#6A7F3A', defeatAnim: 'fall',
    name: { zh: '东门守将', ja: '東門の守将' }, title: { zh: '今川砦将', ja: '今川の砦将' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'zoku', count: 3 } }],
    lines: {
      intro: { zh: '织田的小鬼敢攻村木砦？给我放箭！', ja: '織田の小倅が村木砦を攻めるか！矢を射掛けよ！' },
      defeat: { zh: '砦门失守……快禀报冈部大人！', ja: '砦門が破られた……岡部殿に急報を！' },
    },
  },
  hayashi_michitomo: {
    id: 'hayashi_michitomo', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#7A5438', defeatAnim: 'fall',
    name: { zh: '林美作守', ja: '林美作守' }, title: { zh: '逆臣先锋', ja: '謀反の先鋒' },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 10, warnSec: 1.5, params: { count: 1, duration: 2 } }],
    lines: {
      intro: { zh: '傻瓜岂配做织田家督，识相的快快让位！', ja: 'うつけ者に家督は務まらぬ！大人しく退け！' },
      defeat: { zh: '哼……信行大人自有主力在后！', ja: 'くっ……信行様の本隊が後ろに控えておるぞ！' },
    },
  },
  hayashi_yashichiro: {
    id: 'hayashi_yashichiro', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#5A4A6A', defeatAnim: 'fall',
    name: { zh: '林弥七郎', ja: '林弥七郎' }, title: { zh: '岩仓弓手', ja: '岩倉の弓手' },
    phases: [{ hpPct: 1.0, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 1, duration: 2 } }],
    lines: {
      intro: { zh: '岩仓弓箭百步穿杨，休想近身！', ja: '岩倉の弓は百発百中！近づけると思うな！' },
      defeat: { zh: '可恶……雨势挡了箭路……', ja: 'おのれ……雨で矢筋が狂うとは……' },
    },
  },
  matsui_munenobu: {
    id: 'matsui_munenobu', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#6A7F3A', defeatAnim: 'fall',
    name: { zh: '松井宗信', ja: '松井宗信' }, title: { zh: '今川旗本', ja: '今川の旗本' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 12, warnSec: 1.5, params: { ratio: 0.1 } }],
    lines: {
      intro: { zh: '今川旗本在此护驾，织田匹夫受死！', ja: '今川の旗本がここを守る！織田の匹夫め！' },
      defeat: { zh: '义元公……快撤离田乐狭间……', ja: '義元公……どうか田楽狭間よりお逃げくだされ……' },
    },
  },
  adachi_rokubei: {
    id: 'adachi_rokubei', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#4B6A42', defeatAnim: 'fall',
    name: { zh: '足立六兵卫', ja: '足立六兵衛' }, title: { zh: '首取足立', ja: '首取り足立' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 10, warnSec: 1.5, params: { dist: 2 } }],
    lines: {
      intro: { zh: '首取足立来了！今天再添一颗织田将首！', ja: '首取り足立推参！織田の首をまた一つ頂こう！' },
      defeat: { zh: '森部河畔竟然藏着这等猛将……', ja: '森部の川辺にこれほどの猛者がいたとは……' },
    },
  },
  nagai_michitoshi: {
    id: 'nagai_michitoshi', isMidBoss: true, hpMult: 12, speed: 0.35, color: '#4B6A42', defeatAnim: 'retreat',
    name: { zh: '长井道利', ja: '長井道利' }, title: { zh: '稻叶山守将', ja: '稲葉山の守将' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 11, warnSec: 1.5, params: { type: 'shield', count: 3 } }],
    lines: {
      intro: { zh: '稻叶山固若金汤，岂容尔等攀城！', ja: '稲葉山は難攻不落！城壁を登らせるものか！' },
      defeat: { zh: '内城已被攻破……快退守本丸！', ja: '二の丸が落ちた……本丸へ退くぞ！' },
    },
  },
  yoshida_izumo: {
    id: 'yoshida_izumo', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#5A5040', defeatAnim: 'retreat',
    name: { zh: '吉田出云守', ja: '吉田出雲守' }, title: { zh: '箕作城代', ja: '箕作城代' },
    phases: [{ hpPct: 1.0, skill: 'stun_random', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2 } }],
    lines: {
      intro: { zh: '箕作城乃观音寺屏障，休想过去！', ja: '箕作城は観音寺の要！ここを通すわけにはいかぬ！' },
      defeat: { zh: '六角家的威名……竟在一夜倾覆……', ja: '六角家の威光が……一夜にして崩れるとは……' },
    },
  },
  yamazaki_yoshiie: {
    id: 'yamazaki_yoshiie', isMidBoss: true, hpMult: 12, speed: 0.40, color: '#465A7A', defeatAnim: 'retreat',
    name: { zh: '山崎吉家', ja: '山崎吉家' }, title: { zh: '朝仓追兵', ja: '朝倉の追撃将' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 9, warnSec: 1.5, params: { dist: 2 } }],
    lines: {
      intro: { zh: '织田信长已是瓮中之鳖，追上去拿下首级！', ja: '織田信長は袋の鼠だ！追撃して首を挙げよ！' },
      defeat: { zh: '殿后部队竟如此顽强……', ja: '殿軍がこれほどまでに粘るとは……' },
    },
  },
  isono_kazumasa: {
    id: 'isono_kazumasa', isMidBoss: true, hpMult: 12, speed: 0.42, color: '#3E5A8A', defeatAnim: 'retreat',
    name: { zh: '矶野员昌', ja: '磯野員昌' }, title: { zh: '十一段崩先锋', ja: '十一段崩しの先鋒' },
    phases: [{ hpPct: 1.0, skill: 'dash_forward', cd: 8, warnSec: 1.5, params: { dist: 3 } }],
    lines: {
      intro: { zh: '看我浅井军十一段突阵，踏平姊川！', ja: '浅井軍十一段崩しの突撃、姉川で受けてみよ！' },
      defeat: { zh: '侧翼竟然杀出德川援军……撤！', ja: '側面から徳川の援軍だと……退け！' },
    },
  },
  yamagata_masakage: {
    id: 'yamagata_masakage', isMidBoss: true, hpMult: 12, speed: 0.45, color: '#B02A2A', defeatAnim: 'fall',
    name: { zh: '山县昌景', ja: '山県昌景' }, title: { zh: '赤备笔头', ja: '赤備えの筆頭' },
    phases: [{ hpPct: 1.0, skill: 'speed_aura', cd: 9, warnSec: 1.5, params: { bonus: 0.35, duration: 4 } }],
    lines: {
      intro: { zh: '武田赤备突击！三方原上碾碎织田德川联军！', ja: '武田赤備え突撃！三方ヶ原で蹴散らしてくれる！' },
      defeat: { zh: '暂时收拢赤备，主公的大旗就在前方！', ja: '一旦赤備えを立て直す、御屋形様の本隊が続く！' },
    },
  },
  azai_hisamasa: {
    id: 'azai_hisamasa', isMidBoss: true, hpMult: 12, speed: 0.32, color: '#3E5A8A', defeatAnim: 'fall',
    name: { zh: '浅井久政', ja: '浅井久政' }, title: { zh: '小谷老主', ja: '小谷の老主' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 12, warnSec: 1.5, params: { type: 'shield', count: 4 } }],
    lines: {
      intro: { zh: '小谷山城乃浅井世代基业，死守到底！', ja: '小谷城は浅井代々の居城！一歩も引かぬぞ！' },
      defeat: { zh: '长政……阿市……浅井家就到此为止了……', ja: '長政……お市……浅井家もこれまでか……' },
    },
  },
  saito_tomonobu: {
    id: 'saito_tomonobu', isMidBoss: true, hpMult: 12, speed: 0.38, color: '#2F4F7A', defeatAnim: 'retreat',
    name: { zh: '斋藤朝信', ja: '斎藤朝信' }, title: { zh: '越后之钟馗', ja: '越後の鍾馗' },
    phases: [{ hpPct: 1.0, skill: 'stun_nearest', cd: 9, warnSec: 1.5, params: { count: 2, duration: 2.5 } }],
    lines: {
      intro: { zh: '越后之钟馗在此，手取川岂容织田军渡河！', ja: '越後の鍾馗ここにあり！手取川は渡させぬ！' },
      defeat: { zh: '河水暴涨，越后军势不可挡！', ja: '川は増水し、越後の勢いは止められぬぞ！' },
    },
  },
  nomi_munekatsu: {
    id: 'nomi_munekatsu', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#2B4F8C', defeatAnim: 'retreat',
    name: { zh: '乃美宗胜', ja: '乃美宗勝' }, title: { zh: '小早川水军', ja: '小早川水軍' },
    phases: [{ hpPct: 1.0, skill: 'ignite_tiles', cd: 10, warnSec: 1.5, params: { count: 2 } }],
    lines: {
      intro: { zh: '木津川口风高浪急，焙烙火矢齐发！', ja: '木津川口の波濤を越え、焙烙火矢を放て！' },
      defeat: { zh: '那是……铁甲船？！火焰竟烧不穿！', ja: 'あれは……鉄甲船だと！？火が通らぬとは！' },
    },
  },
  nishina_morinobu: {
    id: 'nishina_morinobu', isMidBoss: true, hpMult: 12, speed: 0.36, color: '#B02A2A', defeatAnim: 'fall',
    name: { zh: '仁科盛信', ja: '仁科盛信' }, title: { zh: '高远城主', ja: '高遠城主' },
    phases: [{ hpPct: 1.0, skill: 'shield_self', cd: 11, warnSec: 1.5, params: { ratio: 0.12 } }],
    lines: {
      intro: { zh: '高远城虽小，武田血脉绝不屈膝！', ja: '高遠城は小さくとも、武田の誇りは屈さぬ！' },
      defeat: { zh: '武田二十四将之名，绝不蒙羞……', ja: '武田の名折れにはせぬ……さらばだ！' },
    },
  },
  akechi_hidemitsu: {
    id: 'akechi_hidemitsu', isMidBoss: true, hpMult: 12, speed: 0.40, color: '#4A6FA5', defeatAnim: 'retreat',
    name: { zh: '明智秀满', ja: '明智秀満' }, title: { zh: '左马助先锋', ja: '明智左馬助' },
    phases: [{ hpPct: 1.0, skill: 'summon', cd: 10, warnSec: 1.5, params: { type: 'crossbow', count: 4 } }],
    lines: {
      intro: { zh: '敌在本能寺！铁炮队围住寺院大门！', ja: '敵は本能寺にあり！鉄砲隊、門を包囲せよ！' },
      defeat: { zh: '信长竟还如此顽强……后队压上！', ja: '信長め、まだ抗うか……後詰を進めよ！' },
    },
  },
  saito_toshimitsu: {
    id: 'saito_toshimitsu', isMidBoss: true, hpMult: 15, speed: 0.38, color: '#4A6FA5', defeatAnim: 'retreat',
    name: { zh: '斋藤利三', ja: '斎藤利三' }, title: { zh: '明智家老', ja: '明智家老' },
    phases: [{ hpPct: 1.0, skill: 'ignite_tiles', cd: 9, warnSec: 1.5, params: { count: 2 } }],
    lines: {
      intro: { zh: '纵火烧寺！绝不能让信长突围！', ja: '寺に火を放て！信長を一歩も外へ出すな！' },
      defeat: { zh: '日向守大人，前军受阻，速做决断！', ja: '日向守様、先鋒が押し戻されました！' },
    },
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
    id: 'zhanghe_changban', hpMult: 30, speed: 0.40, color: '#3B5A9A', defeatAnim: 'retreat',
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
