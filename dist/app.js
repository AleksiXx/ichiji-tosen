(function() {
"use strict";

// === src/data/i18n.js ===
// Complete Simplified Chinese (zh) & Japanese (ja) localization tableconst I18N = {
  zh: {
    gameTitle: '一字當千',
    subtitle: '三国 × 战国 拼字塔防',
    nav: {
      formation: '编队',
      armory: '武库',
      campaign: '战役',
      codex: '图鉴',
      settings: '设置',
    },
    menu: {
      sortie: '出征',
      resumeBattle: '继续上次战斗',
      resumeDesc: '{map} · 第 {wave} 波 · {mode}',
      discardBattle: '放弃进度',
      achievements: '成就',
      endless: '无尽',
      training: '练兵场',
      endlessLocked: '通关全部6张主线地图后解锁',
      iron: '精铁',
      fragments: '碎片',
      sgBanner: '三国',
      skBanner: '战国',
    },
    mode: {
      story: '故事模式',
      campaign: '战役',
      endless: '无尽模式',
      training: '练兵场',
    },
    diff: {
      normal: '普通',
      hard: '困难',
      shura: '修罗',
      short: { normal: '普', hard: '困', shura: '修' },
    },
    troop: {
      blade: '刀',
      spear: '槍',
      bow: '弓',
      cannon: '砲',
      bladeName: '刀兵',
      spearName: '枪兵',
      bowName: '弓兵',
      cannonName: '炮兵',
    },
    battle: {
      wave: '第 {cur} / {max} 波',
      waveEndless: '第 {cur} 波',
      prepTimer: '准备 {sec}秒',
      recruit: '募兵',
      freeCost: '免费',
      autoRecruit: '自动募兵',
      autoRecruitOn: '自动:开',
      autoMerge: '自动合成',
      autoMergeShort: '合',
      autoMergeOn: '全场自动合成：开启',
      autoMergeOff: '全场自动合成：关闭',
      startWave: '出阵',
      sellHint: '出售 +{val}糧',
      sellBtn: '卖出 (+{val})',
      placeFence: '放栅栏 ({left})',
      fenceLabel: '马防栅',
      hoeBtn: '{count}',
      hoeBuyBtn: '{cost}糧',
      hoeWaveReward: '开荒补给：获得 1 把锄头！',
      hoeAllReclaimed: '全图土地已开垦',
      landLocked: '荒地未开垦，请先用锄头挖开',
      nextTile: '下一字',
      pause: '暂停',
      resume: '继续',
      saveExit: '保存并退出',
      restart: '重新开始',
      autoUlt: '大招自动',
      manualUlt: '大招手动',
      releaseUlt: '释放终结技',
      ultReady: '就绪',
      pausedTitle: '军议暂停',
      pausedNote: '战斗进度已自动保存，关闭页面下次也可继续。',
      tutorialTitle: '新手指引',
      tutorialBody: '募兵抽字，拖到亮框可放置格（暗色锁格可用锄头开垦）。刀槍弓砲会自动攻击；把武将名按顺序横排或竖排相邻，就能拼出武将。点字块可查看详情或切换重叠拼法，单字拖到已成将身上可喂字升级！',
      tutorialOk: '领命出阵',
      kitTitle: '锦囊妙计（三选一）',
      kitPickTitle: '选择一字放入备用栏',
      kitReroll: '刷新一次 ({cost}糧 · 剩{left})',
      prepReroll: '整备换字 {cost}糧',
      prepSwap: '整备换兵 {cost}糧',
      rarityCommon: '凡',
      rarityRare: '良',
      rarityEpic: '绝',
      victory: '大勝',
      defeat: '敗',
      victorySub: '敌军溃退，天下归心',
      defeatSub: '主公败退，整军再战',
      firstClearFamed: '首通赏赐：自选一把名器',
      pickFamedBtn: '择取此器',
      drops: '战利品',
      newUnlocks: '新解锁',
      newAchievements: '达成成就',
      backToMap: '返回战役',
      backToMenu: '返回主界面',
      wuchaoHp: '乌巢粮仓',
      wuchaoBurnt: '乌巢已焚！军粮恢复正常，敌军减速',
      seWind: '东南风起！火攻伤害翻倍并蔓延',
      heavyRain: '豪雨倾盆！弓射程 −1，信长攻击 +30%',
      morningMist: '晨雾弥漫！全军射程 −1',
      kobayakawa: '小早川倒戈！寝返冲锋！',
      fogWarn: '妖雾笼罩！',
      bossIncoming: '强敌降临',
      eliteIncoming: '敌将现身',
      feedHint: '拖到已成将上可喂字升级',
      canFormLabel: '可合成武将',
      mergeHint: '同字合成',
      benchFull: '备用栏已满',
      noFood: '军粮不足',
      levelWord: '升',
      maxLevel: '極',
      statsAtk: '攻击',
      statsRange: '射程',
      statsSpeed: '攻速',
      statsExp: '经验',
      statsPassive: '被动',
      statsUlt: '终结技',
      statsWeapon: '武器',
      statsBonds: '相关羁绊',
      unequipped: '未装备',
      exclusiveActive: '专属共鸣',
      heritageActive: '传承生效中',
      switchSpell: '切换拼法',
      trainingWavePick: '选择练习波次 (1-20)',
    },
    formation: {
      title: '出阵编队',
      slots: '已选出阵 ({cur}/8 组)',
      available: '已解锁武将组（点选上阵或卸下）',
      previewBonds: '当前编队可触发羁绊',
      equipWeapon: '装备武器',
      mainTag: '将军',
      juniorTag: '偏将',
      need8Hint: '最多出阵 8 组，只抽取所选武将的字。',
    },
    armory: {
      title: '神兵武库',
      tabWeapons: '兵器库',
      tabFragments: '名器碎片',
      tabSkins: '字块外观',
      filterAll: '全部',
      filterIron: '铁器',
      filterFine: '精良',
      filterFamed: '名器',
      enhance: '强化 (+{cost}精铁)',
      maxed: '已达上限 (+5)',
      dismantle: '分解 (+{val}精铁)',
      equipTo: '装备给：',
      unequip: '卸下',
      targetLabel: '碎片定向目标',
      targetHint: '通关 Boss 掉落的碎片将优先计入指定名器',
      craftFamed: '铸造名器 (30/30)',
      owned: '已拥有',
      lockedMap: '需先通关对应地图',
      skinActive: '使用中',
      skinUse: '换装',
      skinLocked: '困难或修罗通关对应地图解锁',
      exclusiveLabel: '专属加成',
      exclusiveOwner: '专属武将：{name}',
      exclusiveActive: '已激活',
      historyLabel: '名器典故',
      classOnly: '仅限{cls}装备',
      affix: {
        crit: '暴击率 +10%',
        spd: '攻速 +15%',
        range: '射程 +0.5',
      },
      quality: {
        iron: '铁器',
        fine: '精良',
        famed: '名器',
      },
    },
    weaponClass: {
      blade: '刀将',
      spear: '枪将',
      bow: '弓将',
      cannon: '炮将',
      bladeWeapon: '刀类',
      spearWeapon: '枪类',
      bowWeapon: '弓类',
      cannonWeapon: '炮类',
    },
    campaign: {
      title: '天下大势',
      sgLine: '三国风云',
      skLine: '战国群雄',
      hiddenMap: '隐藏关：乱世交汇',
      unlockHint: '通关前置关卡解锁',
      mapFeature: '战场特色',
      mapProtect: '守护目标',
      mapMidBoss: '第10波 小Boss',
      mapBoss: '第20波 大Boss',
      mapFamed: '本图名器',
      selectDiff: '选择难度',
      startSortie: '点将出征',
      bestRecord: '最高记录：{diff} · {stars}★',
      endlessTitle: '无尽征途',
      endlessBest: '最高坚持：第 {wave} 波',
      trainingTitle: '练兵演武',
      trainingDesc: '自由选图与波次，募兵免费，不掉血、不计掉落，专心演练阵法。',
      storyTab: '故事',
      campaignTab: '战役',
      endlessTab: '无尽',
      trainingTab: '练兵',
    },
    story: {
      shuLine: '蜀国线',
      odaLine: '织田线',
      wavesCount: '{n} 波',
      guestLabel: '客将',
      lockedHint: '通关前一章解锁',
      firstClearReward: '首通奖励：精铁 +{iron} · 碎片 +{frag}',
      famedPickBonus: ' · 名器自选×1',
      ifClearedBadge: 'IF达成',
      mandatoryLossTag: '必败剧情',
      skipDialogue: '跳过',
      nextDialogue: '继续',
      replayDialogue: '剧情回看',
      replayNoUnlocked: '尚未解锁任何故事章节，先去挑战故事模式吧！',
      siegeGateHp: '城门',
      siegeGateVulnerable: '可攻城',
      convoyHp: '车队',
      lampProgress: '七星灯 {n}/7',
      escapeProgress: '后路 {n}/8',
      tempTileLabel: '临时格',
      bossIntroToggle: 'Boss登场演出',
      bossRetreat: '败走',
      bossFall: '落旗',
      ifEndingTitle: 'IF结局达成：{title}',
      ifRewardNote: '获得称号「{title}」与特殊立绘！',
    },
    codex: {
      title: '群英图鉴',
      tabGenerals: '武将',
      tabBonds: '羁绊 (21)',
      tabEnemies: '敌军与Boss',
      tabFamed: '名器 (18)',
      tabStory: '剧情回看',
      unseen: '尚未遭遇，在战斗中拼出或击败后解锁。',
      glyphLabel: '棋盘字形：',
      crossEraTag: '跨时代羁绊（乱世/无尽）',
    },
    achievements: {
      title: '战功成就',
      claimed: '已领取',
      progress: '进度：{cur}/{total}',
    },
    settings: {
      title: '军帐设置',
      language: '界面语言',
      vfx: '特效强度',
      vfxLow: '低',
      vfxMed: '中',
      vfxHigh: '高',
      grid: '棋盘网格线',
      gridStd: '标准',
      gridClear: '清晰',
      ultMode: '终结技释放',
      ultAuto: '自动',
      ultManual: '手动',
      bgm: '背景音乐',
      sfx: '战斗音效',
      shake: '震屏效果',
      on: '开启',
      off: '关闭',
      saveSection: '存档管理',
      exportSave: '导出存档',
      importSave: '导入存档',
      clearSave: '清空全部存档',
      clearConfirm: '确定要清空全部进度（包含已解锁武将、名器、存档）吗？此操作不可撤销！',
      saveSuccess: '已保存！',
      importSuccess: '存档导入成功！',
      importFail: '存档格式无效。',
      copied: '存档文本已复制到剪贴板',
    },
    generals: {
      liubei: { name: '刘备', bio: '仁德之主，以双股剑号令三军，桃园一诺永世不移。', passive: '相邻其他武将攻击 +15%', ultName: '桃園誓', ultDesc: '全军攻速 +50%，持续 6 秒（名器：9 秒且全军攻击 +20%）' },
      guanyu: { name: '关羽', bio: '美髯公威震华夏，青龙偃月刀下不留敌酋。', passive: '对 Boss 伤害 ×1.3', ultName: '青龍斬', ultDesc: '以敌最密处半径 2.2 格内造成 8 倍攻击伤害（名器：半径翻倍为 4.4 格）' },
      zhangfei: { name: '张飞', bio: '万夫不当之勇，当阳桥头一声断喝震慑千军。', passive: '每次攻击攻速 +5%（最多 +50%，2 秒未攻清零）', ultName: '當陽喝', ultDesc: '敌最密处半径 3 格眩晕 2 秒并造成 2 倍攻击伤害（名器：眩晕 +1 秒）' },
      zhaoyun: { name: '赵云', bio: '一身是胆的白马银枪，长坂坡七进七出救主于危难。', passive: '主公剩 1 血时伤害 ×2', ultName: '七進出', ultDesc: '每条路白龙残影往返突刺 1 次，经过造成 3 倍伤害（名器：多往返 1 次）' },
      huangzhong: { name: '黄忠', bio: '老当益壮的神射手，百步穿杨定鼎定军山。', passive: '在场每过一波攻击 +3%', ultName: '穿楊', ultDesc: '对当前血最高敌人造成 15 倍攻击伤害并定格 0.5 秒（名器：同时射穿前两名）' },
      zhugeliang: { name: '诸葛亮', bio: '卧龙先生羽扇纶巾，运筹帷幄而借东风破敌。', passive: '在场时募兵按钮预显示下一字', ultName: '借東風', ultDesc: '全场敌人灼烧 4 秒，每秒 1.5 倍攻击（名器：伤害 +30%，持续 6 秒）' },
      machao: { name: '马超', bio: '西凉锦马超，铁骑奔腾无视敌阵盾牌。', passive: '普攻无视盾兵格挡', ultName: '西涼突騎', ultDesc: '白马骑兵从主公端冲向出生点，经过造成 6 倍伤害（名器：附带击退 1 格）' },
      zhouyu: { name: '周瑜', bio: '曲有误周郎顾，谈笑间赤壁火海连天。', passive: '普攻附带灼烧 3 秒（每秒本次伤害 30%）', ultName: '業火', ultDesc: '敌最密处路段起火 5 格持续 5 秒，每秒 2 倍伤害（名器：7 格 7 秒）' },
      simayi: { name: '司马懿', bio: '冢虎隐忍老谋深算，狼顾之相令全军凝滞。', passive: '在场每过一波攻击 +4%', ultName: '狼顧', ultDesc: '全场定身 3 秒（名器：4.5 秒，期间敌人受伤 +20%）' },
      nobunaga: { name: '织田信长', bio: '第六天魔王革新铁炮战法，三段齐射焚尽旧时代。', passive: '每击杀 1 敌攻击 +1%（最多 +50%）', ultName: '三段撃', ultDesc: '每 0.45 秒全场齐射 1 次共 3 轮，每轮 3 倍伤害（名器：4 轮）' },
      shingen: { name: '武田信玄', bio: '甲斐之虎旗帜如林，风林火山随战局流转。', passive: '风林火山按波轮换：攻速+30%/射程+1/攻击+30%/防首漏', ultName: '騎馬軍', ultDesc: '全场敌人受 5 倍攻击伤害并击退 1.2 格（名器：伤害×1.4，击退 1.8 格）' },
      kenshin: { name: '上杉谦信', bio: '越后军神披毘字旗，车悬之阵寒光凛冽。', passive: '暴击率 +20%', ultName: '車懸陣', ultDesc: '敌最密处半径 2.5 格旋转斩 5 次，每次 2 倍伤害并减速 30%（名器：7 次，减速 50%）' },
      yukimura: { name: '真田幸村', bio: '日本第一兵披挂赤备，敌人越近主公战意越炽。', passive: '敌人已走路程越远伤害越高（最多 +60%）', ultName: '赤備突撃', ultDesc: '对最强敌人造成 12 倍攻击伤害（名器：同时打击最强的两个）' },
      masamune: { name: '伊达政宗', bio: '奥州独眼龙持双枪纵横，龙雷链击如疾风骤雨。', passive: '连攻同一目标每次 +10%（最多 +80%）且不换目标', ultName: '龍雷', ultDesc: '闪电连锁跳 6 次，首跳 5 倍后每跳 ×0.9（名器：连锁 9 次）' },
      tadakatsu: { name: '本多忠胜', bio: '东国无双身经百战未尝负伤，名枪蜻蛉切所向披靡。', passive: '所占格子免疫落雷、定字与妖雾', ultName: '蜻蛉切', ultDesc: '整行或整列 6 倍伤害并斩杀 15% 以下非 Boss（名器：斩杀线 25%）' },
      hideyoshi: { name: '丰臣秀吉', bio: '墨俣一夜筑城立奇功，巧取军粮稳固后方。', passive: '每波结束额外获得 3 军粮', ultName: '一夜城', ultDesc: '每条路最前敌人前筑墙挡敌 4 秒（名器：6 秒且撞墙每秒受 1 倍伤害）' },
      ieyasu: { name: '德川家康', bio: '隐忍待时而成大器，葵纹铁壁守护本阵。', passive: '主公掉过血后全军攻击 +10%', ultName: '鐵壁', ultDesc: '主公获得护盾挡下本波下 1 次漏敌（名器：挡 2 次）' },
      yoshihiro: { name: '岛津义弘', bio: '鬼石曼子善用钓野伏，聚敌歼灭震慑敌胆。', passive: '击杀时吓退 1.2 格内敌人 0.5 格并减速 40%', ultName: '釣野伏', ultDesc: '聚拢 2.5 格内同路敌人后齐射造成 6 倍伤害（名器：伤害 ×2）' },
      liufeng: { name: '刘封', bio: '刘备义子随军征战，勤恳筹粮补给前线。', passive: '每次击杀额外 +1 军粮', ultName: '弱·桃園誓', ultDesc: '5 级解锁弱化版终结技' },
      guanping: { name: '关平', bio: '关羽长子稳重勇毅，刀法承自青龙余威。', passive: '每第 5 击横扫周围 1.6 格造成 1 倍伤害', ultName: '弱·青龍斬', ultDesc: '5 级解锁弱化版终结技' },
      zhangbao: { name: '张苞', bio: '张飞之子继承蛇矛神威，怒吼亦能震晕敌军。', passive: '每次命中 12% 概率眩晕 1 秒', ultName: '弱·當陽喝', ultDesc: '5 级解锁弱化版终结技' },
      zhaoguang: { name: '赵广', bio: '赵云次子枪法沉稳，刺击附带寒霜减速。', passive: '命中使敌人减速 30%，持续 1.5 秒', ultName: '弱·七進出', ultDesc: '5 级解锁弱化版终结技' },
      huangxu: { name: '黄叙', bio: '黄忠之子目光如炬，远距狙射尤为致命。', passive: '目标距离超过 2.5 格时伤害 +20%', ultName: '弱·穿楊', ultDesc: '5 级解锁弱化版终结技' },
      zhugezhan: { name: '诸葛瞻', bio: '诸葛亮之子饱读兵书，借火攻余韵克敌。', passive: '普攻附带灼烧 3 秒（每秒本次伤害 30%）', ultName: '弱·借東風', ultDesc: '5 级解锁弱化版终结技' },
      madai: { name: '马岱', bio: '马超从弟机警果敢，专斩敌方强将。', passive: '对精英和 Boss 伤害 +20%', ultName: '弱·西涼突騎', ultDesc: '5 级解锁弱化版终结技' },
      huanggai: { name: '黄盖', bio: '东吴老将忠烈无双，火攻之中鞭影如龙。', passive: '对正在灼烧的敌人伤害 +30%', ultName: '弱·業火', ultDesc: '5 级解锁弱化版终结技' },
      dengai: { name: '邓艾', bio: '奇袭高手善观地形，长枪探刺射程远超常人。', passive: '射程 +1（射程 3 格）', ultName: '弱·狼顧', ultDesc: '5 级解锁弱化版终结技' },
      nobutada: { name: '织田信忠', bio: '信长嫡子沉稳继志，短炮轰击范围更广。', passive: '炮击爆炸半径增至 1.5 格', ultName: '弱·三段撃', ultDesc: '5 级解锁弱化版终结技' },
      masakage: { name: '山县昌景', bio: '武田赤备勇猛先锋，长枪突刺可击退敌军。', passive: '命中击退敌人 0.25 格', ultName: '弱·騎馬軍', ultDesc: '5 级解锁弱化版终结技' },
      kagekatsu: { name: '上杉景胜', bio: '谦信养子寡言刚毅，刀锋凌厉暴击频出。', passive: '暴击率 +10%', ultName: '弱·車懸陣', ultDesc: '5 级解锁弱化版终结技' },
      nobuyuki: { name: '真田信之', bio: '幸村之兄顾全大局，危急时刻箭如雨下。', passive: '主公掉过血后攻速 +30%', ultName: '弱·赤備突撃', ultDesc: '5 级解锁弱化版终结技' },
      kagetsuna: { name: '片仓景纲', bio: '政宗股肱良臣，运筹帷幄助友军屡出奇击。', passive: '相邻武将暴击率 +10%', ultName: '弱·龍雷', ultDesc: '5 级解锁弱化版终结技' },
      tadamasa: { name: '本多忠政', bio: '忠胜嫡子刚猛朴实，长枪一刺粉碎敌盾。', passive: '命中清空目标格挡层数和护盾', ultName: '弱·蜻蛉切', ultDesc: '5 级解锁弱化版终结技' },
      kiyomasa: { name: '加藤清正', bio: '秀吉麾下名将，片镰长枪专克敌方骑兵。', passive: '对骑兵伤害 +30%', ultName: '弱·一夜城', ultDesc: '5 级解锁弱化版终结技' },
      naomasa: { name: '井伊直政', bio: '德川赤鬼锐不可当，迎敌首击势如破竹。', passive: '对每个敌人的第一击伤害 ×2', ultName: '弱·鐵壁', ultDesc: '5 级解锁弱化版终结技' },
      toyohisa: { name: '岛津丰久', bio: '岛津猛将舍生忘死，绝境之中火力倍增。', passive: '主公剩 1 血时攻速 +100%', ultName: '弱·釣野伏', ultDesc: '5 级解锁弱化版终结技' },
      weiyan: { name: '魏延', bio: '蜀汉猛将勇猛善战，奇兵突袭敌军后阵。', passive: '对落单敌人伤害 +30%', ultName: '子午奇兵', ultDesc: '突入敌队末尾连斩' },
      jiangwei: { name: '姜维', bio: '天水麒麟儿继承卧龙遗志，九伐中原。', passive: '场上有诸葛亮时攻击 +20%', ultName: '九伐', ultDesc: '连续 9 次突刺，逐次增伤' },
      pangtong: { name: '庞统', bio: '凤雏先生巧施连环之计，聚敌而歼。', passive: '敌人聚集时伤害 +25%', ultName: '連環計', ultDesc: '5 名敌人锁链分担伤害 6 秒' },
      katsuie: { name: '柴田胜家', bio: '鬼柴田勇冠三军，破釜沉舟冲阵退敌。', passive: '主公掉血后攻击 +30%', ultName: '破瓶突撃', ultDesc: '冲锋击退一整段路' },
      toshiie: { name: '前田利家', bio: '枪之又左忠勇无双，专挑敌将刺杀。', passive: '对敌将与 Boss 伤害 +25%', ultName: '槍之又左', ultDesc: '单体高伤连刺' },
      nagahide: { name: '丹羽长秀', bio: '米五郎左稳重善守，军需后勤无虞。', passive: '路障和城墙耐久 +50%', ultName: '米五郎左', ultDesc: '军粮 +30，解除全军停手状态' },
      ranmaru: { name: '森兰丸', bio: '信长近侍少年英才，誓死守卫本能寺。', passive: '与信长相邻时攻速 +25%', ultName: '無', ultDesc: '低级近战辅助' },
      zhangliao: { name: '张辽', bio: '威震逍遥津的名将，白马之围暂助关羽。', passive: '对敌将与 Boss 伤害 +20%', ultName: '突陣', ultDesc: '蓝色枪风冲退一段路' },
      yoshitaka: { name: '九鬼嘉隆', bio: '统领铁甲大船的水军名将。', passive: '水上地图攻击 +25%', ultName: '大筒斉射', ultDesc: '船炮水柱轰击一段路' },
      kazumasu: { name: '泷川一益', bio: '织田四天王之一，善使火绳狙击。', passive: '对残血敌人伤害 +30%', ultName: '狙撃', ultDesc: '火绳细线重创一名敌将' },
    },
    bonds: {
      taoyuan: { name: '桃园结义', effect: '全军攻击 +28%，攻速 +15%', story: '桃花盛开的园中，三人焚香结拜：不求同年同月同日生，但愿同年同月同日死。' },
      five_tigers: { name: '五虎上将', effect: '五虎成员终结技冷却 −2 秒', story: '刘备称汉中王，拜关张赵马黄为五虎大将，威震天下。' },
      fish_water: { name: '君臣鱼水', effect: '募兵费用 −2', story: '三顾茅庐后，刘备说：孤之有孔明，犹鱼之有水也。' },
      changban: { name: '长坂雄风', effect: '赵云对眩晕敌人 +50%', story: '长坂坡上，赵云怀抱阿斗杀出重围，张飞据水断桥，一喝退兵。' },
      kurouji: { name: '苦肉计', effect: '周瑜业火伤害 +50%', story: '黄盖甘受杖责诈降曹营，为赤壁火攻铺下引线。' },
      wolong_zhonghu: { name: '卧龙冢虎', effect: '两人终结技冷却 −3 秒', story: '五丈原上星落，司马懿视其营垒叹曰：天下奇才也。' },
      tiger_sons: { name: '虎父无犬子', effect: '两人攻速 +28%', story: '关平与张苞继承父辈武勇，并肩征战，不负家声。' },
      kawanakajima: { name: '川中岛', effect: '两人攻速 +40%', story: '雾中谦信单骑闯入本阵，信玄以军配团扇挡下三刀。' },
      east_west: { name: '东西名将', effect: '两人终结技伤害 +30%', story: '东有本多忠胜，西有真田幸村，两人皆被誉为天下无双。' },
      entrust: { name: '托孤之义', effect: '主公剩 1 血时两人冷却减半', story: '传说幸村临终前把子女托付给伊达家，政宗之臣暗中收留。' },
      demon_tiger: { name: '魔王与猛虎', effect: '信长伤害 +50%，信玄攻速 −15%', story: '信玄来信自称天台座主，信长回书署名第六天魔王。' },
      three_unifiers: { name: '三英杰', effect: '全军攻击 +28%，攻速 +15%', story: '信长舂米，秀吉和面，家康坐享天下饼。' },
      sacrifice_rear: { name: '舍身断后', effect: '主公首次受致命伤时保留 1 血', story: '关原退却，丰久率死士断后，以命换得义弘生还萨摩。' },
      sanada_brothers: { name: '真田兄弟', effect: '主公血量 +1（每局一次）', story: '犬伏之别，兄信之归东军，弟幸村投西军，只为保全真田家。' },
      young_lords: { name: '少主出阵', effect: '低级武将攻击 +32%', story: '少主们第一次披甲上阵，旗下老将们暗暗点头。' },
      zhong_banner: { name: '忠字旗', effect: '主公血量 +1（每局一次）', story: '三面忠字大旗同时竖起，阵中将士齐声呐喊。' },
      xin_banner: { name: '信字旗', effect: '全军攻速 +22%', story: '人无信不立，三面信字旗下，军令如山。' },
      wushen: { name: '武神', effect: '关羽、谦信对 Boss 伤害 +25%', story: '武圣与军神隔着千年相视一笑，刀光同指敌酋。' },
      bingfa: { name: '兵法', effect: '信玄终结技后 5 秒风林火山全开', story: '八阵图与风林火山相互印证，两位兵法家论道至天明。' },
      danqi: { name: '单骑突阵', effect: '一人放终结技，另一人 0.5 秒后追击 50% 威力', story: '白龙与赤备并辔而驰，敌阵如纸。' },
      guishen: { name: '鬼神', effect: '眩晕加 1 秒，忠胜斩杀眩晕中 <20% 非 Boss', story: '一喝一枪，猛将之间无需多言。' },
    },
    maps: {
      '01_kokin': { name: '黄巾', shape: 'S 形古道', feature: '妖雾：每 16 秒随机遮蔽 2 个字块 6 秒，期间停手', enemyName: '黄巾', eliteName: '黄巾渠帅', protectName: '汉室百姓', protectDesc: '黄巾起义烽火四起，守卫乡里黎民百姓。' },
      '02_kanto': { name: '官渡', shape: '双路合流', feature: '缺粮：击杀军粮减半，烧毁乌巢(900血)后恢复并使敌军减速', enemyName: '袁军', eliteName: '袁军大将', protectName: '汉献帝', protectDesc: '袁绍大军南下，拱卫许都天子以定中原大局。' },
      '03_sekiheki': { name: '赤壁', shape: '连环战船', feature: '东南风：每 30 秒后 8 秒起风，火攻翻倍并向周围蔓延', enemyName: '曹军', eliteName: '虎豹骑', protectName: '幼主阿斗', protectDesc: '长坂坡突围之后，背水一战护佑幼主渡江南下。' },
      '04_okehazama': { name: '桶狭间', shape: '狭窄山谷', feature: '豪雨：每 30 秒前 15 秒下雨，弓射程 −1，信长攻击 +30%', enemyName: '今川军', eliteName: '今川旗本', protectName: '清洲本阵', protectDesc: '今川义元大军压境，死守织田家尾张清洲本阵。' },
      '05_nagashino': { name: '长篠', shape: '三线冲锋', feature: '马防栅：每波可在路格放置最多 3 道木栅栏阻敌', enemyName: '武田军', eliteName: '武田赤备', protectName: '长篠孤城', protectDesc: '武田铁骑重兵合围，驰援死守奥平氏长篠城。' },
      '06_sekigahara': { name: '关原', shape: '两面夹击', feature: '晨雾开波 10 秒全员射程 −1；第 6 波小早川倒戈反冲', enemyName: '西军', eliteName: '西军猛将', protectName: '关原本阵', protectDesc: '天下分目决战开启，寸步不让守卫桃配山本阵。' },
      '07_ranse': { name: '乱世交汇', shape: '时空交错', feature: '三国与战国混战，跨时代羁绊于此激活', enemyName: '乱军', eliteName: '乱世魔将', protectName: '乱世苍生', protectDesc: '三国与战国时空交错，守护天下苍生免遭涂炭。' },
      '08_siege': { name: '攻城', shape: '回字坚城', feature: '每 5 波城门可被攻击，打破城门方为大胜', enemyName: '守军', eliteName: '城门守将', protectName: '本阵', protectDesc: '攻破敌军坚城门阙。' },
      '09_escort': { name: '护送', shape: '长折险道', feature: '车队沿路移动，敌人靠近车队会造成伤害', enemyName: '追兵', eliteName: '追击猛将', protectName: '护送车队', protectDesc: '护送车队安全抵达终点。' },
      '10_shu_mountain': { name: '蜀道险隘', shape: '盘山栈道', feature: '山险林密，依仗地势阻击来敌', enemyName: '敌军', eliteName: '敌方猛将', protectName: '蜀汉中军', protectDesc: '凭险据守栈道关隘，护卫蜀汉中军。' },
      '11_shu_wuzhang': { name: '五丈秋原', shape: '双道合营', feature: '秋风肃杀，双路齐进汇于中军大营', enemyName: '魏军', eliteName: '魏军大将', protectName: '蜀汉大营', protectDesc: '稳守五丈原大营，抗击魏军来袭。' },
      '12_jp_castle': { name: '山城天守', shape: '石垣曲轮', feature: '攻克山城外廓与大手门', enemyName: '守军', eliteName: '城代猛将', protectName: '织田前阵', protectDesc: '强攻敌军山城要塞，夺取天守本丸。' },
      '13_jp_honnoji': { name: '本能古刹', shape: '回廊夜战', feature: '星夜火起，死守佛殿回廊', enemyName: '叛军', eliteName: '叛军大将', protectName: '本能寺', protectDesc: '于火光冲天之中护卫织田信长本阵。' },
      '14_jp_river': { name: '急流浅滩', shape: '渡河险道', feature: '川流湍急，扼守渡口木桥', enemyName: '联军', eliteName: '联军猛将', protectName: '织田本阵', protectDesc: '列阵河畔阻击敌军强渡。' },
      '15_jp_retreat': { name: '密林退路', shape: '杉林山道', feature: '掩护本阵沿林间山道突围撤退', enemyName: '追兵', eliteName: '追击精锐', protectName: '殿后军列', protectDesc: '死战断后，护送织田军撤离险境。' },
    },
    bosses: {
      chengyuanzhi_c: { name: '程远志', title: '黄巾先锋', skill: '号令贼众：召唤 2 名黄巾兵突击', quote: '苍天已死，休想拦我先锋！' },
      chunyuqiong: { name: '淳于琼', title: '乌巢守将', skill: '醉酒披甲：自带 6 层格挡并强化防御', quote: '乌巢粮草在此，谁敢近前！' },
      zhangyun: { name: '张允', title: '水军副将', skill: '连舟列阵：自带 25% 护盾并召唤援兵', quote: '荆州水师在此，岂容江东渡江！' },
      matsui_munenobu: { name: '松井宗信', title: '今川先锋', skill: '重甲突进：自带 5 层格挡并疾行前冲', quote: '让尾张乡巴佬见识东海精锐！' },
      naito_masatoyo: { name: '内藤昌丰', title: '武田四名臣', skill: '赤备突击：高速突进并击晕近身守将', quote: '甲斐精锐，随我踏平马防栅！' },
      shimazu_guard: { name: '岛津丰久·影', title: '萨摩死士', skill: '舍身一击：8 层格挡并震慑前方守将', quote: '退后者斩，唯进无退！' },
      huaxiong_c: { name: '华雄', title: '西凉猛将', skill: '威压斩：10 层格挡并震晕最近武将', quote: '关东鼠辈，谁敢与我一战！' },
      zhangbao_boss: { name: '张宝', title: '地公将军', skill: '每 6 秒召唤 2 名黄巾兵，并用妖雾遮蔽 1 个字块 4 秒' },
      zhanghe: { name: '张郃', title: '河北名将', skill: '自带 8 层格挡，每 7 秒疾行突进 1.5 秒（速度 ×1.8）' },
      caimao: { name: '蔡瑁', title: '荆州水师', skill: '自带 35% 护盾，护盾存续期间免疫减速' },
      asahina: { name: '朝比奈泰朝', title: '今川猛将', skill: '每 8 秒重整阵型，为自身叠加 5 层格挡' },
      baba: { name: '马场信春', title: '不死鬼美浓', skill: '血量低于 40% 时减伤 35% 持续 5 秒，并撞碎途经马防栅' },
      otani: { name: '大谷吉继', title: '义将', skill: '每 7 秒净化 2.5 格内友军灼烧并叠加 3 层格挡' },
      gaoshun: { name: '高顺', title: '陷阵营', skill: '免疫眩晕，自带 10 层格挡推进' },
      zhangjiao: { name: '张角', title: '天公将军', skill: '每 5 秒召唤 4 名黄巾兵；每 6 秒落雷使 1 个字块停手 5 秒' },
      yuanshao: { name: '袁绍', title: '四世三公', skill: '颜良、文丑分路护卫，任一存活时袁绍减伤 60%' },
      caocao: { name: '曹操', title: '乱世奸雄', skill: '血量低于 30% 时败走加速×2；关羽在场触发华容道减速 50% 持续 5 秒' },
      yoshimoto: { name: '今川义元', title: '海道一弓取', skill: '乘轿带 50% 护盾，护盾破碎后下轿狂奔（速度 1.0）' },
      katsuyori: { name: '武田胜赖', title: '赤备总帅', skill: '免疫眩晕；每 7 秒蓄力冲锋 2 秒（速度 2.5），撞碎途经马防栅' },
      mitsunari: { name: '石田三成', title: '大一大万大吉', skill: '护卫岛左近同行；每 9 秒为全场敌军叠加 4 层格挡' },
      lubu: { name: '吕布', title: '人中吕布', skill: '每损失 25% 血量切换形态（方天画戟→赤兔→无双→鬼神），鬼神态免疫眩晕定身并召唤骑兵' },
    },
    enemies: {
      zoku: { name: '贼兵', desc: '基础步卒，成群沿路推进。' },
      shield: { name: '盾兵', desc: '挡掉前 5 次普攻伤害，终结技与灼烧无视格挡。' },
      cav: { name: '骑兵', desc: '机动极快（1.8 格/秒），须尽早拦截。' },
      ninja: { name: '忍者', desc: '25% 几率闪避普攻，终结技与灼烧必中。' },
      crossbow: { name: '弩手', desc: '经过我方字块时使其停手 1 秒。' },
      elite: { name: '敌将（精英）', desc: '第 5 波现身，血厚且免疫击退，击败必掉精良武器。' },
    },
    weapons: {
      iron_jian: '铁剑', iron_dao: '铁刀', iron_qiang: '铁枪', iron_gong: '铁弓', iron_taigong: '铁胎弓', iron_pao: '铁炮',
      fine_bailian: '百炼剑', fine_huanshou: '环首刀', fine_diangang: '点钢枪', fine_shigeto: '重藤弓',
      fine_bizen: '备前长船', fine_kunitomo: '国友铁炮', fine_huwei: '虎尾鞭', fine_dodanuki: '胴田贯',
      famed_liubei: '雌雄双股剑', famed_guanyu: '青龙偃月刀', famed_zhangfei: '丈八蛇矛',
      famed_zhaoyun: '龙胆亮银枪', famed_huangzhong: '宝雕弓', famed_machao: '虎头枪',
      famed_zhugeliang: '白羽扇', famed_zhouyu: '顾曲琴', famed_simayi: '黑羽扇',
      famed_nobunaga: '压切长谷部', famed_hideyoshi: '一期一振', famed_ieyasu: '物吉贞宗',
      famed_shingen: '军配团扇', famed_kenshin: '姬鹤一文字', famed_tadakatsu: '蜻蛉切',
      famed_yukimura: '十文字枪', famed_masamune: '烛台切光忠', famed_yoshihiro: '岛津铁炮',
    },
    famedBonus: {
      famed_liubei: '攻击+10%，相邻友军光环额外+10%攻击',
      famed_guanyu: '暴击+15%，攻击+10%',
      famed_zhangfei: '攻速+20%，射程+0.5',
      famed_zhaoyun: '攻速+25%，暴击+10%',
      famed_huangzhong: '射程+1，暴击+15%',
      famed_machao: '攻击+15%，攻速+15%',
      famed_zhugeliang: '终结技冷却-3秒，射程+0.5',
      famed_zhouyu: '灼烧伤害+50%，攻速+15%',
      famed_simayi: '终结技冷却-3秒，攻击+15%',
      famed_nobunaga: '攻击+15%，攻速+20%',
      famed_hideyoshi: '每波结束额外+3军粮，攻速+15%',
      famed_ieyasu: '终结技冷却-2秒，攻击+15%',
      famed_shingen: '攻击+15%，终结技冷却-2秒',
      famed_kenshin: '暴击+20%，攻速+15%',
      famed_tadakatsu: '攻击+20%，射程+0.5',
      famed_yukimura: '暴击+15%，攻速+20%',
      famed_masamune: '射程+1，攻速+15%',
      famed_yoshihiro: '攻击+20%，暴击+15%',
    },
    weaponHistory: {
      famed_liubei: '相传刘备桃园结义后所铸双剑，一雌一雄，长短相配，随其转战半生、兴复汉室。',
      famed_guanyu: '重八十二斤的冷艳锯，随关羽温酒斩华雄、过五关斩六将，威震华夏。',
      famed_zhangfei: '矛锋如游蛇吐信，张飞手持此矛据守长坂桥，一声断喝令曹军不敢近前。',
      famed_zhaoyun: '长坂坡七进七出所用白银名枪，枪身寒光如龙鳞，随赵云单骑救主、所向披靡。',
      famed_huangzhong: '雕饰龙虎的强弓，老将黄忠以此弓箭无虚发，长沙扬名、定军山一战功成。',
      famed_machao: '西凉马氏家传名枪，枪头鎏金铸虎，随锦马超纵横潼关，杀得曹军割须弃袍。',
      famed_zhugeliang: '鹤羽所制清雅羽扇，诸葛亮常执之端坐四轮车中，羽扇轻摇便定三军胜负。',
      famed_zhouyu: '周郎通晓音律，世传“曲有误，周郎顾”，赤壁战前抚琴定计，谈笑间樯橹灰飞烟灭。',
      famed_simayi: '玄羽幽深如夜，司马懿以此扇掩藏锋芒，隐忍数十载终定魏晋大局。',
      famed_nobunaga: '备前长谷部国重所锻名刀，传信长曾一刀连膳棚斩杀藏匿茶坊主，故名“压切”。',
      famed_hideyoshi: '粟田口吉光毕生唯一所锻太刀，秀吉极爱之，视为丰臣家镇宅重宝。',
      famed_ieyasu: '相州贞宗所锻名胁差，德川家康每佩此刀出阵皆获大胜，遂赐名“物吉”。',
      famed_shingen: '铁骨漆面军配团扇，川中岛合战中武田信玄曾以此扇格挡上杉谦信连斩三刀。',
      famed_kenshin: '镰仓福冈一文字派名刀，上杉谦信爱藏之一，刃纹如鹤羽凌空，凛冽无双。',
      famed_tadakatsu: '天下三名枪之首，相传蜻蜓飞落枪刃即一分为二，伴本多忠胜五十七战未尝负伤。',
      famed_yukimura: '枪身呈十字横刃，可刺可勾，大坂夏之阵真田幸村率赤备持此枪直冲德川本阵。',
      famed_masamune: '备前长船光忠所锻名刀，传伊达政宗斩罪臣时连同背后铁制烛台一并削断而得名。',
      famed_yoshihiro: '萨摩岛津家早年引入并改良的南蛮铁炮，关原突围与钓野伏阵中屡建奇功。',
    },
    skins: {
      default: '素纸', kokin: '黄天', kanto: '乌巢火', sekiheki: '东风',
      okehazama: '雨夜', nagashino: '赤备', sekigahara: '葵纹', ranse: '鬼神',
    },
    kits: {
      fire: { name: '火计', desc: '下一波敌人登场即灼烧 6 秒（每秒 4% 最大血量）' },
      discount: { name: '募兵减价', desc: '本关募兵费用永久 −3（最低 2）' },
      pick: { name: '指定抽字', desc: '从当前编队字池中任选 1 字放入备用栏' },
      food: { name: '军粮补给', desc: '立刻获得 60 军粮' },
      drum: { name: '擂鼓', desc: '本关全军攻速 +15%' },
      wall: { name: '坚城', desc: '主公血量 +1（上限同时 +1）' },
      seek: { name: '寻将', desc: '接下来 3 次募兵必出能补全名字的保底字' },
      whetstone: { name: '磨刀', desc: '本关刀槍弓砲小兵攻击 +25%' },
      ambush: { name: '伏兵', desc: '下一个精英或 Boss 登场时血量 −20%' },
      gale: { name: '疾风', desc: '本关全员终结技冷却 −15%' },
    },
    achievementsList: {
      first_general: { name: '初成将', desc: '首次拼出武将' },
      first_bond: { name: '义结金兰', desc: '首次触发羁绊' },
      three_char: { name: '三字成名', desc: '拼出三字武将' },
      max_tile: { name: '百炼成钢', desc: '把一个字合成或升级到 5 级' },
      clear_01: { name: '苍天已死', desc: '通关黄巾' },
      clear_02: { name: '官渡之胜', desc: '通关官渡' },
      clear_03: { name: '火烧赤壁', desc: '通关赤壁' },
      clear_04: { name: '雨中奇袭', desc: '通关桶狭间' },
      clear_05: { name: '铁炮三段', desc: '通关长篠' },
      clear_06: { name: '天下分目', desc: '通关关原' },
      clear_07: { name: '人中吕布', desc: '通关乱世交汇' },
      perfect_campaign: { name: '完美战役', desc: '6 个主线关卡全部三星' },
      clear_hard: { name: '迎难而上', desc: '困难难度通关任意关卡' },
      clear_shura: { name: '修罗之道', desc: '修罗难度通关任意关卡' },
      endless_20: { name: '不灭之城', desc: '无尽模式坚持到第 20 波' },
      endless_40: { name: '千古一城', desc: '无尽模式坚持到第 40 波' },
      all_bonds: { name: '群英荟萃', desc: '触发全部 21 个羁绊' },
      all_mains: { name: '天下名将', desc: '拼出全部 18 位主将' },
      first_famed: { name: '神兵出世', desc: '获得第一把名器' },
      enhance_5: { name: '千锤百炼', desc: '把一件武器强化到 +5' },
      first_ult: { name: '一击定乾坤', desc: '首次释放终结技' },
      no_damage_clear: { name: '毫发无伤', desc: '不失 1 血通关任意关卡' },
      first_skin: { name: '锦上添花', desc: '获得一种外观' },
    },
  },

  ja: {
    gameTitle: '一字當千',
    subtitle: '三国 × 戦国 漢字タワーディフェンス',
    nav: {
      formation: '編成',
      armory: '武器庫',
      campaign: '戦役',
      codex: '図鑑',
      settings: '設定',
    },
    menu: {
      sortie: '出陣',
      resumeBattle: '前回の戦闘を再開',
      resumeDesc: '{map} · WAVE {wave} · {mode}',
      discardBattle: '破棄',
      achievements: '実績',
      endless: 'エンドレス',
      training: '練兵場',
      endlessLocked: '全6ステージクリアで解放',
      iron: '精鉄',
      fragments: '欠片',
      sgBanner: '三国',
      skBanner: '戦国',
    },
    mode: {
      story: '物語',
      campaign: '戦役',
      endless: 'エンドレス',
      training: '練兵場',
    },
    diff: {
      normal: 'ノーマル',
      hard: 'ハード',
      shura: '修羅',
      short: { normal: '並', hard: '難', shura: '修' },
    },
    troop: {
      blade: '刀',
      spear: '槍',
      bow: '弓',
      cannon: '砲',
      bladeName: '刀兵',
      spearName: '槍兵',
      bowName: '弓兵',
      cannonName: '砲兵',
    },
    battle: {
      wave: 'WAVE {cur} / {max}',
      waveEndless: 'WAVE {cur}',
      prepTimer: '準備 {sec}秒',
      recruit: '募兵',
      freeCost: '無料',
      autoRecruit: '自動募兵',
      autoRecruitOn: '自動中',
      autoMerge: '自動合成',
      autoMergeShort: '合',
      autoMergeOn: '全体自動合成：ON',
      autoMergeOff: '全体自動合成：OFF',
      startWave: '開戦',
      sellHint: '売却 +{val}糧',
      sellBtn: '売却 (+{val})',
      placeFence: '馬防柵 ({left})',
      fenceLabel: '馬防柵',
      hoeBtn: '{count}',
      hoeBuyBtn: '{cost}糧',
      hoeWaveReward: '開墾補給：鍬を1本入手！',
      hoeAllReclaimed: 'すべての土地を開墾済み',
      landLocked: '未開墾地です。先に鍬で開墾してください',
      nextTile: '次の字',
      pause: '一時停止',
      resume: '再開',
      saveExit: '保存して戻る',
      restart: 'やり直す',
      autoUlt: '奥義自動',
      manualUlt: '奥義手動',
      releaseUlt: '奥義発動',
      ultReady: '準備完了',
      pausedTitle: '軍議中',
      pausedNote: '進行状況は自動保存されています。閉じても続きから遊べます。',
      tutorialTitle: '遊び方',
      tutorialBody: '「募兵」で漢字を引き、金枠の配置可能マスへ配置（暗い鎖マスは鍬で開墾できます）。刀槍弓砲は自動攻撃し、武将名を縦か横に並べると武将が完成します。完成武将に同じ漢字を重ねると強化できます！',
      tutorialOk: '出陣する',
      kitTitle: '錦嚢の計（1つ選択）',
      kitPickTitle: '控え枠に加える漢字を選択',
      kitReroll: '引き直す ({cost}糧 · 残{left})',
      prepReroll: '整備・字入替 {cost}糧',
      prepSwap: '整備・兵種変更 {cost}糧',
      rarityCommon: '並',
      rarityRare: '良',
      rarityEpic: '絶',
      victory: '大勝',
      defeat: '敗北',
      victorySub: '敵軍を撃破し、勝利を収めた',
      defeatSub: '本陣陥落、再起を期す',
      firstClearFamed: '初回クリア報酬：名器を1つ選択',
      pickFamedBtn: 'この名器を選ぶ',
      drops: '戦利品',
      newUnlocks: '新規解放',
      newAchievements: '実績達成',
      backToMap: '戦役へ戻る',
      backToMenu: 'ホームへ',
      wuchaoHp: '烏巣兵糧庫',
      wuchaoBurnt: '烏巣炎上！兵糧回復・敵軍減速',
      seWind: '東南の風！炎ダメージ2倍・延焼',
      heavyRain: '豪雨！弓射程 −1、信長攻撃 +30%',
      morningMist: '朝霧！全軍射程 −1',
      kobayakawa: '小早川寝返り！',
      fogWarn: '妖霧発生！',
      bossIncoming: '強敵出現',
      eliteIncoming: '敵将出現',
      feedHint: '完成武将に重ねて強化可能',
      canFormLabel: '編成可能な武将',
      mergeHint: '合成可能',
      benchFull: '控え枠がいっぱいです',
      noFood: '兵糧不足',
      levelWord: '昇',
      maxLevel: '極',
      statsAtk: '攻撃',
      statsRange: '射程',
      statsSpeed: '攻撃速度',
      statsExp: '経験',
      statsPassive: 'パッシブ',
      statsUlt: '奥義',
      statsWeapon: '武器',
      statsBonds: '絆',
      unequipped: '未装備',
      exclusiveActive: '専用共鳴',
      heritageActive: '伝承発動中',
      switchSpell: '編成切替',
      trainingWavePick: '開始ウェーブを選択 (1-20)',
    },
    formation: {
      title: '出陣編成',
      slots: '出陣枠 ({cur}/8 組)',
      available: '解放済み武将組（タップで編入・解除）',
      previewBonds: '発動可能な絆',
      equipWeapon: '武器装備',
      mainTag: '将軍',
      juniorTag: '部将',
      need8Hint: '最大8組まで。選んだ武将の漢字のみ出現します。',
    },
    armory: {
      title: '神兵武器庫',
      tabWeapons: '武器一覧',
      tabFragments: '名器の欠片',
      tabSkins: '牌スキン',
      filterAll: 'すべて',
      filterIron: '鉄製',
      filterFine: '精鍛',
      filterFamed: '名器',
      enhance: '強化 ({cost}精鉄)',
      maxed: '最大 (+5)',
      dismantle: '分解 (+{val}精鉄)',
      equipTo: '装備先：',
      unequip: '外す',
      targetLabel: '優先ドロップ指定',
      targetHint: 'ボスクリア時の欠片は指定した名器が優先ドロップします',
      craftFamed: '名器鍛造 (30/30)',
      owned: '所持済み',
      lockedMap: '対応ステージのクリアが必要',
      skinActive: '使用中',
      skinUse: '変更',
      skinLocked: 'ハード以上で対応ステージをクリアして解放',
      exclusiveLabel: '専用ボーナス',
      exclusiveOwner: '専用武将：{name}',
      exclusiveActive: '発動中',
      historyLabel: '名器の由来',
      classOnly: '{cls}のみ装備可能',
      affix: {
        crit: '会心率 +10%',
        spd: '攻撃速度 +15%',
        range: '射程 +0.5',
      },
      quality: {
        iron: '鉄製',
        fine: '精鍛',
        famed: '名器',
      },
    },
    weaponClass: {
      blade: '刀将',
      spear: '槍将',
      bow: '弓将',
      cannon: '鉄砲将',
      bladeWeapon: '刀系',
      spearWeapon: '槍系',
      bowWeapon: '弓系',
      cannonWeapon: '鉄砲系',
    },
    campaign: {
      title: '天下戦役',
      sgLine: '三国編',
      skLine: '戦国編',
      hiddenMap: '隠しステージ：乱世交錯',
      unlockHint: '前のステージをクリアで解放',
      mapFeature: '戦場ギミック',
      mapProtect: '防衛対象',
      mapMidBoss: 'WAVE 10 中ボス',
      mapBoss: 'WAVE 20 ボス',
      mapFamed: 'ドロップ名器',
      selectDiff: '難易度選択',
      startSortie: '出陣',
      bestRecord: '最高記録：{diff} · {stars}★',
      endlessTitle: 'エンドレス戦',
      endlessBest: '最高到達：WAVE {wave}',
      trainingTitle: '練兵場',
      trainingDesc: '募兵無料・敗北なし・ドロップなしで自由に陣形を試せます。',
      storyTab: '物語',
      campaignTab: '戦役',
      endlessTab: '無限',
      trainingTab: '練兵',
    },
    story: {
      shuLine: '蜀国編',
      odaLine: '織田編',
      wavesCount: '{n} 波',
      guestLabel: '客将',
      lockedHint: '前の章をクリアで解放',
      firstClearReward: '初回報酬：精鉄 +{iron}・欠片 +{frag}',
      famedPickBonus: '・名器選択×1',
      ifClearedBadge: 'IF達成',
      mandatoryLossTag: '必敗戦',
      skipDialogue: 'スキップ',
      nextDialogue: '次へ',
      replayDialogue: '物語回想',
      replayNoUnlocked: 'まだ物語が解放されていません。物語モードに挑戦しよう！',
      siegeGateHp: '城門',
      siegeGateVulnerable: '攻撃可',
      convoyHp: '車列',
      lampProgress: '七星灯 {n}/7',
      escapeProgress: '活路 {n}/8',
      tempTileLabel: '一時枠',
      bossIntroToggle: 'ボス登場演出',
      bossRetreat: '敗走',
      bossFall: '落旗',
      ifEndingTitle: 'IF結末達成：{title}',
      ifRewardNote: '称号「{title}」と特別立ち絵を獲得！',
    },
    codex: {
      title: '群英図鑑',
      tabGenerals: '武将',
      tabBonds: '絆 (21)',
      tabEnemies: '敵軍・ボス',
      tabFamed: '名器 (18)',
      tabStory: '物語回想',
      unseen: '未記録。戦闘で出現または撃破すると図鑑に登録されます。',
      glyphLabel: '漢字構成：',
      crossEraTag: '超時代の絆（乱世・エンドレス限定）',
    },
    achievements: {
      title: '戦功実績',
      claimed: '達成済み',
      progress: '進捗：{cur}/{total}',
    },
    settings: {
      title: '環境設定',
      language: '表示言語',
      vfx: 'エフェクト強度',
      vfxLow: '低',
      vfxMed: '中',
      vfxHigh: '高',
      grid: '盤面グリッド',
      gridStd: '標準',
      gridClear: 'くっきり',
      ultMode: '奥義発動',
      ultAuto: '自動',
      ultManual: '手動',
      bgm: 'BGM',
      sfx: '効果音',
      shake: '画面振動',
      on: 'ON',
      off: 'OFF',
      saveSection: 'セーブデータ管理',
      exportSave: 'データ書き出し',
      importSave: 'データ読み込み',
      clearSave: '全データ消去',
      clearConfirm: '全てのセーブデータを消去しますか？この操作は取り消せません。',
      saveSuccess: '保存しました',
      importSuccess: 'データを読み込みました！',
      importFail: '無効なデータ形式です。',
      copied: 'クリップボードにコピーしました',
    },
    generals: {
      liubei: { name: '劉備', kana: 'りゅうび', bio: '仁徳の君主。双股剣を振るい桃園の誓いを貫く。', passive: '隣接する味方武将の攻撃 +15%', ultName: '桃園の誓い', ultDesc: '全軍攻撃速度 +50% (6秒 / 名器:9秒+攻撃20%)' },
      guanyu: { name: '関羽', kana: 'かんう', bio: '美髯公と称えられる武聖。青龍偃月刀で敵将を討つ。', passive: 'ボスへのダメージ ×1.3', ultName: '青龍斬', ultDesc: '敵密集地半径2.2マスに8倍攻撃（名器:半径4.4マス）' },
      zhangfei: { name: '張飛', kana: 'ちょうひ', bio: '万夫不当の猛将。当陽の大喝で敵軍を怯ませる。', passive: '連続攻撃毎に攻撃速度 +5%（最大+50%）', ultName: '当陽の大喝', ultDesc: '半径3マスを2秒気絶＋2倍ダメージ（名器:気絶+1秒）' },
      zhaoyun: { name: '趙雲', kana: 'ちょううん', bio: '一身これ胆の白馬の将。長坂を七進七出して主を救う。', passive: '本陣HP1の時ダメージ ×2', ultName: '七進七出', ultDesc: '全ルートを白龍が往復突撃し3倍ダメージ（名器:2往復）' },
      huangzhong: { name: '黄忠', kana: 'こうちゅう', bio: '老いて益々盛んなる神弓。百歩穿楊の矢を放つ。', passive: 'ウェーブ経過ごとに攻撃 +3%', ultName: '百歩穿楊', ultDesc: '最大HPの敵に15倍攻撃＋0.5秒行動停止（名器:2体貫通）' },
      zhugeliang: { name: '諸葛亮', kana: 'しょかつりょう', bio: '羽扇綸巾の臥龍。東南の風を呼び敵陣を焼き払う。', passive: '募兵ボタンに次の字を予告表示', ultName: '東南の風', ultDesc: '全敵を4秒炎上（毎秒1.5倍 / 名器:威力+30%・6秒）' },
      machao: { name: '馬超', kana: 'ばちょう', bio: '西涼の錦馬超。鉄騎の突撃は盾兵の防御を貫く。', passive: '通常攻撃が盾兵のガードを無視', ultName: '西涼突騎', ultDesc: '白馬騎兵が全ルートを駆け抜け6倍攻撃（名器:ノックバック）' },
      zhouyu: { name: '周瑜', kana: 'しゅうゆ', bio: '美周郎と謳われる名将。琴の音と共に赤壁を焼く。', passive: '通常攻撃に3秒の炎上付与', ultName: '業火', ultDesc: '敵密集路5マスを5秒炎上（毎秒2倍 / 名器:7マス7秒）' },
      simayi: { name: '司馬懿', kana: 'しばい', bio: '深謀遠慮の塚虎。狼顧の睨みで戦場を凍らせる。', passive: 'ウェーブ経過ごとに攻撃 +4%', ultName: '狼顧', ultDesc: '全敵を3秒足止め（名器:4.5秒＋被ダメ+20%）' },
      nobunaga: { name: '織田信長', kana: 'おだ のぶなが', bio: '第六天魔王。鉄砲三段撃ちで戦国を革新する。', passive: '撃破毎に攻撃 +1%（最大+50%）', ultName: '三段撃ち', ultDesc: '全体3連射（各3倍攻撃 / 名器:4連射）' },
      shingen: { name: '武田信玄', kana: 'たけだ しんげん', bio: '甲斐の虎。風林火山の旗のもと戦況を操る。', passive: 'ウェーブごとに風・林・火・山の加護が循環', ultName: '騎馬軍団', ultDesc: '全体に5倍攻撃＋1.2マス後退（名器:1.4倍・1.8マス）' },
      kenshin: { name: '上杉謙信', kana: 'うえすぎ けんしん', bio: '越後の軍神。毘沙門天の旗と車懸りの陣で敵を斬る。', passive: '会心率 +20%', ultName: '車懸りの陣', ultDesc: '密集地に5回回転斬り＋減速（名器:7回・減速50%）' },
      yukimura: { name: '真田幸村', kana: 'さなだ ゆきむら', bio: '日本一の兵。赤備えの槍は敵が迫るほど鋭さを増す。', passive: '敵の進行度に応じ最大 +60% ダメージ', ultName: '赤備え突撃', ultDesc: '最強の敵に12倍攻撃（名器:上位2体）' },
      masamune: { name: '伊達政宗', kana: 'だて まさむね', bio: '奥州の独眼竜。二丁拳銃と龍雷の連鎖が敵を貫く。', passive: '同目標への連続攻撃で最大 +80%', ultName: '龍雷', ultDesc: '6連鎖の雷撃（名器:9連鎖）' },
      tadakatsu: { name: '本多忠勝', kana: 'ほんだ ただかつ', bio: '生涯無傷の東国無双。名槍蜻蛉切が戦場を断つ。', passive: '落雷・妖霧・足止め無効', ultName: '蜻蛉切', ultDesc: '縦または横一列に6倍攻撃＋HP15%以下即死（名器:25%）' },
      hideyoshi: { name: '豊臣秀吉', kana: 'とよとみ ひでよし', bio: '一夜城の奇策で名高い天下人。兵糧補給にも長ける。', passive: 'ウェーブ終了時に兵糧 +3', ultName: '一夜城', ultDesc: '全ルートに4秒間城壁を設置（名器:6秒＋接触ダメージ）' },
      ieyasu: { name: '徳川家康', kana: 'とくがわ いえやす', bio: '忍耐の末に天下を統一。葵の鉄壁で本陣を守る。', passive: '本陣被弾後、全軍攻撃 +10%', ultName: '鉄壁', ultDesc: '本陣の突破を1回防ぐ盾を付与（名器:2回）' },
      yoshihiro: { name: '島津義弘', kana: 'しまづ よしひろ', bio: '鬼石曼子と恐れられた猛将。釣り野伏せで敵を殲滅。', passive: '撃破時周囲を0.5マス後退・減速40%', ultName: '釣り野伏せ', ultDesc: '敵を引き寄せて6倍の一斉射撃（名器:ダメージ2倍）' },
      liufeng: { name: '劉封', kana: 'りゅうほう', bio: '劉備の養子。兵糧の調達に長ける。', passive: '撃破毎に兵糧 +1', ultName: '弱·桃園の誓い', ultDesc: 'Lv5で弱化版奥義を解放' },
      guanping: { name: '関平', kana: 'かんぺい', bio: '関羽の子。5撃毎に周囲を薙ぎ払う。', passive: '5撃毎に周囲1.6マスへ1倍攻撃', ultName: '弱·青龍斬', ultDesc: 'Lv5で弱化版奥義を解放' },
      zhangbao: { name: '張苞', kana: 'ちょうほう', bio: '張飛の子。父譲りの一撃で敵を気絶させる。', passive: '命中時12%で1秒気絶', ultName: '弱·当陽の大喝', ultDesc: 'Lv5で弱化版奥義を解放' },
      zhaoguang: { name: '趙広', kana: 'ちょうこう', bio: '趙雲の子。冷気を帯びた槍で敵を減速させる。', passive: '命中時1.5秒間30%減速', ultName: '弱·七進七出', ultDesc: 'Lv5で弱化版奥義を解放' },
      huangxu: { name: '黄叙', kana: 'こうじょ', bio: '黄忠の子。遠距離射撃で高い威力を発揮。', passive: '距離2.5マス超の敵に+20%', ultName: '弱·百歩穿楊', ultDesc: 'Lv5で弱化版奥義を解放' },
      zhugezhan: { name: '諸葛瞻', kana: 'しょかつせん', bio: '諸葛亮の子。炎を帯びた風刃を放つ。', passive: '通常攻撃に3秒の炎上付与', ultName: '弱·東南の風', ultDesc: 'Lv5で弱化版奥義を解放' },
      madai: { name: '馬岱', kana: 'ばたい', bio: '馬超の従弟。強敵討伐に優れる。', passive: '精鋭・ボスへのダメージ +20%', ultName: '弱·西涼突騎', ultDesc: 'Lv5で弱化版奥義を解放' },
      huanggai: { name: '黄蓋', kana: 'こうがい', bio: '呉の老将。炎上中の敵に猛攻を加える。', passive: '炎上中の敵に+30%ダメージ', ultName: '弱·業火', ultDesc: 'Lv5で弱化版奥義を解放' },
      dengai: { name: '鄧艾', kana: 'とうがい', bio: '地形戦の達人。長い射程を持つ。', passive: '射程 +1（射程3マス）', ultName: '弱·狼顧', ultDesc: 'Lv5で弱化版奥義を解放' },
      nobutada: { name: '織田信忠', kana: 'おだ のぶただ', bio: '信長の嫡男。広範囲の砲撃を行う。', passive: '砲撃の爆発半径1.5マス', ultName: '弱·三段撃ち', ultDesc: 'Lv5で弱化版奥義を解放' },
      masakage: { name: '山県昌景', kana: 'やまがた まさかげ', bio: '赤備えの先鋒。敵を押し返す。', passive: '命中時0.25マス後退', ultName: '弱·騎馬軍団', ultDesc: 'Lv5で弱化版奥義を解放' },
      kagekatsu: { name: '上杉景勝', kana: 'うえすぎ かげかつ', bio: '謙信の養子。会心の一撃を放つ。', passive: '会心率 +10%', ultName: '弱·車懸りの陣', ultDesc: 'Lv5で弱化版奥義を解放' },
      nobuyuki: { name: '真田信之', kana: 'さなだ のぶゆき', bio: '幸村の兄。危機に攻撃速度が上がる。', passive: '本陣被弾後、攻撃速度 +30%', ultName: '弱·赤備え突撃', ultDesc: 'Lv5で弱化版奥義を解放' },
      kagetsuna: { name: '片倉景綱', kana: 'かたくら かげつな', bio: '政宗の智将。味方の会心率を高める。', passive: '隣接武将の会心率 +10%', ultName: '弱·龍雷', ultDesc: 'Lv5で弱化版奥義を解放' },
      tadamasa: { name: '本多忠政', kana: 'ほんだ ただまさ', bio: '忠勝の子。敵の盾と防御を打ち砕く。', passive: '命中時ガードとシールドを消滅', ultName: '弱·蜻蛉切', ultDesc: 'Lv5で弱化版奥義を解放' },
      kiyomasa: { name: '加藤清正', kana: 'かとう きよまさ', bio: '賤ヶ岳の猛将。騎兵殺しの片鎌槍。', passive: '騎兵へのダメージ +30%', ultName: '弱·一夜城', ultDesc: 'Lv5で弱化版奥義を解放' },
      naomasa: { name: '井伊直政', kana: 'いい なおまさ', bio: '徳川の赤鬼。初撃の威力が倍増する。', passive: '各敵への初撃ダメージ ×2', ultName: '弱·鉄壁', ultDesc: 'Lv5で弱化版奥義を解放' },
      toyohisa: { name: '島津豊久', kana: 'しまづ とよひさ', bio: '死を恐れぬ猛将。窮地で手数が倍になる。', passive: '本陣HP1の時、攻撃速度 +100%', ultName: '弱·釣り野伏せ', ultDesc: 'Lv5で弱化版奥義を解放' },
      weiyan: { name: '魏延', kana: 'ぎえん', bio: '蜀漢の猛将。孤立した敵を狩る奇襲の名手。', passive: '孤立した敵へのダメージ +30%', ultName: '子午奇兵', ultDesc: '敵最後尾へ突入し連斬' },
      jiangwei: { name: '姜維', kana: 'きょうい', bio: '天水の麒麟児。臥龍の遺志を継ぎ北伐を行う。', passive: '場に諸葛亮がいる時、攻撃 +20%', ultName: '九伐', ultDesc: '9連続突刺、一撃毎に威力上昇' },
      pangtong: { name: '龐統', kana: 'ほうとう', bio: '鳳雛と称された軍師。連環の計で敵を繋ぐ。', passive: '敵が密集している時ダメージ +25%', ultName: '連環の計', ultDesc: '敵5体を鎖で繋ぎ6秒間ダメージ共有' },
      katsuie: { name: '柴田勝家', kana: 'しばた かついえ', bio: '鬼柴田と恐れられた織田家筆頭家老。', passive: '本陣被弾後、攻撃 +30%', ultName: '瓶割り突撃', ultDesc: '突進し通路の敵を押し戻す' },
      toshiie: { name: '前田利家', kana: 'まえだ としいえ', bio: '槍の又左。敵将を討つ剛槍の使い手。', passive: '敵将・ボスへのダメージ +25%', ultName: '槍の又左', ultDesc: '単体高火力連刺' },
      nagahide: { name: '丹羽長秀', kana: 'にわ ながひで', bio: '米五郎左。堅実な防衛と補給を担う。', passive: '馬防柵・城壁の耐久 +50%', ultName: '米五郎左', ultDesc: '兵糧 +30、味方全体の停止解除' },
      ranmaru: { name: '森蘭丸', kana: 'もり らんまる', bio: '信長の側近。本能寺で最後まで主を守った。', passive: '信長と隣接時、攻撃速度 +25%', ultName: 'なし', ultDesc: '低コスト近接補助' },
      zhangliao: { name: '張遼', kana: 'ちょうりょう', bio: '白馬の囲みで一時的に関羽に助力する名将。', passive: '敵将・ボスへのダメージ +20%', ultName: '突陣', ultDesc: '青い槍風で敵を押し戻す' },
      yoshitaka: { name: '九鬼嘉隆', kana: 'くき よしたか', bio: '鉄甲船を率いた織田水軍の提督。', passive: '水上マップで攻撃 +25%', ultName: '大筒斉射', ultDesc: '船砲と水柱で一帯を砲撃' },
      kazumasu: { name: '滝川一益', kana: 'たきがわ かずます', bio: '織田四天王の一人。火縄銃の狙撃手。', passive: 'HP50%未満の敵にダメージ +30%', ultName: '狙撃', ultDesc: '火縄の狙撃で敵将を大破' },
    },
    bonds: {
      taoyuan: { name: '桃園の誓い', effect: '全軍攻撃 +28%、攻撃速度 +15%', story: '満開の桃園で三人は香を焚き、義兄弟の契りを結んだ。' },
      five_tigers: { name: '五虎大将軍', effect: '五虎武将の奥義CT −2秒', story: '劉備が漢中王となり、関羽・張飛・趙雲・馬超・黄忠を五虎大将軍に任じた。' },
      fish_water: { name: '水魚の交わり', effect: '募兵コスト −2', story: '三顧の礼の後、劉備は「孤に孔明あるは、なお魚に水あるがごとし」と語った。' },
      changban: { name: '長坂の雄風', effect: '趙雲の気絶敵への与ダメ +50%', story: '長坂の戦いで趙雲が阿斗を抱いて敵陣を突破し、張飛が橋を断って追手を退けた。' },
      kurouji: { name: '苦肉の計', effect: '周瑜の業火ダメージ +50%', story: '黄蓋は杖刑を受けて曹操へ偽降し、赤壁の火計を成功へ導いた。' },
      wolong_zhonghu: { name: '臥龍と塚虎', effect: '両者の奥義CT −3秒', story: '五丈原に星落ちた後、司馬懿は蜀軍の陣跡を見て「天下の奇才なり」と嘆じた。' },
      tiger_sons: { name: '虎父に犬子なし', effect: '両者の攻撃速度 +28%', story: '関平と張苞は父の武勇を受け継ぎ、肩を並べて戦った。' },
      kawanakajima: { name: '川中島', effect: '両者の攻撃速度 +40%', story: '霧の中、謙信が単騎で本陣へ斬り込み、信玄は軍配で三太刀を受け止めた。' },
      east_west: { name: '東西の名将', effect: '両者の奥義ダメージ +30%', story: '東の本多忠勝、西の真田幸村。双璧と讃えられた天下無双の槍使い。' },
      entrust: { name: '託孤の義', effect: '本陣HP1の時、両者のCT半減', story: '幸村は最期に子女を伊達家へ託し、政宗の重臣が密かに保護したという。' },
      demon_tiger: { name: '魔王と猛虎', effect: '信長攻撃+50%、信玄の攻撃速度−15%', story: '信玄の書状に天台座主と記されたのに対し、信長は第六天魔王と返書した。' },
      three_unifiers: { name: '三英傑', effect: '全軍攻撃 +28%、攻撃速度 +15%', story: '信長が搗き、秀吉が捏ねし天下餅、座りしままに食うは家康。' },
      sacrifice_rear: { name: '捨て奸', effect: '本陣の致命傷を1度だけHP1で耐える', story: '関ヶ原の退き口で豊久が殿軍を務め、義弘を薩摩へ生還させた。' },
      sanada_brothers: { name: '真田兄弟', effect: '本陣HP +1（1戦1回）', story: '犬伏の別れ。兄信之は東軍、弟幸村は西軍につき、家名存続を誓った。' },
      young_lords: { name: '若武者出陣', effect: '副将の攻撃 +32%', story: '初陣に臨む若武者たちの背を、老将たちは静かに見守った。' },
      zhong_banner: { name: '忠の旗印', effect: '本陣HP +1（1戦1回）', story: '三本の忠字旗が翻るとき、将兵の士気は天を衝く。' },
      xin_banner: { name: '信の旗印', effect: '全軍攻撃速度 +22%', story: '信なくば立たず。三本の信字旗のもと、軍令は巌のごとし。' },
      wushen: { name: '武神', effect: '関羽・謙信のボスへのダメージ +25%', story: '武聖と軍神は千年の時を超え、刃を同じくして敵首を指す。' },
      bingfa: { name: '兵法極致', effect: '信玄奥義後5秒間、風林火山全発動', story: '八陣図と風林火山が響き合い、二人の兵法家が夜明けまで語り合う。' },
      danqi: { name: '単騎突陣', effect: '一方が奥義発動時、0.5秒後に他方が50%威力で追撃', story: '白龍と赤備えが並び駆ければ、敵陣も紙のごとし。' },
      guishen: { name: '鬼神', effect: '気絶+1秒、忠勝が気絶中HP20%未満のボス以外を即死', story: '一喝と一槍。猛将の間に言葉は不要。' },
    },
    maps: {
      '01_kokin': { name: '黄巾の乱', shape: 'S字街道', feature: '妖霧：16秒毎に2マスを6秒間覆い攻撃を止める', enemyName: '黄巾賊', eliteName: '黄巾渠帥', protectName: '領民', protectDesc: '黄巾の戦火が広がる中、各地の領民を賊軍の略奪から守り抜く。' },
      '02_kanto': { name: '官渡の戦い', shape: '二路合流', feature: '兵糧難：撃破時の兵糧半減。烏巣(HP900)焼却で回復・敵減速', enemyName: '袁軍', eliteName: '袁軍大将', protectName: '献帝', protectDesc: '袁紹の大軍が南下する中、許都に擁した漢の献帝を守り中原の覇権を保つ。' },
      '03_sekiheki': { name: '赤壁の戦い', shape: '連環船', feature: '東南の風：30秒周期の後8秒間、炎上2倍・延焼', enemyName: '曹軍', eliteName: '虎豹騎', protectName: '幼君・阿斗', protectDesc: '長坂坡の激戦を突破した後、背水の陣で幼君・阿斗を江東へ護送する。' },
      '04_okehazama': { name: '桶狭間の戦い', shape: '狭隘な谷', feature: '豪雨：30秒周期の前15秒間、弓射程−1、信長攻撃+30%', enemyName: '今川軍', eliteName: '今川旗本', protectName: '清洲城', protectDesc: '今川義元の東海道大軍を迎え撃ち、織田家の本拠・清洲城を死守する。' },
      '05_nagashino': { name: '長篠の戦い', shape: '三線突撃', feature: '馬防柵：路上に最大3基の柵を設置可能', enemyName: '武田軍', eliteName: '武田赤備', protectName: '長篠城', protectDesc: '武田勝頼の精鋭騎馬隊の包囲を受けながら、奥平家の長篠城を援護防衛する。' },
      '06_sekigahara': { name: '関ヶ原の戦い', shape: '挟撃陣', feature: '朝霧でウェーブ開始10秒射程−1。WAVE 6で小早川が寝返る', enemyName: '西軍', eliteName: '西軍猛将', protectName: '関ヶ原本陣', protectDesc: '天下分け目の決戦において、桃配山の本陣を一歩も退かずに守り切る。' },
      '07_ranse': { name: '乱世交錯', shape: '時空交差', feature: '三国と戦国が入り乱れ、超時代絆が発動する', enemyName: '乱軍', eliteName: '乱世魔将', protectName: '乱世の民', protectDesc: '三国と戦国の時空が交錯する乱世にて、戦火に苦しむ天下の民を守る。' },
      '08_siege': { name: '攻城', shape: '回字堅城', feature: '5波毎に城門が攻撃可能となり、破壊で勝利', enemyName: '守兵', eliteName: '城門守将', protectName: '本陣', protectDesc: '敵の堅城を攻め落とす。' },
      '09_escort': { name: '護送', shape: '長折険道', feature: '車列が道を進み、敵が接近すると被害を受ける', enemyName: '追手', eliteName: '追撃猛将', protectName: '護送車列', protectDesc: '車列を終点まで護衛し抜く。' },
      '10_shu_mountain': { name: '蜀道険隘', shape: '九十九折', feature: '険しい山道に布陣し、敵の進軍を食い止める', enemyName: '敵軍', eliteName: '敵猛将', protectName: '蜀漢本陣', protectDesc: '険阻な山道で敵を迎え撃ち、本陣を守る。' },
      '11_shu_wuzhang': { name: '五丈秋原', shape: '二道合流', feature: '秋風の吹く高原で二方向からの敵を迎え撃つ', enemyName: '魏軍', eliteName: '魏大将', protectName: '蜀漢大営', protectDesc: '五丈原の本営を守り抜き、魏軍を退ける。' },
      '12_jp_castle': { name: '山城天守', shape: '石垣曲輪', feature: '山城の城門と石垣を突破する攻城戦', enemyName: '城兵', eliteName: '城代武将', protectName: '織田先鋒', protectDesc: '堅固な山城の城門を打ち破る。' },
      '13_jp_honnoji': { name: '本能古刹', shape: '回廊夜戦', feature: '炎上する境内の回廊で叛軍を迎え撃つ', enemyName: '叛軍', eliteName: '叛軍大将', protectName: '本能寺', protectDesc: '炎に包まれた本能寺で織田信長を守り抜く。' },
      '14_jp_river': { name: '急流浅瀬', shape: '渡河険路', feature: '川辺の渡河点を抑え、敵の突破を許さない', enemyName: '連合軍', eliteName: '連合猛将', protectName: '織田本陣', protectDesc: '河畔に布陣し、敵の渡河を阻止する。' },
      '15_jp_retreat': { name: '杉林退路', shape: '山林退路', feature: '森の山道を進む撤退軍列を敵の追撃から守る', enemyName: '追撃兵', eliteName: '追撃精鋭', protectName: '殿軍本隊', protectDesc: '杉林の山道で追手を食い止め、本隊を逃がす。' },
    },
    bosses: {
      chengyuanzhi_c: { name: '程遠志', title: '黄巾先鋒', skill: '賊徒号令：黄巾兵2体を召喚', quote: '蒼天すでに死す、道を空けよ！' },
      chunyuqiong: { name: '淳于瓊', title: '烏巣守将', skill: '堅守の構え：初期ガード6回・自己強化', quote: '烏巣の兵糧は一歩も渡さん！' },
      zhangyun: { name: '張允', title: '水軍副将', skill: '連環水陣：25%シールド＋援軍召喚', quote: '荊州水軍の陣、突破できるものか！' },
      matsui_munenobu: { name: '松井宗信', title: '今川先鋒', skill: '先陣突撃：ガード5回＋高速突進', quote: '東海一の弓取りが先陣、受けてみよ！' },
      naito_masatoyo: { name: '内藤昌豊', title: '武田四名臣', skill: '赤備え突貫：高速突進で前衛を怯ませる', quote: '甲斐の精鋭、馬防柵ごと踏み潰す！' },
      shimazu_guard: { name: '島津豊久・影', title: '薩摩の死士', skill: '捨て身の一撃：ガード8回＋前衛気絶', quote: '一歩も退かぬ、ただ進むのみ！' },
      huaxiong_c: { name: '華雄', title: '西涼の猛将', skill: '剛剣威圧：ガード10回＋最寄り武将を気絶', quote: '関東の鼠輩ども、誰が我と戦うか！' },
      zhangbao_boss: { name: '張宝', title: '地公将軍', skill: '6秒毎に黄巾兵2体召喚、1マスを4秒間妖霧で覆う' },
      zhanghe: { name: '張郃', title: '河北の名将', skill: '初期ガード8回。7秒毎に1.5秒間高速突進(速度×1.8)' },
      caimao: { name: '蔡瑁', title: '荊州水軍', skill: '35%のシールドを持ち、シールドがある間は減速無効' },
      asahina: { name: '朝比奈泰朝', title: '今川の猛将', skill: '8秒毎に自身へガード5回付与' },
      baba: { name: '馬場信春', title: '不死身の鬼美濃', skill: 'HP40%未満で5秒間被ダメ−35%、馬防柵を破壊する' },
      otani: { name: '大谷吉継', title: '義将', skill: '7秒毎に周囲2.5マスの味方の炎上を解除しガード3回付与' },
      gaoshun: { name: '高順', title: '陥陣営', skill: '気絶無効、初期ガード10回で突進' },
      zhangjiao: { name: '張角', title: '天公将軍', skill: '5秒毎に黄巾兵4体召喚、6秒毎に落雷で1マスを5秒停止' },
      yuanshao: { name: '袁紹', title: '四世三公', skill: '顔良・文丑が出現、生存中は本体被ダメ−60%' },
      caocao: { name: '曹操', title: '乱世の奸雄', skill: 'HP30%未満で速度2倍。関羽在陣で華容道減速発動' },
      yoshimoto: { name: '今川義元', title: '海道一の弓取り', skill: '輿のシールド(HP50%)破壊後、高速移動(1.0)で逃走' },
      katsuyori: { name: '武田勝頼', title: '赤備え総帥', skill: '気絶無効。7秒毎に突撃し馬防柵を粉砕する' },
      mitsunari: { name: '石田三成', title: '大一大万大吉', skill: '島左近を伴い、9秒毎に全敵へガード4回付与' },
      lubu: { name: '呂布', title: '人中呂布', skill: 'HP25%減少毎に形態変化（鬼神時は気絶・足止め無効）' },
    },
    enemies: {
      zoku: { name: '賊兵', desc: '標準的な歩兵。数で押し寄せる。' },
      shield: { name: '盾兵', desc: '最初の5回の通常攻撃を防ぐ。奥義や炎上は貫通。' },
      cav: { name: '騎兵', desc: '移動速度が非常に速い。' },
      ninja: { name: '忍者', desc: '25%の確率で通常攻撃を回避する。' },
      crossbow: { name: '弩兵', desc: '味方マスの近くを通過すると1秒間攻撃を止める。' },
      elite: { name: '敵将（精鋭）', desc: 'WAVE 5に出現。ノックバック無効、撃破で精鍛武器が確定ドロップ。' },
    },
    weapons: {
      iron_jian: '鉄剣', iron_dao: '鉄刀', iron_qiang: '鉄槍', iron_gong: '鉄弓', iron_taigong: '鉄胎弓', iron_pao: '鉄砲',
      fine_bailian: '百錬剣', fine_huanshou: '環首刀', fine_diangang: '点鋼槍', fine_shigeto: '重藤弓',
      fine_bizen: '備前長船', fine_kunitomo: '国友鉄砲', fine_huwei: '虎尾鞭', fine_dodanuki: '胴田貫',
      famed_liubei: '雌雄双股剣', famed_guanyu: '青龍偃月刀', famed_zhangfei: '丈八蛇矛',
      famed_zhaoyun: '龍胆亮銀槍', famed_huangzhong: '宝雕弓', famed_machao: '虎頭槍',
      famed_zhugeliang: '白羽扇', famed_zhouyu: '顧曲琴', famed_simayi: '黒羽扇',
      famed_nobunaga: '圧切長谷部', famed_hideyoshi: '一期一振', famed_ieyasu: '物吉貞宗',
      famed_shingen: '軍配団扇', famed_kenshin: '姫鶴一文字', famed_tadakatsu: '蜻蛉切',
      famed_yukimura: '十文字槍', famed_masamune: '燭台切光忠', famed_yoshihiro: '島津鉄砲',
    },
    famedBonus: {
      famed_liubei: '攻撃+10%、隣接味方オーラさらに+10%',
      famed_guanyu: '会心+15%、攻撃+10%',
      famed_zhangfei: '攻撃速度+20%、射程+0.5',
      famed_zhaoyun: '攻撃速度+25%、会心+10%',
      famed_huangzhong: '射程+1、会心+15%',
      famed_machao: '攻撃+15%、攻撃速度+15%',
      famed_zhugeliang: '奥義CT-3秒、射程+0.5',
      famed_zhouyu: '炎上ダメージ+50%、攻撃速度+15%',
      famed_simayi: '奥義CT-3秒、攻撃+15%',
      famed_nobunaga: '攻撃+15%、攻撃速度+20%',
      famed_hideyoshi: 'ウェーブ終了時に兵糧+3、攻撃速度+15%',
      famed_ieyasu: '奥義CT-2秒、攻撃+15%',
      famed_shingen: '攻撃+15%、奥義CT-2秒',
      famed_kenshin: '会心+20%、攻撃速度+15%',
      famed_tadakatsu: '攻撃+20%、射程+0.5',
      famed_yukimura: '会心+15%、攻撃速度+20%',
      famed_masamune: '射程+1、攻撃速度+15%',
      famed_yoshihiro: '攻撃+20%、会心+15%',
    },
    weaponHistory: {
      famed_liubei: '桃園の誓いの後に劉備が鍛えさせたと伝わる雌雄一対の双剣。半生の戦いを支え続けた。',
      famed_guanyu: '八十二斤の重さを誇る冷艶鋸。関羽が華雄や五関の将を斬り伏せ、威名を轟かせた大刀。',
      famed_zhangfei: '蛇の舌先のようにうねる穂先を持つ名矛。長坂橋にて張飛が仁王立ちとなり曹軍を退けた。',
      famed_zhaoyun: '長坂坡を七進七出した際に趙雲が振るった白銀の名槍。龍鱗のごとき穂先で敵陣を貫いた。',
      famed_huangzhong: '龍虎の彫りを施した強弓。老将・黄忠が百発百中の矢を放ち、定軍山の勝利を決定づけた。',
      famed_machao: '西涼馬家に伝わる黄金の虎頭槍。錦馬超が潼関を駆け抜け、曹操に髭を切らせるほど追い詰めた。',
      famed_zhugeliang: '鶴の羽で編まれた白羽扇。諸葛亮が四輪車の上で静かに振るい、天下三分の計と戦局を導いた。',
      famed_zhouyu: '音律に通じた周瑜の愛琴。「曲に誤りあれば周郎顧みる」と謳われ、赤壁開戦の策を紡いだ。',
      famed_simayi: '漆黒の羽扇に鋭鋒を隠し、司馬懿が長い忍耐の末に魏晋の覇権を盤石とした象徴。',
      famed_nobunaga: '長谷部国重作の名刀。膳棚に隠れた茶坊主を棚ごと圧し切った逸話から「圧切」と称された。',
      famed_hideyoshi: '粟田口吉光が生涯唯一鍛えた太刀。豊臣秀吉が至宝として愛蔵し、天下人の威信を示した。',
      famed_ieyasu: '相州貞宗作の脇差。徳川家康が佩いて出陣するたびに吉事と勝利をもたらしたため「物吉」と名付けられた。',
      famed_shingen: '鉄骨に漆を施した軍配団扇。川中島の戦いで武田信玄が上杉謙信の太刀を三度受け止めたと伝わる。',
      famed_kenshin: '福岡一文字派の名刀。越後の軍神・上杉謙信が秘蔵し、鶴翼の如き美しい刃文を湛える一振り。',
      famed_tadakatsu: '天下三名槍の一つ。刃に止まった蜻蛉が真っ二つに斬れた逸話を持ち、本多忠勝と五十七戦無傷を誇った。',
      famed_yukimura: '十文字の横刃で突きも薙ぎも自在な槍。大坂夏の陣で真田幸村が赤備えを率い家康本陣へ突貫した。',
      famed_masamune: '備前長船光忠作の名刀。伊達政宗が家臣を斬った際、背後の鉄製燭台まで両断したことから名がついた。',
      famed_yoshihiro: '島津家が早くから導入・改良した南蛮鉄砲。関ヶ原の敵中突破や釣り野伏せの戦術で猛威を振るった。',
    },
    skins: {
      default: '素紙', kokin: '黄天', kanto: '烏巣火', sekiheki: '東風',
      okehazama: '雨夜', nagashino: '赤備', sekigahara: '葵紋', ranse: '鬼神',
    },
    kits: {
      fire: { name: '火計', desc: '次ウェーブの敵が出現と同時に6秒間炎上（毎秒最大HP4%）' },
      discount: { name: '募兵割引', desc: 'この戦闘中の募兵コスト −3（最低2）' },
      pick: { name: '指定招集', desc: '編成内の漢字から好きな1字を控え枠へ追加' },
      food: { name: '兵糧補給', desc: '即座に兵糧 +60' },
      drum: { name: '擂鼓', desc: '全軍の攻撃速度 +15%' },
      wall: { name: '堅城', desc: '本陣HPと最大HP +1' },
      seek: { name: '尋将', desc: '次の3回の募兵で武将名を完成させる漢字が確定出現' },
      whetstone: { name: '砥石', desc: '刀・槍・弓・砲の兵種字の攻撃力 +25%' },
      ambush: { name: '伏兵', desc: '次の精鋭またはボスの登場時HP −20%' },
      gale: { name: '疾風', desc: '全武将の奥義クールタイム −15%' },
    },
    achievementsList: {
      first_general: { name: '初陣の将', desc: '初めて武将を完成させる' },
      first_bond: { name: '義兄弟の絆', desc: '初めて絆を発動させる' },
      three_char: { name: '三字成名', desc: '三文字の武将を完成させる' },
      max_tile: { name: '百錬成鋼', desc: '漢字牌をLv5にする' },
      clear_01: { name: '蒼天已死', desc: '黄巾の乱をクリア' },
      clear_02: { name: '官渡の勝', desc: '官渡の戦いをクリア' },
      clear_03: { name: '赤壁の火', desc: '赤壁の戦いをクリア' },
      clear_04: { name: '桶狭間奇襲', desc: '桶狭間の戦いをクリア' },
      clear_05: { name: '三段撃ち', desc: '長篠の戦いをクリア' },
      clear_06: { name: '天下分け目', desc: '関ヶ原の戦いをクリア' },
      clear_07: { name: '人中呂布', desc: '乱世交錯をクリア' },
      perfect_campaign: { name: '完璧な戦役', desc: '主要6ステージすべて星3クリア' },
      clear_hard: { name: '困難突破', desc: '難易度「ハード」をクリア' },
      clear_shura: { name: '修羅の道', desc: '難易度「修羅」をクリア' },
      endless_20: { name: '不滅の城', desc: 'エンドレスモードでWAVE 20に到達' },
      endless_40: { name: '千古の名城', desc: 'エンドレスモードでWAVE 40に到達' },
      all_bonds: { name: '群英集結', desc: '全21種類の絆を発動' },
      all_mains: { name: '天下の名将', desc: '全18名の主将を完成させる' },
      first_famed: { name: '神兵誕生', desc: '初めて名器を獲得' },
      enhance_5: { name: '千錘百錬', desc: '武器を+5まで強化する' },
      first_ult: { name: '一撃定乾坤', desc: '初めて奥義を発動' },
      no_damage_clear: { name: '無傷の勝利', desc: '本陣無傷でステージをクリア' },
      first_skin: { name: '錦上添花', desc: '牌スキンを1種獲得' },
    },
  },
};function t(lang, path, params = null) {
  const dict = I18N[lang] || I18N.zh;
  const parts = path.split('.');
  let cur = dict;
  for (const p of parts) {
    if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
      cur = cur[p];
    } else {
      // Fallback to zh
      let fb = I18N.zh;
      for (const p2 of parts) fb = fb && fb[p2];
      cur = fb ?? path;
      break;
    }
  }
  if (typeof cur !== 'string') return cur;
  if (!params) return cur;
  return cur.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? params[k] : `{${k}}`));
}


// === src/data/generals.js ===
// All 18 Main Generals & 18 Junior Generals (Section 3 & 8.4/8.6)const GENERALS = [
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
];const STORY_GENERALS = [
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
];const ALL_GENERALS = [...GENERALS, ...STORY_GENERALS];function getGeneralWeaponClass(gen) {
  if (!gen) return 'blade';
  if (gen.weaponClass) return gen.weaponClass;
  if (gen.troop === 'blade') return 'blade';
  if (gen.troop === 'spear') return 'spear';
  if (gen.troop === 'cannon') return 'cannon';
  return 'bow';
}

for (const g of ALL_GENERALS) {
  g.weaponClass = getGeneralWeaponClass(g);
}const GENERAL_MAP = Object.fromEntries(ALL_GENERALS.map(g => [g.id, g]));

// Groups: 18 pairs (1 main + 1 junior)const GROUPS = GENERALS.filter(g => g.isMain).map(main => ({
  id: main.id,
  mainId: main.id,
  juniorId: main.pairId,
  faction: main.faction,
}));const GROUP_MAP = Object.fromEntries(GROUPS.map(gr => [gr.id, gr]));const STARTER_UNLOCKED_GROUPS = ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin'];


// === src/data/constants.js ===
// Tunable parameters from Appendix A & design document v1.0const CONSTANTS = {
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


// === src/data/weapons.js ===
// Weapons (Section 6) & Tile Skins (Section 8.9.4)const IRON_WEAPONS = [
  { id: 'iron_jian', quality: 'iron', weaponClass: 'blade', atkPct: 0.10 },
  { id: 'iron_dao', quality: 'iron', weaponClass: 'blade', atkPct: 0.10 },
  { id: 'iron_qiang', quality: 'iron', weaponClass: 'spear', atkPct: 0.10 },
  { id: 'iron_gong', quality: 'iron', weaponClass: 'bow', atkPct: 0.10 },
  { id: 'iron_taigong', quality: 'iron', weaponClass: 'bow', atkPct: 0.10 },
  { id: 'iron_pao', quality: 'iron', weaponClass: 'bow', atkPct: 0.10 },
];const FINE_WEAPONS = [
  { id: 'fine_bailian', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
  { id: 'fine_huanshou', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
  { id: 'fine_diangang', quality: 'fine', weaponClass: 'spear', atkPct: 0.20 },
  { id: 'fine_shigeto', quality: 'fine', weaponClass: 'bow', atkPct: 0.20 },
  { id: 'fine_bizen', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
  { id: 'fine_kunitomo', quality: 'fine', weaponClass: 'bow', atkPct: 0.20 },
  { id: 'fine_huwei', quality: 'fine', weaponClass: 'spear', atkPct: 0.20 },
  { id: 'fine_dodanuki', quality: 'fine', weaponClass: 'blade', atkPct: 0.20 },
];const FINE_AFFIXES = [
  { id: 'crit', stat: 'crit', value: 0.10 },
  { id: 'spd', stat: 'spd', value: 0.15 },
  { id: 'range', stat: 'range', value: 0.5 },
];const FAMED_WEAPONS = [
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
];const FAMED_MAP = Object.fromEntries(FAMED_WEAPONS.map(w => [w.id, w]));const WEAPON_TEMPLATES = Object.fromEntries(
  [...IRON_WEAPONS, ...FINE_WEAPONS, ...FAMED_WEAPONS].map(w => [w.id, w])
);function canGeneralEquipWeapon(general, weaponTemplate) {
  if (!general || !weaponTemplate) return false;
  if (weaponTemplate.quality === 'famed') {
    return weaponTemplate.owner === general.id;
  }
  const genCls = general.weaponClass || (general.troop === 'blade' ? 'blade' : general.troop === 'spear' ? 'spear' : 'bow');
  return weaponTemplate.weaponClass === genCls;
}const TILE_SKINS = [
  { id: 'default', mapId: null, bg: '#F3EAD6', border: '#1A1714', text: '#1A1714', motif: null },
  { id: 'kokin', mapId: '01_kokin', bg: '#F4DC8A', border: '#6A4A10', text: '#3A2608', motif: 'talisman' },
  { id: 'kanto', mapId: '02_kanto', bg: '#F3C9A8', border: '#8A2A12', text: '#4A1608', motif: 'flame' },
  { id: 'sekiheki', mapId: '03_sekiheki', bg: '#CFE1E4', border: '#1F3F6A', text: '#0F2440', motif: 'wave' },
  { id: 'okehazama', mapId: '04_okehazama', bg: '#C9CCD6', border: '#2A2F44', text: '#141828', motif: 'rain' },
  { id: 'nagashino', mapId: '05_nagashino', bg: '#E8A8A0', border: '#7A1010', text: '#3A0606', motif: 'sixcoin' },
  { id: 'sekigahara', mapId: '06_sekigahara', bg: '#E2D4A8', border: '#5A4810', text: '#2A2208', motif: 'aoi' },
  { id: 'ranse', mapId: '07_ranse', bg: '#2A2422', border: '#C9A227', text: '#F1E6C8', motif: 'crack' },
];const TILE_SKIN_MAP = Object.fromEntries(TILE_SKINS.map(s => [s.id, s]));


// === src/data/maps.js ===
// All 7 Maps & Bosses (Section 5)const MAPS = [
  {
    id: '01_kokin',
    index: 0,
    faction: 'sg',
    hidden: false,
    protectBadge: '民',
    enemyColor: '#D9B13A',
    groundColor: '#E9DCC0',
    roadColor: '#B89A5A',
    allowedEnemies: ['zoku'],
    unlockGroups: ['zhaoyun', 'huangzhong'],
    famedIds: ['famed_liubei', 'famed_guanyu', 'famed_zhangfei'],
    wave5BossId: 'chengyuanzhi_c',
    midBossId: 'zhangbao_boss',
    bossId: 'zhangjiao',
    gimmick: 'fog',
    grid: [
      'S#####x',
      '.....#.',
      'x....#.',
      '.#####.',
      '.#....x',
      '.#....x',
      '.#####.',
      'x....#.',
      '.....#.',
      'x....Z.',
    ],
    routes: [
      [[0, 0], [5, 0], [5, 3], [1, 3], [1, 6], [5, 6], [5, 9]],
    ],
    worldPos: { x: 38, y: 20 },
    lat: 37.07, lng: 115.14,
  },
  {
    id: '02_kanto',
    index: 1,
    faction: 'sg',
    hidden: false,
    protectBadge: '帝',
    enemyColor: '#3B5A9A',
    groundColor: '#E5DCC4',
    roadColor: '#9A8A6A',
    allowedEnemies: ['zoku', 'shield'],
    unlockGroups: ['machao', 'zhugeliang'],
    famedIds: ['famed_zhaoyun', 'famed_huangzhong', 'famed_machao'],
    wave5BossId: 'chunyuqiong',
    midBossId: 'zhanghe',
    bossId: 'yuanshao',
    gimmick: 'wuchao',
    wuchaoPos: [3, 1],
    wuchaoHp: 900,
    grid: [
      'S.....S',
      '#..W..#',
      '#.....#',
      '#######',
      '...#...',
      '.###...',
      '.#.....',
      '.#####.',
      '.....#.',
      'x..Z##.',
    ],
    routes: [
      [[0, 0], [0, 3], [3, 3], [3, 5], [1, 5], [1, 7], [5, 7], [5, 9], [3, 9]],
      [[6, 0], [6, 3], [3, 3], [3, 5], [1, 5], [1, 7], [5, 7], [5, 9], [3, 9]],
    ],
    worldPos: { x: 58, y: 24 },
    lat: 34.72, lng: 114.02,
  },
  {
    id: '03_sekiheki',
    index: 2,
    faction: 'sg',
    hidden: false,
    protectBadge: '斗',
    enemyColor: '#2B4F8C',
    groundColor: '#D8E0DC',
    roadColor: '#8A6A4A',
    waterColor: '#24406E',
    allowedEnemies: ['zoku', 'shield', 'cav'],
    unlockGroups: ['zhouyu', 'simayi'],
    famedIds: ['famed_zhugeliang', 'famed_zhouyu', 'famed_simayi'],
    wave5BossId: 'zhangyun',
    midBossId: 'caimao',
    bossId: 'caocao',
    gimmick: 'wind',
    grid: [
      '~#~...~',
      '.#....~',
      '~#####.',
      '~...~#.',
      '~...~#.',
      '.#####~',
      '.#~...~',
      '.#~...~',
      '~####.~',
      '~~..Z~~',
    ],
    routes: [
      [[1, 0], [1, 2], [5, 2], [5, 5], [1, 5], [1, 8], [4, 8], [4, 9]],
    ],
    worldPos: { x: 50, y: 39 },
    lat: 29.87, lng: 113.62,
  },
  {
    id: '04_okehazama',
    index: 3,
    faction: 'sk',
    hidden: false,
    protectBadge: '清',
    enemyColor: '#6A7F3A',
    groundColor: '#DFE0CC',
    roadColor: '#6A5A3A',
    allowedEnemies: ['zoku', 'shield', 'cav', 'ninja'],
    unlockGroups: ['hideyoshi', 'ieyasu'],
    famedIds: ['famed_nobunaga', 'famed_hideyoshi', 'famed_ieyasu'],
    wave5BossId: 'matsui_munenobu',
    midBossId: 'asahina',
    bossId: 'yoshimoto',
    gimmick: 'rain',
    grid: [
      'xS####x',
      'x....#.',
      'x....#.',
      '.#####.',
      '.#....x',
      '.#....x',
      '.#####x',
      'x....#.',
      'x....#.',
      'x..Z##.',
    ],
    routes: [
      [[1, 0], [5, 0], [5, 3], [1, 3], [1, 6], [5, 6], [5, 9], [3, 9]],
    ],
    worldPos: { x: 60, y: 78 },
    lat: 35.05, lng: 136.97,
  },
  {
    id: '05_nagashino',
    index: 4,
    faction: 'sk',
    hidden: false,
    protectBadge: '篠',
    enemyColor: '#B02A2A',
    groundColor: '#E6DCC2',
    roadColor: '#A07A4A',
    allowedEnemies: ['zoku', 'shield', 'cav', 'ninja'],
    unlockGroups: ['yukimura', 'tadakatsu'],
    famedIds: ['famed_shingen', 'famed_kenshin', 'famed_tadakatsu'],
    wave5BossId: 'naito_masatoyo',
    midBossId: 'baba',
    bossId: 'katsuyori',
    gimmick: 'fence',
    maxFences: 3,
    grid: [
      'S..S..S',
      '#..#..#',
      '#..#..#',
      '#######',
      '...#...',
      '.###...',
      '.#.....',
      '.#####.',
      '.....#.',
      'x..Z##.',
    ],
    routes: [
      [[0, 0], [0, 3], [3, 3], [3, 5], [1, 5], [1, 7], [5, 7], [5, 9], [3, 9]],
      [[3, 0], [3, 5], [1, 5], [1, 7], [5, 7], [5, 9], [3, 9]],
      [[6, 0], [6, 3], [3, 3], [3, 5], [1, 5], [1, 7], [5, 7], [5, 9], [3, 9]],
    ],
    worldPos: { x: 73, y: 73 },
    lat: 34.92, lng: 137.52,
  },
  {
    id: '06_sekigahara',
    index: 5,
    faction: 'sk',
    hidden: false,
    protectBadge: '本',
    enemyColor: '#5A3A7A',
    groundColor: '#E2DCCB',
    roadColor: '#8A7A5A',
    allowedEnemies: ['zoku', 'shield', 'cav', 'ninja'],
    unlockGroups: ['masamune', 'yoshihiro'],
    famedIds: ['famed_yukimura', 'famed_masamune', 'famed_yoshihiro'],
    wave5BossId: 'shimazu_guard',
    midBossId: 'otani',
    bossId: 'mitsunari',
    gimmick: 'mist',
    grid: [
      '######S',
      '#......',
      '######.',
      '.....#.',
      '...Z##.',
      '.###...',
      '.#.....',
      '.######',
      '......#',
      'S######',
    ],
    routes: [
      [[6, 0], [0, 0], [0, 2], [5, 2], [5, 4], [3, 4]],
      [[0, 9], [6, 9], [6, 7], [1, 7], [1, 5], [3, 5], [3, 4]],
    ],
    worldPos: { x: 46, y: 84 },
    lat: 35.36, lng: 136.47,
  },
  {
    id: '07_ranse',
    index: 6,
    faction: 'mix',
    hidden: true,
    protectBadge: '天',
    enemyColor: '#8A1F1F',
    groundColor: '#E0D6C6',
    roadColor: '#5A4A42',
    allowedEnemies: ['zoku', 'shield', 'cav', 'ninja'],
    unlockGroups: [],
    famedIds: [],
    wave5BossId: 'huaxiong_c',
    midBossId: 'gaoshun',
    bossId: 'lubu',
    gimmick: 'ranse',
    grid: [
      'S######',
      '......#',
      '#######',
      '#......',
      '####...',
      '...Z###',
      '......#',
      '#######',
      '#......',
      '######S',
    ],
    routes: [
      [[0, 0], [6, 0], [6, 2], [0, 2], [0, 4], [3, 4], [3, 5]],
      [[6, 9], [0, 9], [0, 7], [6, 7], [6, 5], [3, 5]],
    ],
    worldPos: { x: 52, y: 58 },
    lat: 32.80, lng: 126.50,
  },
];const STORY_MAPS = [
  {
    id: '08_siege',
    index: 7,
    faction: 'mix',
    hidden: false,
    protectBadge: '城',
    enemyColor: '#7A3B2E',
    groundColor: '#E6DAC2',
    roadColor: '#6D6256',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    midBossId: 'zhanghe',
    bossId: 'lubu',
    gimmick: 'siege',
    grid: [
      'S######',
      '......#',
      '.####.#',
      '.#..#.#',
      '.#.Z#.#',
      '.#....#',
      '.#....#',
      '.#....#',
      '.######',
      '.......',
    ],
    routes: [
      [[0, 0], [6, 0], [6, 8], [1, 8], [1, 2], [4, 2], [4, 4], [3, 4]],
    ],
    worldPos: { x: 50, y: 50 },
  },
  {
    id: '09_escort',
    index: 8,
    faction: 'mix',
    hidden: false,
    protectBadge: '車',
    enemyColor: '#4A5D7A',
    groundColor: '#EBE0CA',
    roadColor: '#8B7755',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    midBossId: 'zhanghe',
    bossId: 'caocao',
    gimmick: 'escort',
    grid: [
      'S####.x',
      '....#.x',
      '.####..',
      '.#.....',
      '.#####.',
      '.....#.',
      '.#####.',
      '.#.....',
      '.#####Z',
      'x.....x',
    ],
    routes: [
      [[0, 0], [4, 0], [4, 2], [1, 2], [1, 4], [5, 4], [5, 6], [1, 6], [1, 8], [6, 8]],
    ],
    worldPos: { x: 50, y: 50 },
  },
  {
    id: '10_shu_mountain',
    index: 9,
    faction: 'sg',
    hidden: false,
    protectBadge: '蜀',
    enemyColor: '#5B6B46',
    groundColor: '#E4D8BC',
    roadColor: '#8B7654',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    midBossId: 'zhanghe',
    bossId: 'caocao',
    gimmick: null,
    grid: [
      'x.S###.',
      'x....#.',
      '.#####.',
      '.#.....',
      '.#####.',
      '.....#.',
      '.#####.',
      '.#....x',
      '.####Z.',
      'x.....x',
    ],
    routes: [
      [[2, 0], [5, 0], [5, 2], [1, 2], [1, 4], [5, 4], [5, 6], [1, 6], [1, 8], [5, 8]],
    ],
    worldPos: { x: 50, y: 50 },
  },
  {
    id: '11_shu_wuzhang',
    index: 10,
    faction: 'sg',
    hidden: false,
    protectBadge: '漢',
    enemyColor: '#485A7C',
    groundColor: '#E7DAC0',
    roadColor: '#917C5A',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    midBossId: 'zhanghe',
    bossId: 'caocao',
    gimmick: null,
    grid: [
      'S.....S',
      '#.....#',
      '#.###.#',
      '#######',
      '...#...',
      '.#####.',
      '.#.....',
      '.#####.',
      '.....#.',
      'x..Z##.',
    ],
    routes: [
      [[0, 0], [0, 3], [3, 3], [3, 5], [1, 5], [1, 7], [5, 7], [5, 9], [3, 9]],
      [[6, 0], [6, 3], [3, 3], [3, 5], [1, 5], [1, 7], [5, 7], [5, 9], [3, 9]],
    ],
    worldPos: { x: 50, y: 50 },
  },
  {
    id: '12_jp_castle',
    index: 11,
    faction: 'sk',
    hidden: false,
    protectBadge: '織',
    enemyColor: '#6C5646',
    groundColor: '#E3D7BF',
    roadColor: '#766A5E',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    wave5BossId: 'matsui_munenobu',
    midBossId: 'asahina',
    bossId: 'yoshimoto',
    gimmick: 'siege',
    grid: [
      '######S',
      '#......',
      '#.####.',
      '#.#..#.',
      '#.#Z.#.',
      '#....#.',
      '#....#.',
      '#....#.',
      '######.',
      '.......',
    ],
    routes: [
      [[6, 0], [0, 0], [0, 8], [5, 8], [5, 2], [2, 2], [2, 4], [3, 4]],
    ],
    worldPos: { x: 50, y: 50 },
  },
  {
    id: '13_jp_honnoji',
    index: 12,
    faction: 'sk',
    hidden: false,
    protectBadge: '信',
    enemyColor: '#7B342C',
    groundColor: '#DBD0BA',
    roadColor: '#685E54',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    wave5BossId: 'shimazu_guard',
    midBossId: 'otani',
    bossId: 'mitsunari',
    gimmick: null,
    grid: [
      'S#####x',
      '.....#.',
      '.#####.',
      '.#.....',
      '.#####.',
      '.....#.',
      '.#####.',
      '.#.....',
      '.####Z.',
      'x.....x',
    ],
    routes: [
      [[0, 0], [5, 0], [5, 2], [1, 2], [1, 4], [5, 4], [5, 6], [1, 6], [1, 8], [5, 8]],
    ],
    worldPos: { x: 50, y: 50 },
  },
  {
    id: '14_jp_river',
    index: 13,
    faction: 'sk',
    hidden: false,
    protectBadge: '織',
    enemyColor: '#3F607A',
    groundColor: '#DFDAC8',
    roadColor: '#877960',
    waterColor: '#2E5470',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    wave5BossId: 'naito_masatoyo',
    midBossId: 'baba',
    bossId: 'katsuyori',
    gimmick: null,
    grid: [
      '~S####.',
      '~....#.',
      '~#####.',
      '.#....~',
      '.#####~',
      '.....#~',
      '.#####.',
      '.#....~',
      '.####Z~',
      'x.....~',
    ],
    routes: [
      [[1, 0], [5, 0], [5, 2], [1, 2], [1, 4], [5, 4], [5, 6], [1, 6], [1, 8], [5, 8]],
    ],
    worldPos: { x: 50, y: 50 },
  },
  {
    id: '15_jp_retreat',
    index: 14,
    faction: 'sk',
    hidden: false,
    protectBadge: '織',
    enemyColor: '#5B4968',
    groundColor: '#DDD3BC',
    roadColor: '#7D6E55',
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    unlockGroups: [],
    famedIds: [],
    wave5BossId: 'naito_masatoyo',
    midBossId: 'baba',
    bossId: 'katsuyori',
    gimmick: 'escort',
    grid: [
      'S####.x',
      '....#..',
      '.####..',
      '.#.....',
      '.#####.',
      '.....#.',
      '.#####.',
      '.#.....',
      '.####Z.',
      'x.....x',
    ],
    routes: [
      [[0, 0], [4, 0], [4, 2], [1, 2], [1, 4], [5, 4], [5, 6], [1, 6], [1, 8], [5, 8]],
    ],
    worldPos: { x: 50, y: 50 },
  },
];const ALL_MAPS = [...MAPS, ...STORY_MAPS];const MAP_DATA = Object.fromEntries(ALL_MAPS.map(m => [m.id, m]));const MID_BOSSES = {
  chengyuanzhi_c: { id: 'chengyuanzhi_c', mapId: '01_kokin', isWave5: true, hp: 1200, speed: 0.45, color: '#D9B13A', defeatAnim: 'fall', skill: 'frenzy' },
  chunyuqiong: { id: 'chunyuqiong', mapId: '02_kanto', isWave5: true, hp: 3600, speed: 0.44, color: '#3B5A9A', initBlock: 5, defeatAnim: 'fall', skill: 'shield_self' },
  zhangyun: { id: 'zhangyun', mapId: '03_sekiheki', isWave5: true, hp: 4800, speed: 0.46, color: '#2B4F8C', shieldRatio: 0.22, defeatAnim: 'retreat', skill: 'summon' },
  matsui_munenobu: { id: 'matsui_munenobu', mapId: '04_okehazama', isWave5: true, hp: 4000, speed: 0.46, color: '#6A7F3A', initBlock: 4, defeatAnim: 'fall', skill: 'dash_forward' },
  naito_masatoyo: { id: 'naito_masatoyo', mapId: '05_nagashino', isWave5: true, hp: 6200, speed: 0.52, color: '#B02A2A', defeatAnim: 'fall', skill: 'dash_forward' },
  shimazu_guard: { id: 'shimazu_guard', mapId: '06_sekigahara', isWave5: true, hp: 5400, speed: 0.45, color: '#5A3A7A', initBlock: 6, defeatAnim: 'retreat', skill: 'stun_nearest' },
  huaxiong_c: { id: 'huaxiong_c', mapId: '07_ranse', isWave5: true, hp: 7500, speed: 0.50, color: '#8A1F1F', initBlock: 8, defeatAnim: 'fall', skill: 'stun_nearest' },
  zhangbao_boss: { id: 'zhangbao_boss', mapId: '01_kokin', hp: 24000, speed: 0.56, color: '#D9B13A' },
  zhanghe: { id: 'zhanghe', mapId: '02_kanto', hp: 44000, speed: 0.62, color: '#3B5A9A', initBlock: 18 },
  caimao: { id: 'caimao', mapId: '03_sekiheki', hp: 52000, speed: 0.57, color: '#2B4F8C', shieldRatio: 0.45 },
  asahina: { id: 'asahina', mapId: '04_okehazama', hp: 40000, speed: 0.56, color: '#6A7F3A' },
  baba: { id: 'baba', mapId: '05_nagashino', hp: 75000, speed: 0.60, color: '#B02A2A' },
  otani: { id: 'otani', mapId: '06_sekigahara', hp: 52000, speed: 0.54, color: '#5A3A7A' },
  gaoshun: { id: 'gaoshun', mapId: '07_ranse', hp: 62000, speed: 0.58, color: '#8A1F1F', initBlock: 20, immuneStun: true },
};const BOSSES = {
  zhangjiao: { id: 'zhangjiao', mapId: '01_kokin', hp: 62000, speed: 0.48, color: '#D9B13A' },
  yuanshao: { id: 'yuanshao', mapId: '02_kanto', hp: 65000, speed: 0.50, color: '#3B5A9A' },
  caocao: { id: 'caocao', mapId: '03_sekiheki', hp: 88000, speed: 0.56, color: '#2B4F8C' },
  yoshimoto: { id: 'yoshimoto', mapId: '04_okehazama', hp: 48000, speed: 0.46, color: '#6A7F3A', shieldRatio: 0.55 },
  katsuyori: { id: 'katsuyori', mapId: '05_nagashino', hp: 145000, speed: 0.56, color: '#B02A2A', immuneStun: true },
  mitsunari: { id: 'mitsunari', mapId: '06_sekigahara', hp: 85000, speed: 0.50, color: '#5A3A7A' },
  lubu: {
    id: 'lubu', mapId: '07_ranse', hp: 100000, speed: 0.60, color: '#8A1F1F',
    forms: [
      { form: 1, threshold: 1.0, speed: 0.60, dmgRed: 0.30, immuneStun: false, immuneRoot: false },
      { form: 2, threshold: 0.75, speed: 1.10, dmgRed: 0.0, immuneStun: false, immuneRoot: false },
      { form: 3, threshold: 0.50, speed: 0.68, dmgRed: 0.15, immuneStun: false, immuneRoot: false },
      { form: 4, threshold: 0.25, speed: 0.78, dmgRed: 0.20, immuneStun: true, immuneRoot: true },
    ],
  },
};


// === src/data/kits.js ===
// All 10 Stratagem Kits (Section 2.10) & 23 Achievements (Section 7.6)const KITS = [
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
];const ACHIEVEMENTS = [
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
];const ACHIEVEMENT_MAP = Object.fromEntries(ACHIEVEMENTS.map(a => [a.id, a]));


// === src/data/storyChapters.js ===
// Data-driven definitions for all 32 Story Mode chapters (16 Shu + 16 Oda)
// Map codes: T1=01_kokin, T2=02_kanto, T3=03_sekiheki, T4=04_okehazama, T5=05_nagashino, T6=06_sekigahara, T7=08_siege, T8=09_escortconst STORY_VOLUMES = [
  { id: 'shu_1', line: 'shu', volume: 1, title: { zh: '卷一 · 桃园', ja: '第一巻・桃園' } },
  { id: 'shu_2', line: 'shu', volume: 2, title: { zh: '卷二 · 卧龙', ja: '第二巻・臥龍' } },
  { id: 'shu_3', line: 'shu', volume: 3, title: { zh: '卷三 · 汉中王', ja: '第三巻・漢中王' } },
  { id: 'shu_4', line: 'shu', volume: 4, title: { zh: '卷四 · 遗志', ja: '第四巻・遺志' } },
  { id: 'oda_1', line: 'oda', volume: 1, title: { zh: '卷一 · 尾张', ja: '第一巻・尾張' } },
  { id: 'oda_2', line: 'oda', volume: 2, title: { zh: '卷二 · 天下布武', ja: '第二巻・天下布武' } },
  { id: 'oda_3', line: 'oda', volume: 3, title: { zh: '卷三 · 包围网', ja: '第三巻・包囲網' } },
  { id: 'oda_4', line: 'oda', volume: 4, title: { zh: '卷四 · 本能寺', ja: '第四巻・本能寺' } },
];const STORY_CHAPTERS = [
  // ==================== SHU LINE (蜀1 - 蜀16) ====================
  {
    id: 'shu_01', line: 'shu', volume: 1, chapterNum: 1,
    lat: 39.49, lng: 115.97,
    mapId: '01_kokin', protectBadge: '民', protectName: { zh: '汉室百姓', ja: '領民' }, maxWaves: 20,
    eraLoc: { zh: '184年 · 幽州涿郡', ja: '184年・幽州涿郡' },
    title: { zh: '蜀1 · 黄巾之乱', ja: '蜀1・黄巾の乱' },
    objective: { type: 'defend', desc: { zh: '守住乡里百姓，击退张角', ja: '民を守り、張角を退けよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'guanyu', 'zhangfei'],
    guests: [],
    allowedEnemies: ['zoku'],
    mechanics: { tutorialPrompts: true },
    waveEvents: [
      { wave: 7, type: 'taoyuan_gift', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'chengyuanzhi', dialogueKey: 'midboss' },
      { wave: 14, type: 'fog_tiles', count: 2, duration: 6, warn: 3 },
      { wave: 20, type: 'spawn_boss', bossId: 'zhangjiao_story', dialogueKey: 'boss' },
    ],
    midBossId: 'chengyuanzhi',
    bossId: 'zhangjiao_story',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_02', line: 'shu', volume: 1, chapterNum: 2,
    lat: 34.85, lng: 113.20,
    mapId: '08_siege', protectBadge: '盟', protectName: { zh: '联军大营', ja: '連合本陣' }, maxWaves: 20,
    eraLoc: { zh: '190年 · 司隶虎牢关', ja: '190年・司隷虎牢関' },
    title: { zh: '蜀2 · 虎牢关', ja: '蜀2・虎牢関' },
    objective: { type: 'siege', desc: { zh: '攻破虎牢关门，击退吕布', ja: '虎牢関の城門を破り、呂布を退けよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'guanyu', 'zhangfei'],
    guests: [],
    allowedEnemies: ['zoku', 'shield'],
    mechanics: { siegeGate: true },
    waveEvents: [
      { wave: 7, type: 'food_halve', waves: 3 },
      { wave: 10, type: 'spawn_midboss', bossId: 'huaxiong', dialogueKey: 'midboss' },
      { wave: 14, type: 'lubu_raid', dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'lubu_hulao', dialogueKey: 'boss' },
    ],
    midBossId: 'huaxiong',
    bossId: 'lubu_hulao',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_03', line: 'shu', volume: 1, chapterNum: 3,
    lat: 34.26, lng: 117.19,
    mapId: '02_kanto', protectBadge: '徐', protectName: { zh: '徐州军民', ja: '徐州軍民' }, maxWaves: 20,
    eraLoc: { zh: '200年 · 徐州', ja: '200年・徐州' },
    title: { zh: '蜀3 · 徐州离散', ja: '蜀3・徐州離散' },
    objective: { type: 'defend', desc: { zh: '撑过20波，掩护三人突围', ja: '20波を耐え抜き、三人の脱出を援護せよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'guanyu', 'zhangfei'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'stun_all', duration: 2, dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'yujin', dialogueKey: 'midboss' },
      { wave: 14, type: 'double_top_spawn' },
      { wave: 20, type: 'spawn_boss', bossId: 'zhangliao_boss', dialogueKey: 'boss' },
    ],
    midBossId: 'yujin',
    bossId: 'zhangliao_boss',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_04', line: 'shu', volume: 1, chapterNum: 4,
    lat: 35.57, lng: 114.55,
    mapId: '11_shu_wuzhang', protectBadge: '關', protectName: { zh: '白马营寨', ja: '白馬陣営' }, maxWaves: 20,
    eraLoc: { zh: '200年 · 白马、延津', ja: '200年・白馬・延津' },
    title: { zh: '蜀4 · 白马之围', ja: '蜀4・白馬の囲み' },
    objective: { type: 'defend', desc: { zh: '关羽单骑解围，斩颜良诛文丑', ja: '関羽単騎で囲みを解き、顔良・文丑を討て' } },
    mandatoryLoss: false,
    charPool: ['guanyu'],
    guests: ['zhangliao'],
    allowedEnemies: ['zoku', 'cav'],
    mechanics: { startGeneral: { generalId: 'guanyu', level: 2 } },
    waveEvents: [
      { wave: 7, type: 'gift_general', generalId: 'zhangliao', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'yanliang', dialogueKey: 'midboss' },
      { wave: 14, type: 'buff_general_ult_half', generalId: 'guanyu' },
      { wave: 20, type: 'spawn_boss', bossId: 'wenchou', dialogueKey: 'boss' },
    ],
    midBossId: 'yanliang',
    bossId: 'wenchou',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },

  // SHU VOL 2
  {
    id: 'shu_05', line: 'shu', volume: 2, chapterNum: 5,
    lat: 33.20, lng: 112.80,
    mapId: '10_shu_mountain', protectBadge: '劉', protectName: { zh: '新野军民', ja: '新野軍民' }, maxWaves: 20,
    eraLoc: { zh: '207年 · 南阳博望', ja: '207年・南陽博望坡' },
    title: { zh: '蜀5 · 博望坡', ja: '蜀5・博望坡' },
    objective: { type: 'defend', desc: { zh: '诱敌入谷，举火破曹军', ja: '敵を谷に誘い込み、火計で撃破せよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'guanyu', 'zhangfei', 'zhaoyun', 'zhugeliang', 'guanping'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav'],
    mechanics: { lureFireCharge: true },
    waveEvents: [
      { wave: 7, type: 'gift_general', generalId: 'zhugeliang', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'lidian', dialogueKey: 'midboss' },
      { wave: 14, type: 'unlock_action', actionId: 'lure_fire', label: { zh: '举火', ja: '火計発動' } },
      { wave: 20, type: 'spawn_boss', bossId: 'xiahoudun', dialogueKey: 'boss' },
    ],
    midBossId: 'lidian',
    bossId: 'xiahoudun',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_06', line: 'shu', volume: 2, chapterNum: 6,
    lat: 30.82, lng: 111.79,
    mapId: '09_escort', protectBadge: '民', protectName: { zh: '南迁百姓', ja: '避難民' }, maxWaves: 20,
    eraLoc: { zh: '208年 · 当阳长坂', ja: '208年・当陽長坂' },
    title: { zh: '蜀6 · 长坂坡', ja: '蜀6・長坂坡' },
    objective: { type: 'escort', desc: { zh: '护送百姓车队抵达汉津', ja: '民の車列を漢津まで護衛せよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'zhangfei', 'zhaoyun', 'liufeng', 'zhaoguang'],
    guests: [],
    allowedEnemies: ['zoku', 'cav', 'crossbow'],
    mechanics: { escortConvoy: true },
    waveEvents: [
      { wave: 7, type: 'gift_general', generalId: 'zhaoyun', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'xiahouen', dialogueKey: 'midboss' },
      { wave: 14, type: 'zhaoyun_rescue', duration: 10 },
      { wave: 17, type: 'stun_enemies', duration: 3, dialogueKey: 'event_17' },
      { wave: 20, type: 'spawn_boss', bossId: 'zhanghe_changban', dialogueKey: 'boss' },
    ],
    midBossId: 'xiahouen',
    bossId: 'zhanghe_changban',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_07', line: 'shu', volume: 2, chapterNum: 7,
    lat: 29.87, lng: 113.62,
    mapId: '03_sekiheki', protectBadge: '盟', protectName: { zh: '江东水寨', ja: '江東水軍' }, maxWaves: 20,
    eraLoc: { zh: '208年 · 长江赤壁', ja: '208年・長江赤壁' },
    title: { zh: '蜀7 · 赤壁', ja: '蜀7・赤壁' },
    objective: { type: 'defend', desc: { zh: '借东风火烧连营，败曹操', ja: '東南の風を借り、火計で曹操を破れ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'zhugeliang', 'zhaoyun', 'zhouyu', 'huanggai', 'guanping'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav'],
    mechanics: { chibiEastWind: true },
    waveEvents: [
      { wave: 7, type: 'gift_general', generalId: 'huanggai', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'caimao_story', dialogueKey: 'midboss' },
      { wave: 14, type: 'east_wind', dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'caocao_chibi', dialogueKey: 'boss' },
    ],
    midBossId: 'caimao_story',
    bossId: 'caocao_chibi',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_08', line: 'shu', volume: 2, chapterNum: 8,
    lat: 28.23, lng: 112.94,
    mapId: '08_siege', protectBadge: '蜀', protectName: { zh: '荆南前锋', ja: '荊南先鋒' }, maxWaves: 20,
    eraLoc: { zh: '209年 · 荆南长沙', ja: '209年・荊南長沙' },
    title: { zh: '蜀8 · 长沙', ja: '蜀8・長沙' },
    objective: { type: 'siege', desc: { zh: '破长沙城门，收服黄忠', ja: '長沙の城門を破り、黄忠を迎え入れよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'guanyu', 'zhugeliang', 'zhaoyun', 'guanping'],
    guests: [],
    allowedEnemies: ['zoku', 'crossbow'],
    mechanics: { siegeGate: true, duelBossQuiet: 8 },
    waveEvents: [
      { wave: 7, type: 'food_delta', amount: 40 },
      { wave: 10, type: 'spawn_midboss', bossId: 'yangling', dialogueKey: 'midboss' },
      { wave: 14, type: 'arrow_rain', interval: 6, count: 2, stun: 2 },
      { wave: 20, type: 'spawn_boss', bossId: 'huangzhong_boss', dialogueKey: 'boss' },
    ],
    midBossId: 'yangling',
    bossId: 'huangzhong_boss',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },

  // SHU VOL 3
  {
    id: 'shu_09', line: 'shu', volume: 3, chapterNum: 9,
    lat: 30.98, lng: 104.28,
    mapId: '10_shu_mountain', protectBadge: '蜀', protectName: { zh: '涪城大营', ja: '涪城本陣' }, maxWaves: 20,
    eraLoc: { zh: '214年 · 益州雒城', ja: '214年・益州雒城' },
    title: { zh: '蜀9 · 落凤坡', ja: '蜀9・落鳳坡' },
    objective: { type: 'defend', desc: { zh: '攻破伏兵，夺取雒城', ja: '伏兵を撃破し、雒城を奪取せよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'huangzhong', 'zhaoyun', 'huangxu', 'guanping'],
    guests: ['pangtong'],
    allowedEnemies: ['zoku', 'crossbow', 'shield'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'buff_general', generalId: 'pangtong', atkBuff: 0.2 },
      { wave: 10, type: 'spawn_midboss', bossId: 'wulan', dialogueKey: 'midboss' },
      { wave: 14, type: 'remove_general_from_pool', generalId: 'pangtong', debuffAtk: -0.15, debuffWaves: 2, reboundAtk: 0.30, dialogueKey: 'event_14' },
      { wave: 17, type: 'gift_general', generalId: 'zhugeliang', dialogueKey: 'event_17' },
      { wave: 20, type: 'spawn_boss', bossId: 'zhangren', dialogueKey: 'boss' },
    ],
    midBossId: 'wulan',
    bossId: 'zhangren',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_10', line: 'shu', volume: 3, chapterNum: 10,
    lat: 32.32, lng: 105.69,
    mapId: '08_siege', protectBadge: '蜀', protectName: { zh: '葭萌关', ja: '葭萌関' }, maxWaves: 20,
    eraLoc: { zh: '214年 · 葭萌关', ja: '214年・葭萌関' },
    title: { zh: '蜀10 · 葭萌关', ja: '蜀10・葭萌関' },
    objective: { type: 'siege', desc: { zh: '挑灯夜战，收服马超', ja: '夜戦を制し、馬超を帰順させよ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'zhangfei', 'zhugeliang', 'huangzhong', 'guanping'],
    guests: [],
    allowedEnemies: ['zoku', 'cav'],
    mechanics: { siegeGate: true },
    waveEvents: [
      { wave: 7, type: 'buff_general', generalId: 'zhangfei', atkSpeedBuff: 0.2 },
      { wave: 10, type: 'spawn_midboss', bossId: 'madai_boss', dialogueKey: 'midboss' },
      { wave: 14, type: 'night_darkness', torchCost: 20, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'machao_boss', dialogueKey: 'boss' },
    ],
    midBossId: 'madai_boss',
    bossId: 'machao_boss',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_11', line: 'shu', volume: 3, chapterNum: 11,
    lat: 33.12, lng: 106.67,
    mapId: '10_shu_mountain', protectBadge: '蜀', protectName: { zh: '定军大营', ja: '定軍本陣' }, maxWaves: 20,
    eraLoc: { zh: '219年 · 汉中定军山', ja: '219年・漢中定軍山' },
    title: { zh: '蜀11 · 定军山', ja: '蜀11・定軍山' },
    objective: { type: 'defend', desc: { zh: '占领高地，斩杀夏侯渊', ja: '高地を確保し、夏侯淵を討ち取れ' } },
    mandatoryLoss: false,
    charPool: ['liubei', 'huangzhong', 'zhugeliang', 'zhaoyun', 'huangxu', 'guanping'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav'],
    mechanics: { highlandCells: [[1, 3], [2, 3], [1, 5], [2, 5]] },
    waveEvents: [
      { wave: 7, type: 'mark_highland' },
      { wave: 10, type: 'spawn_midboss', bossId: 'xiahoushang', dialogueKey: 'midboss' },
      { wave: 14, type: 'all_atkspd_buff', amount: 0.4, duration: 15, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'xiahouyuan', dialogueKey: 'boss' },
    ],
    midBossId: 'xiahoushang',
    bossId: 'xiahouyuan',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_12', line: 'shu', volume: 3, chapterNum: 12,
    lat: 33.16, lng: 106.75,
    mapId: '02_kanto', protectBadge: '漢', protectName: { zh: '汉水空营', ja: '漢水陣営' }, maxWaves: 20,
    eraLoc: { zh: '219年 · 汉水', ja: '219年・漢水' },
    title: { zh: '蜀12 · 汉水空营', ja: '蜀12・漢水空営' },
    objective: { type: 'defend', desc: { zh: '救回黄忠，空营退徐晃', ja: '黄忠を救出し、空営の計で徐晃を退けよ' } },
    mandatoryLoss: false,
    charPool: ['zhaoyun', 'huangzhong', 'liubei', 'zhaoguang', 'huangxu'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'gift_general', generalId: 'huangzhong', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'zhanghe_hanshui', dialogueKey: 'midboss' },
      { wave: 14, type: 'unlock_action', actionId: 'empty_camp', label: { zh: '空营计', ja: '空営の計' }, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'xuhuang', dialogueKey: 'boss' },
    ],
    midBossId: 'zhanghe_hanshui',
    bossId: 'xuhuang',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },

  // SHU VOL 4
  {
    id: 'shu_13', line: 'shu', volume: 4, chapterNum: 13,
    lat: 30.70, lng: 111.75,
    mapId: '09_escort', protectBadge: '關', protectName: { zh: '麦城残部', ja: '麦城残兵' }, maxWaves: 20,
    eraLoc: { zh: '219年冬 · 荆州麦城', ja: '219年冬・荊州麦城' },
    title: { zh: '蜀13 · 麦城', ja: '蜀13・麦城' },
    objective: { type: 'escort', desc: { zh: '护送廖化突围求援（必败之局，护送成功即过）', ja: '廖化の脱出を護衛せよ（必敗の戦、護送成功で突破）' } },
    mandatoryLoss: true,
    charPool: ['guanyu', 'guanping'],
    guests: [],
    allowedEnemies: ['zoku', 'cav', 'ninja'],
    mechanics: { escortConvoy: true, foodDrainPerWave: 5 },
    waveEvents: [
      { wave: 7, type: 'white_cloak_wave', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'panzhang', dialogueKey: 'midboss' },
      { wave: 14, type: 'morale_collapse' },
      { wave: 20, type: 'spawn_boss', bossId: 'lumeng', dialogueKey: 'boss' },
    ],
    midBossId: 'panzhang',
    bossId: 'lumeng',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_14', line: 'shu', volume: 4, chapterNum: 14,
    lat: 30.53, lng: 111.43,
    mapId: '03_sekiheki', protectBadge: '蜀', protectName: { zh: '夷陵连营', ja: '夷陵連営' }, maxWaves: 20,
    eraLoc: { zh: '222年 · 猇亭夷陵', ja: '222年・猇亭夷陵' },
    title: { zh: '蜀14 · 夷陵', ja: '蜀14・夷陵' },
    objective: { type: 'survive', desc: { zh: '撑过20波，退至白帝城', ja: '20波を耐え抜き、白帝城へ退却せよ' } },
    mandatoryLoss: true,
    charPool: ['liubei', 'huangzhong', 'zhangbao', 'huangxu'],
    guests: [],
    allowedEnemies: ['zoku', 'crossbow', 'cav'],
    mechanics: { campFireInterval: 8 },
    waveEvents: [
      { wave: 7, type: 'huangzhong_last_stand', endWave: 12, dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'zhuran', dialogueKey: 'midboss' },
      { wave: 14, type: 'enable_camp_fire' },
      { wave: 18, type: 'gift_general', generalId: 'zhaoyun' },
      { wave: 20, type: 'spawn_boss', bossId: 'luxun', dialogueKey: 'boss' },
    ],
    midBossId: 'zhuran',
    bossId: 'luxun',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_15', line: 'shu', volume: 4, chapterNum: 15,
    lat: 35.00, lng: 105.95,
    mapId: '10_shu_mountain', protectBadge: '漢', protectName: { zh: '街亭粮道', ja: '街亭糧道' }, maxWaves: 20,
    eraLoc: { zh: '228年 · 陇西街亭', ja: '228年・隴西街亭' },
    title: { zh: '蜀15 · 街亭', ja: '蜀15・街亭' },
    objective: { type: 'defend', desc: { zh: '守住要道，全军退回汉中', ja: '要衝を守り、全軍を漢中へ撤退させよ' } },
    mandatoryLoss: false,
    charPool: ['zhugeliang', 'zhaoyun', 'weiyan', 'jiangwei', 'zhaoguang'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    mechanics: { hillCells: [[1, 1], [2, 1], [1, 2], [2, 2]] },
    waveEvents: [
      { wave: 7, type: 'unlock_hill_cells', dialogueKey: 'event_7' },
      { wave: 8, type: 'gift_general', generalId: 'jiangwei' },
      { wave: 10, type: 'hill_water_cut', midBossId: 'simazhao' },
      { wave: 14, type: 'unlock_action', actionId: 'empty_camp_paid', cost: 30, label: { zh: '空城计(30糧)', ja: '空城の計(30糧)' }, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'zhanghe_old', dialogueKey: 'boss' },
    ],
    midBossId: 'simazhao',
    bossId: 'zhanghe_old',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'shu_16', line: 'shu', volume: 4, chapterNum: 16,
    lat: 34.27, lng: 107.62,
    mapId: '11_shu_wuzhang', protectBadge: '漢', protectName: { zh: '五丈大营', ja: '五丈大営' }, maxWaves: 30,
    eraLoc: { zh: '234年秋 · 渭南五丈原', ja: '234年秋・渭南五丈原' },
    title: { zh: '蜀16 · 五丈原（终章）', ja: '蜀16・五丈原（終章）' },
    objective: { type: 'defend', desc: { zh: '死守30波，守护七星灯', ja: '30波を守り抜き、七星灯を護れ' } },
    mandatoryLoss: false,
    charPool: ['zhugeliang', 'jiangwei', 'weiyan', 'madai'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav', 'crossbow'],
    mechanics: { sevenStarLamp: true },
    waveEvents: [
      { wave: 7, type: 'food_prod_buff', mult: 0.5 },
      { wave: 10, type: 'spawn_midboss', bossId: 'guohuai', dialogueKey: 'midboss' },
      { wave: 14, type: 'burn_all_enemies', dialogueKey: 'event_14' },
      { wave: 17, type: 'rain_extinguish', dialogueKey: 'event_17' },
      { wave: 20, type: 'spawn_midboss', bossId: 'simayi_probe' },
      { wave: 21, type: 'start_seven_star_lamp' },
      { wave: 25, type: 'weiyan_lamp_check', dialogueKey: 'event_25' },
      { wave: 30, type: 'spawn_boss', bossId: 'simayi_final', dialogueKey: 'boss' },
    ],
    midBossId: 'guohuai',
    bossId: 'simayi_final',
    ifEnding: {
      id: 'shu_if',
      title: { zh: '星落不陨', ja: '星落ちず' },
      rewardTitle: { zh: '续汉', ja: '続漢' },
      rewardPortrait: 'zhugeliang_if',
    },
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },

  // ==================== ODA LINE (织1 - 织16) ====================
  {
    id: 'oda_01', line: 'oda', volume: 1, chapterNum: 1,
    lat: 34.98, lng: 136.97,
    mapId: '12_jp_castle', protectBadge: '織', protectName: { zh: '那古野城', ja: '那古野城' }, maxWaves: 20,
    eraLoc: { zh: '1554年 · 尾张知多', ja: '1554年・尾張知多' },
    title: { zh: '织1 · 村木砦', ja: '織1・村木砦' },
    objective: { type: 'siege', desc: { zh: '打破今川寨门，攻克村木砦', ja: '今川の砦門を破り、村木砦を攻略せよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'toshiie', 'nagahide'],
    guests: [],
    allowedEnemies: ['zoku'],
    mechanics: { siegeGate: true, tutorialPrompts: true },
    waveEvents: [
      { wave: 7, type: 'cannon_volley_unlock', foodDelta: 40, dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'east_gate_guard', dialogueKey: 'midboss' },
      { wave: 14, type: 'all_atkspd_buff', amount: 0.3, duration: 20 },
      { wave: 20, type: 'spawn_boss', bossId: 'muraki_lord', dialogueKey: 'boss' },
    ],
    midBossId: 'east_gate_guard',
    bossId: 'muraki_lord',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_02', line: 'oda', volume: 1, chapterNum: 2,
    lat: 35.21, lng: 136.90,
    mapId: '14_jp_river', protectBadge: '織', protectName: { zh: '清洲城', ja: '清洲城' }, maxWaves: 20,
    eraLoc: { zh: '1556年 · 尾张稻生', ja: '1556年・尾張稲生' },
    title: { zh: '织2 · 稻生', ja: '織2・稲生' },
    objective: { type: 'defend', desc: { zh: '平定信胜叛乱，击败柴田胜家', ja: '信勝の謀反を鎮め、柴田勝家を退けよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'toshiie', 'nagahide'],
    guests: [],
    allowedEnemies: ['zoku', 'shield'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'mud_rain', atkSpdPenalty: -0.1 },
      { wave: 10, type: 'spawn_midboss', bossId: 'hayashi_michitomo', dialogueKey: 'midboss' },
      { wave: 14, type: 'unlock_action', actionId: 'nobunaga_roar', label: { zh: '一喝', ja: '一喝' }, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'katsuie_boss', dialogueKey: 'boss' },
    ],
    midBossId: 'hayashi_michitomo',
    bossId: 'katsuie_boss',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_03', line: 'oda', volume: 1, chapterNum: 3,
    lat: 35.33, lng: 136.85,
    mapId: '15_jp_retreat', protectBadge: '織', protectName: { zh: '清洲本阵', ja: '清洲本陣' }, maxWaves: 20,
    eraLoc: { zh: '1558年 · 尾张浮野', ja: '1558年・尾張浮野' },
    title: { zh: '织3 · 浮野', ja: '織3・浮野' },
    objective: { type: 'defend', desc: { zh: '击破岩仓织田家，统一尾张', ja: '岩倉織田家を破り、尾張を統一せよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'toshiie', 'nagahide', 'katsuie'],
    guests: [],
    allowedEnemies: ['zoku', 'crossbow'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'cannon_bow_duel_buff', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'hayashi_yashichiro', dialogueKey: 'midboss' },
      { wave: 14, type: 'clear_one_lane' },
      { wave: 20, type: 'spawn_boss', bossId: 'oda_nobukata', dialogueKey: 'boss' },
    ],
    midBossId: 'hayashi_yashichiro',
    bossId: 'oda_nobukata',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_04', line: 'oda', volume: 1, chapterNum: 4,
    lat: 35.05, lng: 136.97,
    mapId: '04_okehazama', protectBadge: '織', protectName: { zh: '善照寺砦', ja: '善照寺砦' }, maxWaves: 20,
    eraLoc: { zh: '1560年 · 尾张桶狭间', ja: '1560年・尾張桶狭間' },
    title: { zh: '织4 · 桶狭间', ja: '織4・桶狭間' },
    objective: { type: 'defend', desc: { zh: '突袭本阵，讨取今川义元', ja: '本陣を急襲し、今川義元を討ち取れ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'hideyoshi', 'nagahide'],
    guests: ['toshiie'],
    allowedEnemies: ['zoku', 'shield', 'ninja'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'enemy_count_up', mult: 0.2, dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'matsui_munenobu', dialogueKey: 'midboss' },
      { wave: 14, type: 'okehazama_storm' },
      { wave: 20, type: 'spawn_boss', bossId: 'yoshimoto_story', dialogueKey: 'boss' },
    ],
    midBossId: 'matsui_munenobu',
    bossId: 'yoshimoto_story',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },

  // ODA VOL 2
  {
    id: 'oda_05', line: 'oda', volume: 2, chapterNum: 5,
    lat: 35.34, lng: 136.66,
    mapId: '14_jp_river', protectBadge: '織', protectName: { zh: '墨俣前阵', ja: '墨俣先鋒' }, maxWaves: 20,
    eraLoc: { zh: '1561年 · 美浓森部', ja: '1561年・美濃森部' },
    title: { zh: '织5 · 森部', ja: '織5・森部' },
    objective: { type: 'defend', desc: { zh: '让利家立功归参，破斋藤军', ja: '利家に功を立てさせ帰参を果たし、斎藤軍を破れ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'hideyoshi', 'katsuie', 'nagahide', 'toshiie'],
    guests: [],
    allowedEnemies: ['zoku', 'shield'],
    mechanics: { toshiieProbationKills: 30 },
    waveEvents: [
      { wave: 7, type: 'river_slow', slow: 0.2 },
      { wave: 10, type: 'spawn_midboss', bossId: 'adachi_rokubei', dialogueKey: 'midboss' },
      { wave: 14, type: 'toshiie_pardon', dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'hibino_kiyozane', dialogueKey: 'boss' },
    ],
    midBossId: 'adachi_rokubei',
    bossId: 'hibino_kiyozane',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_06', line: 'oda', volume: 2, chapterNum: 6,
    lat: 35.43, lng: 136.78,
    mapId: '12_jp_castle', protectBadge: '織', protectName: { zh: '美浓阵地', ja: '美濃陣地' }, maxWaves: 20,
    eraLoc: { zh: '1567年 · 美浓稻叶山', ja: '1567年・美濃稲葉山' },
    title: { zh: '织6 · 稻叶山城', ja: '織6・稲葉山城' },
    objective: { type: 'siege', desc: { zh: '攻破天下险城稻叶山', ja: '難攻不落の稲葉山城を攻略せよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'hideyoshi', 'katsuie', 'toshiie', 'nagahide'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'crossbow'],
    mechanics: { siegeGate: true },
    waveEvents: [
      { wave: 7, type: 'enemy_hp_debuff', amount: 0.15 },
      { wave: 10, type: 'spawn_midboss', bossId: 'nagai_michitoshi', dialogueKey: 'midboss' },
      { wave: 14, type: 'gourd_flank', dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'saito_tatsuoki', dialogueKey: 'boss' },
    ],
    midBossId: 'nagai_michitoshi',
    bossId: 'saito_tatsuoki',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_07', line: 'oda', volume: 2, chapterNum: 7,
    lat: 35.15, lng: 136.16,
    mapId: '06_sekigahara', protectBadge: '織', protectName: { zh: '上洛本阵', ja: '上洛本陣' }, maxWaves: 20,
    eraLoc: { zh: '1568年 · 近江', ja: '1568年・近江' },
    title: { zh: '织7 · 观音寺城', ja: '織7・観音寺城' },
    objective: { type: 'defend', desc: { zh: '攻破六角军，打通上洛之路', ja: '六角軍を破り、上洛の道を開け' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'hideyoshi', 'katsuie', 'toshiie', 'nagahide'],
    guests: [],
    allowedEnemies: ['zoku', 'cav', 'crossbow'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'food_delta', amount: 60 },
      { wave: 10, type: 'spawn_midboss', bossId: 'yoshida_izumo', dialogueKey: 'midboss' },
      { wave: 14, type: 'night_darkness', torchCost: 20, torchAtkSpdBuff: 0.3, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'rokkaku_jotei', dialogueKey: 'boss' },
    ],
    midBossId: 'yoshida_izumo',
    bossId: 'rokkaku_jotei',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_08', line: 'oda', volume: 2, chapterNum: 8,
    lat: 35.66, lng: 136.08,
    mapId: '15_jp_retreat', protectBadge: '織', protectName: { zh: '撤退本阵', ja: '撤退本隊' }, maxWaves: 20,
    eraLoc: { zh: '1570年 · 越前金崎', ja: '1570年・越前金ヶ崎' },
    title: { zh: '织8 · 金崎', ja: '織8・金ヶ崎' },
    objective: { type: 'escort', desc: { zh: '护送信长撤回京都', ja: '信長の京都撤退を護衛せよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'hideyoshi', 'ieyasu', 'toshiie', 'katsuie'],
    guests: [],
    allowedEnemies: ['zoku', 'cav', 'ninja'],
    mechanics: { escortConvoy: true },
    waveEvents: [
      { wave: 7, type: 'azai_betrayal', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'yamazaki_yoshiie', dialogueKey: 'midboss' },
      { wave: 14, type: 'nobunaga_retreat_rearguard', dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'asakura_kagetake', dialogueKey: 'boss' },
    ],
    midBossId: 'yamazaki_yoshiie',
    bossId: 'asakura_kagetake',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },

  // ODA VOL 3
  {
    id: 'oda_09', line: 'oda', volume: 3, chapterNum: 9,
    lat: 35.43, lng: 136.32,
    mapId: '14_jp_river', protectBadge: '織', protectName: { zh: '织田本阵', ja: '織田本陣' }, maxWaves: 20,
    eraLoc: { zh: '1570年 · 近江姊川', ja: '1570年・近江姉川' },
    title: { zh: '织9 · 姊川', ja: '織9・姉川' },
    objective: { type: 'defend', desc: { zh: '击破浅井、朝仓联军', ja: '浅井・朝倉連合軍を撃破せよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'ieyasu', 'tadakatsu', 'hideyoshi', 'toshiie'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'cav'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'enemy_speed_buff', mult: 0.25 },
      { wave: 10, type: 'spawn_midboss', bossId: 'isono_kazumasa', dialogueKey: 'midboss' },
      { wave: 14, type: 'ieyasu_flank', vulnBonus: 0.4, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'magara_naotaka', dialogueKey: 'boss' },
    ],
    midBossId: 'isono_kazumasa',
    bossId: 'magara_naotaka',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_10', line: 'oda', volume: 3, chapterNum: 10,
    lat: 34.77, lng: 137.72,
    mapId: '15_jp_retreat', protectBadge: '徳', protectName: { zh: '滨松城', ja: '浜松城' }, maxWaves: 20,
    eraLoc: { zh: '1572年 · 远江三方原', ja: '1572年・遠江三方ヶ原' },
    title: { zh: '织10 · 三方原', ja: '織10・三方ヶ原' },
    objective: { type: 'escort', desc: { zh: '护送家康退回滨松城', ja: '家康を浜松城まで護衛せよ' } },
    mandatoryLoss: false,
    charPool: ['ieyasu', 'tadakatsu'],
    guests: [],
    allowedEnemies: ['zoku', 'cav'],
    mechanics: { escortConvoy: true },
    waveEvents: [
      { wave: 7, type: 'stun_low_troops', duration: 3 },
      { wave: 10, type: 'spawn_midboss', bossId: 'yamagata_masakage', dialogueKey: 'midboss' },
      { wave: 14, type: 'stun_enemies', duration: 6, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'shingen_story', dialogueKey: 'boss' },
    ],
    midBossId: 'yamagata_masakage',
    bossId: 'shingen_story',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_11', line: 'oda', volume: 3, chapterNum: 11,
    lat: 35.46, lng: 136.28,
    mapId: '12_jp_castle', protectBadge: '織', protectName: { zh: '虎御前山', ja: '虎御前山' }, maxWaves: 20,
    eraLoc: { zh: '1573年 · 近江小谷', ja: '1573年・近江小谷城' },
    title: { zh: '织11 · 小谷城', ja: '織11・小谷城' },
    objective: { type: 'siege', desc: { zh: '攻破小谷城，接出阿市母女', ja: '小谷城を落とし、お市の方を救出せよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'hideyoshi', 'katsuie', 'toshiie', 'nagahide', 'nobutada'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'crossbow'],
    mechanics: { siegeGate: true },
    waveEvents: [
      { wave: 7, type: 'food_delta', amount: 50 },
      { wave: 10, type: 'spawn_midboss', bossId: 'azai_hisamasa', dialogueKey: 'midboss' },
      { wave: 14, type: 'spawn_oichi_escort', dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'azai_nagamasa', dialogueKey: 'boss' },
    ],
    midBossId: 'azai_hisamasa',
    bossId: 'azai_nagamasa',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_12', line: 'oda', volume: 3, chapterNum: 12,
    lat: 34.92, lng: 137.52,
    mapId: '05_nagashino', protectBadge: '織', protectName: { zh: '长篠设乐原', ja: '設楽原本陣' }, maxWaves: 20,
    eraLoc: { zh: '1575年 · 三河设乐原', ja: '1575年・三河設楽原' },
    title: { zh: '织12 · 长篠', ja: '織12・長篠' },
    objective: { type: 'defend', desc: { zh: '设马防栅，破武田骑马队', ja: '馬防柵を築き、武田騎馬隊を撃破せよ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'ieyasu', 'tadakatsu', 'hideyoshi', 'katsuie', 'nobutada'],
    guests: [],
    allowedEnemies: ['cav', 'zoku'],
    mechanics: { fences: 3, cannonVolley: true },
    waveEvents: [
      { wave: 7, type: 'all_atk_buff', amount: 0.2, dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'yamagata_masakage', dialogueKey: 'midboss' },
      { wave: 14, type: 'stop_enemy_heal' },
      { wave: 20, type: 'spawn_boss', bossId: 'katsuyori_story', dialogueKey: 'boss' },
    ],
    midBossId: 'yamagata_masakage',
    bossId: 'katsuyori_story',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },

  // ODA VOL 4
  {
    id: 'oda_13', line: 'oda', volume: 4, chapterNum: 13,
    lat: 36.49, lng: 136.50,
    mapId: '14_jp_river', protectBadge: '織', protectName: { zh: '北陆前线', ja: '北陸前線' }, maxWaves: 20,
    eraLoc: { zh: '1577年 · 加贺手取川', ja: '1577年・加賀手取川' },
    title: { zh: '织13 · 手取川', ja: '織13・手取川' },
    objective: { type: 'survive', desc: { zh: '撑过20波，渡河撤退（必败之局，撑过即过）', ja: '20波を耐え抜き、渡河撤退せよ（必敗の戦、生存で突破）' } },
    mandatoryLoss: true,
    charPool: ['katsuie', 'toshiie', 'nagahide', 'hideyoshi'],
    guests: [],
    allowedEnemies: ['zoku', 'cav', 'ninja'],
    mechanics: { floodBackInterval: 8 },
    waveEvents: [
      { wave: 7, type: 'remove_general_from_pool', generalId: 'hideyoshi', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'saito_tomonobu', dialogueKey: 'midboss' },
      { wave: 14, type: 'enable_flood_back' },
      { wave: 20, type: 'spawn_boss', bossId: 'kenshin_story', dialogueKey: 'boss' },
    ],
    midBossId: 'saito_tomonobu',
    bossId: 'kenshin_story',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_14', line: 'oda', volume: 4, chapterNum: 14,
    lat: 34.65, lng: 135.46,
    mapId: '06_sekigahara', protectBadge: '織', protectName: { zh: '堺港水寨', ja: '堺港水軍' }, maxWaves: 20,
    eraLoc: { zh: '1578年 · 摄津木津川口', ja: '1578年・摂津木津川口' },
    title: { zh: '织14 · 木津川口', ja: '織14・木津川口' },
    objective: { type: 'defend', desc: { zh: '封锁本愿寺海路，破毛利水军', ja: '本願寺の海路を封鎖し、毛利水軍を破れ' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'nagahide'],
    guests: ['yoshitaka'],
    allowedEnemies: ['zoku', 'crossbow'],
    mechanics: { fireArrowInterval: 7 },
    waveEvents: [
      { wave: 7, type: 'enemy_hp_buff', amount: 0.1 },
      { wave: 10, type: 'spawn_midboss', bossId: 'nomi_munekatsu', dialogueKey: 'midboss' },
      { wave: 14, type: 'ironclad_cells', cells: [[1, 1], [2, 1], [1, 4], [2, 4]], cannonBonus: 0.3, dialogueKey: 'event_14' },
      { wave: 20, type: 'spawn_boss', bossId: 'murakami_motoyoshi', dialogueKey: 'boss' },
    ],
    midBossId: 'nomi_munekatsu',
    bossId: 'murakami_motoyoshi',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_15', line: 'oda', volume: 4, chapterNum: 15,
    lat: 35.65, lng: 138.78,
    mapId: '04_okehazama', protectBadge: '織', protectName: { zh: '甲斐前阵', ja: '甲斐先鋒' }, maxWaves: 20,
    eraLoc: { zh: '1582年 · 甲斐天目山', ja: '1582年・甲斐天目山' },
    title: { zh: '织15 · 天目山', ja: '織15・天目山' },
    objective: { type: 'defend', desc: { zh: '信忠独当一面，终结武田氏', ja: '信忠の初陣で武田氏を滅ぼせ' } },
    mandatoryLoss: false,
    charPool: ['nobutada', 'ieyasu'],
    guests: ['kazumasu'],
    allowedEnemies: ['zoku', 'shield', 'cav'],
    mechanics: {},
    waveEvents: [
      { wave: 7, type: 'enemy_defect_wave', dialogueKey: 'event_7' },
      { wave: 10, type: 'spawn_midboss', bossId: 'nishina_morinobu', dialogueKey: 'midboss' },
      { wave: 14, type: 'narrow_pass_spear_buff', bonus: 0.5 },
      { wave: 20, type: 'spawn_boss', bossId: 'tsuchiya_masatsune', dialogueKey: 'boss' },
    ],
    midBossId: 'nishina_morinobu',
    bossId: 'tsuchiya_masatsune',
    firstClearReward: { iron: 20, fragments: 3, famedPick: 0 },
  },
  {
    id: 'oda_16', line: 'oda', volume: 4, chapterNum: 16,
    lat: 35.01, lng: 135.75,
    mapId: '13_jp_honnoji', protectBadge: '信', protectName: { zh: '本能寺', ja: '本能寺' }, maxWaves: 30,
    eraLoc: { zh: '1582年6月2日 · 京都', ja: '1582年6月2日・京都' },
    title: { zh: '织16 · 本能寺（终章）', ja: '織16・本能寺（終章）' },
    objective: { type: 'defend', desc: { zh: '死守寺门30波，打通后路', ja: '30波を耐え抜き、本能寺の活路を開け' } },
    mandatoryLoss: false,
    charPool: ['nobunaga', 'nobutada', 'ranmaru'],
    guests: [],
    allowedEnemies: ['zoku', 'shield', 'crossbow', 'ninja'],
    mechanics: { honnojiEscape: true, templeFireInterval: 10 },
    waveEvents: [
      { wave: 7, type: 'buff_general', generalId: 'nobutada', atkBuff: 0.3 },
      { wave: 10, type: 'spawn_midboss', bossId: 'akechi_hidemitsu', dialogueKey: 'midboss' },
      { wave: 14, type: 'enable_temple_fire', dialogueKey: 'event_14' },
      { wave: 17, type: 'ranmaru_last_stand', dialogueKey: 'event_17' },
      { wave: 20, type: 'spawn_midboss', bossId: 'saito_toshimitsu' },
      { wave: 21, type: 'start_escape_path' },
      { wave: 30, type: 'spawn_boss', bossId: 'akechi_mitsuhide', dialogueKey: 'boss' },
    ],
    midBossId: 'akechi_hidemitsu',
    bossId: 'akechi_mitsuhide',
    ifEnding: {
      id: 'oda_if',
      title: { zh: '信长生还', ja: '信長生還' },
      rewardTitle: { zh: '第六天', ja: '第六天' },
      rewardPortrait: 'nobunaga_if',
    },
    firstClearReward: { iron: 20, fragments: 3, famedPick: 1 },
  },
];const STORY_CHAPTER_MAP = Object.fromEntries(STORY_CHAPTERS.map(c => [c.id, c]));


// === src/engine/save.js ===
const SAVE_KEY = 'ichiji_tosen_save_v1';const BATTLE_SAVE_KEY = 'ichiji_tosen_battle_v1';const SAVE_VERSION = 1;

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
}function createDefaultSave() {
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
}function migrateSave(raw) {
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
}function loadSave() {
  const st = getStorage();
  try {
    const raw = st.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    return migrateSave(JSON.parse(raw));
  } catch (err) {
    return createDefaultSave();
  }
}function writeSave(save) {
  const st = getStorage();
  save.updatedAt = Date.now();
  try {
    st.setItem(SAVE_KEY, JSON.stringify(save));
    return true;
  } catch (err) {
    return false;
  }
}function loadBattleSave() {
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
}function writeBattleSave(snapshot) {
  const st = getStorage();
  if (!snapshot) {
    st.removeItem(BATTLE_SAVE_KEY);
    return;
  }
  try {
    snapshot.savedAt = Date.now();
    st.setItem(BATTLE_SAVE_KEY, JSON.stringify(snapshot));
  } catch (_) {}
}function clearBattleSave() {
  getStorage().removeItem(BATTLE_SAVE_KEY);
}function clearAllSaves() {
  const st = getStorage();
  st.removeItem(SAVE_KEY);
  st.removeItem(BATTLE_SAVE_KEY);
  return createDefaultSave();
}function exportFullSave() {
  return JSON.stringify({
    meta: loadSave(),
    battle: loadBattleSave(),
  }, null, 2);
}function importFullSave(jsonStr) {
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

// ---------- Progression Helpers ----------function isMapUnlocked(save, mapId) {
  const idx = MAPS.findIndex(m => m.id === mapId);
  if (idx <= 0) return true;
  if (mapId === '07_ranse') {
    return Boolean(save.mapProgress['06_sekigahara']?.cleared);
  }
  // Standard campaign: 01->02->03->04->05->06
  const prevMap = MAPS[idx - 1];
  return Boolean(save.mapProgress[prevMap.id]?.cleared);
}function isDifficultyUnlocked(save, mapId, diff) {
  if (diff === 'normal') return isMapUnlocked(save, mapId);
  const prog = save.mapProgress[mapId];
  if (!prog || !prog.cleared) return false;
  if (diff === 'hard') return true;
  if (diff === 'shura') return prog.bestDiff === 'hard' || prog.bestDiff === 'shura';
  return false;
}function isEndlessUnlocked(save) {
  return ['01_kokin', '02_kanto', '03_sekiheki', '04_okehazama', '05_nagashino', '06_sekigahara']
    .every(id => Boolean(save.mapProgress[id]?.cleared));
}function isStoryChapterUnlocked(save, chapterId) {
  const ch = STORY_CHAPTER_MAP[chapterId];
  if (!ch) return false;
  if (ch.chapterNum <= 1) return true;
  const prevId = `${ch.line}_${String(ch.chapterNum - 1).padStart(2, '0')}`;
  return Boolean(save.storyProgress?.[prevId]?.cleared);
}function recordStoryClear(save, chapterId, stars = 3, isIfEnding = false) {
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
}function getStoryLineStars(save, line) {
  let total = 0;
  let max = 0;
  for (const ch of STORY_CHAPTERS) {
    if (ch.line !== line) continue;
    max += 3;
    total += save.storyProgress?.[ch.id]?.stars || 0;
  }
  return { total, max };
}function getWeaponStats(weapon, generalId = null) {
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
}function getGeneralEquippedWeapon(save, generalId) {
  return save.weapons.find(w => w.equippedTo === generalId) || null;
}function equipWeapon(save, weaponUid, generalId) {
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
}function unequipWeapon(save, weaponUid) {
  const weapon = save.weapons.find(w => w.uid === weaponUid);
  if (!weapon) return;
  weapon.equippedTo = null;
  writeSave(save);
}function dismantleWeapon(save, weaponUid) {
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
}function addWeaponToInventory(save, { templateId, quality, affix = null }) {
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
}function enhanceWeapon(save, weaponUid) {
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
}function craftFamedWeapon(save, famedId) {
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
}function unlockAchievement(save, achId) {
  if (!ACHIEVEMENT_MAP[achId]) return false;
  if (save.achievements.includes(achId)) return false;
  save.achievements.push(achId);
  save.iron += ACHIEVEMENT_MAP[achId].iron;
  return true;
}function recordCodexGeneral(save, generalId) {
  if (!GENERAL_MAP[generalId]) return;
  if (!save.codexSeen.generals.includes(generalId)) {
    save.codexSeen.generals.push(generalId);
  }
  const allMains = Object.values(GENERAL_MAP).filter(g => g.isMain).map(g => g.id);
  if (allMains.every(id => save.codexSeen.generals.includes(id))) {
    unlockAchievement(save, 'all_mains');
  }
}function recordCodexBond(save, bondId) {
  if (!save.codexSeen.bonds.includes(bondId)) {
    save.codexSeen.bonds.push(bondId);
  }
  if (save.codexSeen.bonds.length >= 21) {
    unlockAchievement(save, 'all_bonds');
  }
}


// === src/render/assets.js ===
// Preloads Sumi-e x Ukiyo-e artwork assets from ./assets/
// Gracefully falls back if offline/not yet loaded; zero 404s.

const ASSET_BASE = './assets';const ASSETS = {
  maps: {},
  chars: {},
  bosses: {},
  ui: {},
  ready: false,
};

const MAP_FILES = {
  '01_kokin': 'map_01_kokin.jpg',
  '02_kanto': 'map_02_kanto.jpg',
  '03_sekiheki': 'map_03_sekiheki.jpg',
  '04_okehazama': 'map_04_okehazama.jpg',
  '05_nagashino': 'map_05_nagashino.jpg',
  '06_sekigahara': 'map_06_sekigahara.jpg',
  '07_ranse': 'map_07_ranse.jpg',
  '08_siege': 'map_08_siege.jpg',
  '09_escort': 'map_09_escort.jpg',
  '10_shu_mountain': 'map_10_shu_mountain.jpg',
  '11_shu_wuzhang': 'map_11_shu_wuzhang.jpg',
  '12_jp_castle': 'map_12_jp_castle.jpg',
  '13_jp_honnoji': 'map_13_jp_honnoji.jpg',
  '14_jp_river': 'map_14_jp_river.jpg',
  '15_jp_retreat': 'map_15_jp_retreat.jpg',
};

const UI_FILES = {
  menuBg: 'ui_menu_bg.jpg',
  worldMap: 'ui_worldmap.jpg',
  paperTex: 'ui_paper_tex.jpg',
  zhugeliang_if: 'portrait_zhugeliang_if.jpg',
  nobunaga_if: 'portrait_nobunaga_if.jpg',
};

function loadInto(bucket, key, filename) {
  if (typeof Image === 'undefined') return;
  const img = new Image();
  img.onload = () => {
    bucket[key] = img;
  };
  img.src = `${ASSET_BASE}/${filename}`;
}function initAssets() {
  if (ASSETS.ready) return;
  ASSETS.ready = true;
  for (const [k, f] of Object.entries(MAP_FILES)) loadInto(ASSETS.maps, k, f);
  for (const [k, f] of Object.entries(UI_FILES)) loadInto(ASSETS.ui, k, f);
}function getMapArt(mapId) {
  return ASSETS.maps[mapId] || null;
}function getMapArtUrl(mapId) {
  const f = MAP_FILES[mapId];
  return f ? `${ASSET_BASE}/${f}` : '';
}function getCharArt(generalId) {
  return ASSETS.chars[generalId] || null;
}function getBossArt(bossId) {
  return ASSETS.bosses[bossId] || null;
}


// === src/audio/audio.js ===
// Sino-Japanese Ancient-Style Music & Traditional Combat SFX Engine
// Uses generated Lyria MP3 tracks (assets/audio/*.mp3) when present, and falls back to a multi-instrument
// Guzheng / Shamisen / Shakuhachi / Taiko / Hyoshigi Web Audio ensemble.

// D Minor Pentatonic (Chinese Gong/Yu flavor) & Japanese In-Sen scale (2 octaves)
const PENTA_D_MINOR = [
  146.83, 174.61, 196.00, 220.00, 261.63,
  293.66, 349.23, 392.00, 440.00, 523.25,
  587.33, 698.46, 783.99, 880.00,
];
const INSEN_D = [
  146.83, 155.56, 196.00, 220.00, 261.63,
  293.66, 311.13, 392.00, 440.00, 523.25,
  587.33, 622.25, 783.99, 880.00,
];

// 64-step (4-bar A-B-C-D) musical phrases; -1 = rest / breathe
const MELODY_PATTERNS = {
  menu: [
    5, -1, 7, 8,  9, 8, 7, -1,   6, 5, 3, -1,  5, 7, 8, -1,
    10, -1, 9, 8, 7, 6, 5, -1,   3, 5, 7, 5,   3, -1, 2, -1,
    5, 7, 8, 10,  11, 10, 8, -1, 7, 8, 9, 7,   6, 5, 3, -1,
    5, 8, 7, 5,   3, 2, 0, -1,   2, 3, 5, 7,   5, -1, -1, -1,
  ],
  map: [
    5, 7, 8, -1,  10, 8, 7, 5,   6, 7, 8, 9,   8, 7, 5, -1,
    3, 5, 7, 8,   10, 11, 10, -1, 8, 7, 5, 3,  5, -1, -1, -1,
    7, 8, 10, 11, 12, 11, 10, 8, 9, 8, 7, 6,   5, 7, 8, -1,
    10, 8, 7, 5,  6, 5, 3, 2,    0, 3, 5, 7,   5, -1, -1, -1,
  ],
  sg: [
    5, 5, 7, 8,   10, 8, 7, -1,  6, 7, 8, 5,   7, 6, 5, 3,
    5, 7, 8, 10,  12, 10, 8, -1, 7, 8, 9, 10,  8, -1, 7, -1,
    10, 10, 11, 10, 8, 7, 5, -1, 6, 5, 3, 5,   7, 8, 10, -1,
    12, 11, 10, 8, 7, 5, 3, 2,   0, 3, 5, 7,   5, -1, 3, -1,
  ],
  sk: [
    5, 6, 5, -1,  7, 8, 7, 5,    3, 5, 6, 5,   3, 1, 0, -1,
    5, 6, 8, 9,   10, 9, 8, 6,   5, 6, 7, 5,   3, -1, -1, -1,
    8, 9, 10, 11, 10, 9, 8, 6,   5, 6, 8, 6,   5, 3, 1, -1,
    3, 5, 6, 8,   6, 5, 3, 1,    0, 1, 3, 5,   5, -1, 3, -1,
  ],
  mix: [
    5, 7, 8, 10,  9, 8, 7, 5,    6, 8, 9, 11,  10, 8, 7, -1,
    5, 6, 8, 10,  12, 11, 10, 8, 7, 5, 3, 5,   7, -1, 5, -1,
    10, 8, 7, 8,  10, 12, 11, 10, 8, 7, 6, 5,  3, 5, 7, 8,
    10, 9, 8, 6,  5, 3, 1, 0,    3, 5, 7, 8,   5, -1, -1, -1,
  ],
  boss: [
    0, 0, 5, 3,   0, 0, 6, 5,    0, 3, 5, 8,   7, 5, 3, 1,
    5, 5, 8, 7,   5, 5, 10, 8,   11, 10, 8, 6,  5, 3, 1, 0,
    7, 8, 10, 11, 12, 11, 10, 8, 9, 8, 7, 6,   5, 6, 8, 10,
    12, 10, 11, 10, 8, 6, 5, 3,  1, 3, 5, 8,   5, 5, 3, 0,
  ],
  codex: [
    5, -1, 8, 7,  5, -1, 3, -1,  2, 3, 5, 7,   5, -1, -1, -1,
    7, 8, 10, -1, 8, 7, 5, -1,   3, 5, 6, 5,   3, -1, 2, -1,
    5, 7, 8, 10,  11, 10, 8, 7,  6, 5, 3, 5,   7, -1, -1, -1,
    8, 7, 5, 3,   2, 3, 5, -1,   3, 2, 0, -1,  0, -1, -1, -1,
  ],
};const TRACK_MAP = {
  menu: './assets/audio/menu.mp3',
  map: './assets/audio/menu.mp3',
  codex: './assets/audio/menu.mp3',
  shu_stage1: './assets/audio/bgm/shu_stage1.mp3',
  shu_stage2: './assets/audio/bgm/shu_stage2.mp3',
  shu_boss: './assets/audio/bgm/shu_boss.mp3',
  oda_stage1: './assets/audio/bgm/oda_stage1.mp3',
  oda_stage2: './assets/audio/bgm/oda_stage2.mp3',
  oda_boss: './assets/audio/bgm/oda_boss.mp3',
  campaign_stage1: './assets/audio/bgm/campaign_stage1.mp3',
  campaign_stage2: './assets/audio/bgm/campaign_stage2.mp3',
  campaign_boss: './assets/audio/bgm/campaign_boss.mp3',
  sg: './assets/audio/bgm/campaign_stage1.mp3',
  sk: './assets/audio/bgm/campaign_stage1.mp3',
  mix: './assets/audio/bgm/campaign_stage1.mp3',
  boss: './assets/audio/bgm/campaign_boss.mp3',
};function resolveBattleBgmTheme(engine, { bossActive = false } = {}) {
  if (!engine) return 'campaign_stage1';
  const group = engine.mode === 'story'
    ? (engine.chapter?.line === 'oda' ? 'oda' : 'shu')
    : 'campaign';
  const hasGrandBoss = bossActive || (Array.isArray(engine.enemies) && engine.enemies.some(e => e.isBoss && !e.isMidBoss && e.hp > 0));
  if (hasGrandBoss) return `${group}_boss`;
  const halfWave = (engine.maxWaves && engine.maxWaves < 999) ? Math.floor(engine.maxWaves / 2) : 10;
  if ((engine.wave || 1) > halfWave) return `${group}_stage2`;
  return `${group}_stage1`;
}

class AudioManager {
  constructor() {
    this.ctx = null;
    this.bgmEnabled = true;
    this.sfxEnabled = true;
    this.bgmGain = null;
    this.sfxGain = null;
    this.noiseBuffer = null;
    this.bgmTimer = null;
    this.currentTheme = null;
    this.stepIdx = 0;
    this.lastSfxAt = {};
    this.audioEl = null;
    this.currentTrackUrl = null;
    this.trackAvailability = {}; // url -> true | false
    this.bgmVolScale = 0.42;
    this.autoplayBlocked = false;
    this.onAutoplayChange = null;
    this._fadeOutTimer = null;
    this._fadeInTimer = null;
    this._fadingOutEl = null;
    this._decks = {}; // url -> HTMLAudioElement (kept buffered for instant switching)
  }

  _cancelFadeOut() {
    if (this._fadeOutTimer) {
      clearInterval(this._fadeOutTimer);
      this._fadeOutTimer = null;
    }
    if (this._fadingOutEl) {
      try {
        this._fadingOutEl.pause();
        this._fadingOutEl.volume = 0;
      } catch (_) {}
      this._fadingOutEl = null;
    }
  }

  _cancelFadeIn() {
    if (this._fadeInTimer) {
      clearInterval(this._fadeInTimer);
      this._fadeInTimer = null;
    }
  }

  _cancelFade() {
    this._cancelFadeOut();
    this._cancelFadeIn();
  }

  _fadeOut(el, durationMs = 550) {
    if (!el) return;
    this._cancelFadeOut();
    this._fadingOutEl = el;
    const startVol = el.volume || 0;
    if (startVol <= 0.005 || el.paused) {
      try {
        el.pause();
        el.volume = 0;
      } catch (_) {}
      this._fadingOutEl = null;
      return;
    }
    const startAt = Date.now();
    this._fadeOutTimer = setInterval(() => {
      const t = Math.min(1, (Date.now() - startAt) / Math.max(1, durationMs));
      const e = t * (2 - t);
      el.volume = Math.max(0, startVol * (1 - e));
      if (t >= 1) {
        clearInterval(this._fadeOutTimer);
        this._fadeOutTimer = null;
        try {
          el.pause();
          el.volume = 0;
        } catch (_) {}
        this._fadingOutEl = null;
      }
    }, 30);
  }

  _fadeIn(el, durationMs = 850) {
    if (!el) return;
    this._cancelFadeIn();
    const targetVol = this.bgmEnabled ? this.bgmVolScale : 0;
    el.volume = 0;
    if (!this.bgmEnabled) return;
    const startAt = Date.now();
    this._fadeInTimer = setInterval(() => {
      if (this.audioEl !== el || !this.bgmEnabled) {
        clearInterval(this._fadeInTimer);
        this._fadeInTimer = null;
        return;
      }
      const t = Math.min(1, (Date.now() - startAt) / Math.max(1, durationMs));
      const e = t * (2 - t);
      el.volume = Math.min(targetVol, targetVol * e);
      if (t >= 1) {
        clearInterval(this._fadeInTimer);
        this._fadeInTimer = null;
      }
    }, 30);
  }

  _ensureCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.bgmEnabled ? 0.38 : 0;
      this.sfxGain.gain.value = this.sfxEnabled ? 0.65 : 0;
      this.bgmGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);

      // Prebuild 0.5s white noise buffer for breath/bow/gun/drum transients
      const len = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    this._ensureCtx();
    if (this.audioEl && this.bgmEnabled && this.audioEl.paused && this.currentTrackUrl && this.trackAvailability[this.currentTrackUrl] !== false) {
      const el = this.audioEl;
      el.volume = 0;
      el.play().then(() => {
        this.autoplayBlocked = false;
        this._stopFallbackTimer();
        this.onAutoplayChange?.(false);
        this._fadeIn(el, 600);
      }).catch(() => {});
    }
  }

  applySettings(settings) {
    this.bgmEnabled = !!settings.bgm;
    this.sfxEnabled = !!settings.sfx;
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(this.bgmEnabled ? 0.38 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? 0.65 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.audioEl) {
      if (!this.bgmEnabled) {
        this._cancelFade();
        this.audioEl.volume = 0;
        this.audioEl.pause();
      } else {
        this.audioEl.volume = this.bgmVolScale;
        if (this.trackAvailability[this.currentTrackUrl] === true) {
          this.audioEl.play().catch(() => {});
        }
      }
    }
  }

  duckBgm(duration = 1.2) {
    if (!this.bgmEnabled) return;
    if (this.audioEl && this.trackAvailability[this.currentTrackUrl] === true) {
      this.audioEl.volume = 0.18;
      setTimeout(() => {
        if (this.audioEl) this.audioEl.volume = this.bgmEnabled ? this.bgmVolScale : 0;
      }, Math.round(duration * 1000));
    }
    if (!this.ctx || !this.bgmGain) return;
    const now = this.ctx.currentTime;
    this.bgmGain.gain.setTargetAtTime(0.20, now, 0.08);
    this.bgmGain.gain.setTargetAtTime(0.38, now + duration, 0.25);
  }

  _playGuzheng(freq, time, dur = 0.7, vol = 0.22) {
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc3.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);
    osc3.frequency.setValueAtTime(freq * 1.003, time);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc1.connect(g);
    osc2.connect(g);
    osc3.connect(g);
    g.connect(this.bgmGain);
    osc1.start(time); osc2.start(time); osc3.start(time);
    osc1.stop(time + dur + 0.03); osc2.stop(time + dur + 0.03); osc3.stop(time + dur + 0.03);
  }

  _playShamisen(freq, time, dur = 0.28, vol = 0.18) {
    const osc = this.ctx.createOscillator();
    const flt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(freq * 3.5, time);
    flt.frequency.exponentialRampToValueAtTime(freq * 1.2, time + dur);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  _playShakuhachi(freq, time, dur = 0.9, vol = 0.14) {
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.97, time);
    osc.frequency.linearRampToValueAtTime(freq, time + 0.09);
    lfo.frequency.setValueAtTime(5.2, time);
    lfoGain.gain.setValueAtTime(freq * 0.012, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.11);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g);
    g.connect(this.bgmGain);
    osc.start(time); lfo.start(time);
    osc.stop(time + dur + 0.03); lfo.stop(time + dur + 0.03);
    this._playNoiseBurst(time, Math.min(0.35, dur * 0.6), freq * 2.2, 'bandpass', vol * 0.25, this.bgmGain);
  }

  _playHyoshigi(time, vol = 0.14) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1650, time);
    osc.frequency.exponentialRampToValueAtTime(980, time + 0.045);
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
    osc.connect(g);
    g.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + 0.065);
  }

  _playTaiko(time, vol = 0.36, pitch = 110) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.22);
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
    osc.connect(g);
    g.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + 0.27);
  }

  _stopFallbackTimer() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  _startFallbackSynth(theme) {
    this._stopFallbackTimer();
    if (!theme) return;
    const synthKey = theme.endsWith('_boss') ? 'boss'
      : theme.startsWith('shu_') ? 'sg'
      : theme.startsWith('oda_') ? 'sk'
      : theme.startsWith('campaign_') ? 'mix'
      : theme;
    const bpmMap = { menu: 82, map: 88, sg: 118, sk: 124, mix: 128, boss: 140, codex: 74 };
    const bpm = bpmMap[synthKey] || 96;
    const intervalMs = Math.round((60 / bpm) * 500); // 8th notes
    const scale = (synthKey === 'sk' || synthKey === 'boss' || synthKey === 'mix') ? INSEN_D : PENTA_D_MINOR;
    const pattern = MELODY_PATTERNS[synthKey] || MELODY_PATTERNS.sg;

    this.bgmTimer = setInterval(() => {
      if (!this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
      if (this.audioEl && this.trackAvailability[this.currentTrackUrl] === true && !this.audioEl.paused) return;
      const now = this.ctx.currentTime;
      const step = this.stepIdx++;
      const noteIdx = pattern[step % pattern.length];
      const isBattle = theme === 'sg' || theme === 'sk' || theme === 'mix' || theme === 'boss';

      // Lead voice: Guzheng + Shamisen alternation / layering
      if (noteIdx >= 0) {
        const freq = scale[noteIdx % scale.length];
        if (theme === 'sk' || theme === 'boss') {
          this._playShamisen(freq, now, 0.30, 0.17);
          if (step % 2 === 0) this._playGuzheng(freq, now, 0.65, 0.15);
        } else {
          this._playGuzheng(freq, now, isBattle ? 0.48 : 0.80, isBattle ? 0.20 : 0.24);
          if (isBattle && step % 2 === 1) this._playShamisen(freq * 0.5, now, 0.24, 0.11);
        }

        // Shakuhachi breathy lead on bar downbeats / phrase holds
        if (step % 8 === 0 || (!isBattle && step % 16 === 4)) {
          this._playShakuhachi(freq, now, isBattle ? 0.65 : 1.05, isBattle ? 0.11 : 0.14);
        }
      }

      // Drone & Koto/Guzheng arpeggio root every half-bar
      if (step % 8 === 0) {
        const root = scale[0] * 0.5;
        this._playGuzheng(root, now, 1.1, 0.16);
      } else if (step % 8 === 4) {
        const fifth = scale[3] * 0.5;
        this._playGuzheng(fifth, now, 0.9, 0.13);
      }

      // Traditional War Percussion (Taiko don/ka + Hyoshigi wooden clappers)
      if (isBattle) {
        if (step % 8 === 0) {
          this._playTaiko(now, 0.36, 118);
        } else if (step % 8 === 3 || step % 8 === 6) {
          this._playTaiko(now, 0.22, 86);
        } else if (theme === 'boss' && step % 2 === 0) {
          this._playTaiko(now, 0.24, 98);
        }
        if (step % 16 === 15) {
          this._playHyoshigi(now, 0.12);
        }
      } else if ((theme === 'menu' || theme === 'map') && step % 16 === 0) {
        this._playTaiko(now, 0.18, 92);
      }
    }, intervalMs);
  }

  playBgm(theme) {
    if (this.currentTheme === theme && (this.bgmTimer || (this.audioEl && !this.audioEl.paused))) return;
    this.currentTheme = theme;
    this._stopFallbackTimer();

    if (!theme) {
      if (this.audioEl) {
        const oldEl = !this.audioEl.paused ? this.audioEl : null;
        this.audioEl = null;
        this.currentTrackUrl = null;
        this._cancelFadeIn();
        if (oldEl) this._fadeOut(oldEl, 500);
      }
      return;
    }

    const url = TRACK_MAP[theme] || TRACK_MAP.sg;
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return;

    if (this.trackAvailability[url] === false) {
      this._cancelFade();
      this._startFallbackSynth(theme);
      return;
    }

    if (this.currentTrackUrl !== url || !this.audioEl) {
      const prevEl = (this.audioEl && !this.audioEl.paused) ? this.audioEl : null;
      this._cancelFadeIn();
      if (prevEl) {
        // Immediately start fading out the old track so exit/switch feels instantaneous
        this._fadeOut(prevEl, 550);
      }

      let nextEl = this._decks[url];
      if (!nextEl) {
        nextEl = new Audio();
        nextEl.loop = true;
        nextEl.preload = 'auto';
        nextEl.src = url;
        this._decks[url] = nextEl;
      } else {
        if (this._fadingOutEl === nextEl) this._cancelFadeOut();
        if (nextEl.readyState >= 1) {
          try { nextEl.currentTime = 0; } catch (_) {}
        }
      }
      nextEl.volume = 0;
      this.audioEl = nextEl;
      this.currentTrackUrl = url;
      if (typeof window !== 'undefined') {
        window.__ICHIJI_BGM__ = { theme, url };
      }

      const fadeMs = theme.endsWith('_boss') ? 650 : 850;
      let fadeStarted = false;
      const beginFadeIn = () => {
        if (fadeStarted || this.audioEl !== nextEl) return;
        fadeStarted = true;
        this.trackAvailability[url] = true;
        this.autoplayBlocked = false;
        this._stopFallbackTimer();
        this.onAutoplayChange?.(false);
        this._fadeIn(nextEl, fadeMs);
      };

      nextEl.oncanplaythrough = () => {
        this.trackAvailability[url] = true;
        if (this.bgmEnabled && this.audioEl === nextEl && nextEl.paused) {
          nextEl.play().then(beginFadeIn).catch(err => {
            if (err?.name === 'NotAllowedError') {
              this.autoplayBlocked = true;
              this.onAutoplayChange?.(true);
            }
          });
        }
      };
      nextEl.onerror = () => {
        this.trackAvailability[url] = false;
        this.autoplayBlocked = false;
        this.onAutoplayChange?.(false);
        if (this.currentTheme) this._startFallbackSynth(this.currentTheme);
      };

      if (this.bgmEnabled) {
        nextEl.play().then(beginFadeIn).catch(err => {
          if (err?.name === 'NotAllowedError') {
            this.autoplayBlocked = true;
            this.onAutoplayChange?.(true);
          } else if (this.trackAvailability[url] === false && !this.bgmTimer) {
            this._startFallbackSynth(theme);
          }
        });
      }
      return;
    }

    if (this.bgmEnabled && this.audioEl.paused) {
      const el = this.audioEl;
      el.volume = 0;
      el.play().then(() => {
        this.autoplayBlocked = false;
        this._stopFallbackTimer();
        this.onAutoplayChange?.(false);
        this._fadeIn(el, 600);
      }).catch(err => {
        if (err?.name === 'NotAllowedError') {
          this.autoplayBlocked = true;
          this.onAutoplayChange?.(true);
        } else if (this.trackAvailability[url] === false && !this.bgmTimer) {
          this._startFallbackSynth(theme);
        }
      });
    }
  }

  _playNoiseBurst(now, dur, filterFreq, filterType, vol, dest) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(filterFreq, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(dest);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  playSfx(kind) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    // Rate-limit rapid combat SFX so simultaneous hits sound crisp instead of noisy
    const perfNow = performance.now();
    const minGap = (kind === 'blade' || kind === 'spear' || kind === 'bow' || kind === 'cannon' || kind === 'enemy_die') ? 75 : 30;
    if (this.lastSfxAt[kind] && perfNow - this.lastSfxAt[kind] < minGap) return;
    this.lastSfxAt[kind] = perfNow;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(this.sfxGain);

    switch (kind) {
      case 'click':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(560, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.06);
        g.gain.setValueAtTime(0.24, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now); osc.stop(now + 0.08);
        break;
      case 'taiko':
      case 'sortie':
      case 'wave_start':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(44, now + 0.30);
        g.gain.setValueAtTime(0.48, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now); osc.stop(now + 0.34);
        break;
      case 'blade':
        this._playNoiseBurst(now, 0.11, 2200, 'bandpass', 0.28, this.sfxGain);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.09);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
        osc.start(now); osc.stop(now + 0.11);
        break;
      case 'spear':
        this._playNoiseBurst(now, 0.10, 3400, 'highpass', 0.22, this.sfxGain);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.10);
        g.gain.setValueAtTime(0.16, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.start(now); osc.stop(now + 0.12);
        break;
      case 'bow':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.12);
        g.gain.setValueAtTime(0.24, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now); osc.stop(now + 0.15);
        this._playNoiseBurst(now + 0.02, 0.08, 4200, 'bandpass', 0.14, this.sfxGain);
        break;
      case 'cannon':
        this._playNoiseBurst(now, 0.22, 480, 'lowpass', 0.42, this.sfxGain);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.22);
        g.gain.setValueAtTime(0.40, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now); osc.stop(now + 0.26);
        break;
      case 'crit':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1046.5, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.16);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.19);
        break;
      case 'enemy_die':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.09);
        g.gain.setValueAtTime(0.16, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
        osc.start(now); osc.stop(now + 0.11);
        break;
      case 'hq_damage':
        this._playNoiseBurst(now, 0.20, 900, 'lowpass', 0.35, this.sfxGain);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.28);
        g.gain.setValueAtTime(0.40, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc.start(now); osc.stop(now + 0.32);
        break;
      case 'recruit':
      case 'place':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(510, now + 0.08);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
        osc.start(now); osc.stop(now + 0.11);
        break;
      case 'merge':
      case 'levelup':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(587.33, now + 0.07);
        osc.frequency.setValueAtTime(783.99, now + 0.14);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc.start(now); osc.stop(now + 0.32);
        break;
      case 'form':
      case 'bond':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(329.63, now);
        osc.frequency.setValueAtTime(523.25, now + 0.08);
        osc.frequency.setValueAtTime(659.25, now + 0.16);
        g.gain.setValueAtTime(0.34, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now); osc.stop(now + 0.38);
        break;
      case 'sell':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(980, now);
        osc.frequency.setValueAtTime(1320, now + 0.05);
        g.gain.setValueAtTime(0.24, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.20);
        break;
      case 'till':
        this._playNoiseBurst(now, 0.14, 720, 'lowpass', 0.36, this.sfxGain);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(85, now + 0.13);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now); osc.stop(now + 0.16);
        break;
      case 'ult':
        this.duckBgm(1.2);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.26);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.start(now); osc.stop(now + 0.44);
        break;
      case 'boss':
        this.duckBgm(1.8);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(105, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.55);
        g.gain.setValueAtTime(0.55, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.60);
        osc.start(now); osc.stop(now + 0.62);
        break;
      case 'win':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(392.00, now);
        osc.frequency.setValueAtTime(440.00, now + 0.12);
        osc.frequency.setValueAtTime(523.25, now + 0.24);
        osc.frequency.setValueAtTime(659.25, now + 0.36);
        g.gain.setValueAtTime(0.36, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
        osc.start(now); osc.stop(now + 0.75);
        break;
      case 'lose':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(329.63, now);
        osc.frequency.setValueAtTime(293.66, now + 0.18);
        osc.frequency.setValueAtTime(220.00, now + 0.36);
        g.gain.setValueAtTime(0.34, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
        osc.start(now); osc.stop(now + 0.78);
        break;
      default:
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now); osc.stop(now + 0.09);
    }
  }
}const audio = new AudioManager();


// === src/data/storyBosses.js ===
// Data-driven Boss & Mid-Boss definitions for all 32 Story Mode chapters
// Base speed is 0.50 * designSpeedMult so boss pacing matches existing campaign bosses.const STORY_BOSSES = {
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


// === src/render/unitRenderer.js ===

/**
 * Draw historical Japanese Kamon (家纹) centered at (cx, cy) with radius r.
 */
function _drawKamon(ctx, kamon, cx, cy, r = 4, color = '#E7C35A') {
  if (!kamon) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(0.8, r * 0.22);

  if (kamon === 'oda') {
    // 五木瓜 (Oda Mokko): 5-lobed flower ring + center dot
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48, r * 0.36, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
    ctx.fill();
  } else if (kamon === 'takeda') {
    // 武田菱: 4 interlocking diamond lozenges
    const pts = [[0, -0.52], [0.52, 0], [0, 0.52], [-0.52, 0]];
    for (const [ox, oy] of pts) {
      const px = ox * r, py = oy * r, s = r * 0.42;
      ctx.beginPath();
      ctx.moveTo(px, py - s);
      ctx.lineTo(px + s * 1.15, py);
      ctx.lineTo(px, py + s);
      ctx.lineTo(px - s * 1.15, py);
      ctx.closePath();
      ctx.fill();
    }
  } else if (kamon === 'uesugi') {
    // 竹雀纹简化版: ring + arched bamboo leaves + bird center
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, r * 0.15, r * 0.55, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
  } else if (kamon === 'sanada') {
    // 六文钱: 6 coins (2 rows x 3 cols)
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const px = (col - 1) * r * 0.65;
        const py = (row === 0 ? -0.35 : 0.35) * r;
        ctx.beginPath();
        ctx.arc(px, py, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (kamon === 'date') {
    // 三引両: circle with 3 crisp horizontal bars
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
    ctx.stroke();
    for (const oy of [-0.4, 0, 0.4]) {
      ctx.fillRect(-r * 0.62, oy * r - r * 0.1, r * 1.24, r * 0.2);
    }
  } else if (kamon === 'honda') {
    // 立葵: upright hollyhock crest
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.85);
    ctx.quadraticCurveTo(r * 0.9, -r * 0.1, 0, r * 0.85);
    ctx.quadraticCurveTo(-r * 0.9, -r * 0.1, 0, -r * 0.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.7);
    ctx.lineTo(0, r * 0.7);
    ctx.stroke();
  } else if (kamon === 'toyotomi') {
    // 五七桐: 3 upright paulownia spikes + 3-lobed leaf base
    ctx.fillRect(-r * 0.12, -r * 0.85, r * 0.24, r * 0.72);
    ctx.fillRect(-r * 0.56, -r * 0.58, r * 0.2, r * 0.5);
    ctx.fillRect(r * 0.36, -r * 0.58, r * 0.2, r * 0.5);
    ctx.beginPath();
    ctx.arc(-r * 0.45, r * 0.35, r * 0.28, 0, Math.PI * 2);
    ctx.arc(0, r * 0.42, r * 0.32, 0, Math.PI * 2);
    ctx.arc(r * 0.45, r * 0.35, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
  } else if (kamon === 'tokugawa') {
    // 三叶葵: circle with 3 symmetrical inward hollyhock leaves
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kamon === 'shimazu') {
    // 丸十文字: circle + cross inside
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillRect(-r * 0.82, -r * 0.16, r * 1.64, r * 0.32);
    ctx.fillRect(-r * 0.16, -r * 0.82, r * 0.32, r * 1.64);
  } else if (kamon === 'kato') {
    // 蛇の目: bold ring bullseye
    ctx.lineWidth = Math.max(1.2, r * 0.42);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kamon === 'ii') {
    // 橘: citrus fruit flanked by twin leaves
    ctx.beginPath();
    ctx.arc(0, -r * 0.1, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-r * 0.55, r * 0.35, r * 0.35, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.ellipse(r * 0.55, r * 0.35, r * 0.35, r * 0.16, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draw a distinct ink-wash Ukiyo-e chibi general at (cx, cy) with scale `s`
 * Used both on the battlefield and in Codex/Detail cards.
 */function drawGeneralChibi(ctx, generalId, cx, cy, s = 1, opts = {}) {
  const gen = GENERAL_MAP[generalId];
  if (!gen) return;
  const [c1, c2, c3] = gen.colors;
  const v = gen.visual || {};
  const time = opts.time || 0;
  const atkP = opts.atkProgress || 0; // 0 = idle, 0..1 = active attack animation
  const atkAng = opts.atkAngle || 0;
  const bob = opts.static ? 0 : (atkP > 0 ? 0 : Math.sin(time * 4 + cx) * 1.5);
  const lunge = atkP > 0 ? Math.sin(atkP * Math.PI) * 5.5 : 0;
  const atkX = Math.cos(atkAng) * lunge;
  const atkY = Math.sin(atkAng) * lunge * 0.6;
  const bulk = (v.bulk || 1) * (gen.isMain ? 1.04 : 0.85);

  ctx.save();
  ctx.translate(cx + atkX, cy + bob + atkY);
  ctx.scale(s * bulk, s * (gen.isMain ? 1.04 : 0.85));

  // Silhouette mode (for Codex unseen)
  const sil = !!opts.silhouette;
  const ink = '#1E1A16';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Subtle Sumi-e ink-wash aura behind active battlefield generals
  if (!opts.static && !sil) {
    const grad = ctx.createRadialGradient(0, -4, 3, 0, -4, 22);
    grad.addColorStop(0, 'rgba(244, 236, 216, 0.42)');
    grad.addColorStop(0.65, 'rgba(26, 23, 20, 0.14)');
    grad.addColorStop(1, 'rgba(26, 23, 20, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -4, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Faction medallion halo in portrait/UI card mode (Gold double ring for 将军, muted single ring for 偏将)
  if (opts.static && !sil) {
    ctx.save();
    if (gen.isMain) {
      ctx.fillStyle = gen.faction === 'sg' ? 'rgba(47, 111, 94, 0.22)' : 'rgba(31, 42, 68, 0.22)';
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, -4, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = gen.faction === 'sg' ? '#2F6F5E' : '#1F2A44';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, -4, 19, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(140, 130, 121, 0.14)';
      ctx.strokeStyle = 'rgba(74, 67, 60, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, -4, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Soft ink ellipse shadow
  if (!opts.noShadow) {
    ctx.fillStyle = 'rgba(26, 23, 20, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 14, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Three Kingdoms (魏/蜀/吴) back war banners + Sengoku commander sashimono
  if (gen.faction === 'sg' && gen.kingdom && !sil) {
    const SG_KINGDOM_BANNER = {
      shu: { char: '蜀', bg: '#2B6B4F', trim: '#E7C35A', text: '#FFF4D2' },
      wu: { char: '吴', bg: '#B3262A', trim: '#E7C35A', text: '#FFF4D2' },
      wei: { char: '魏', bg: '#24406E', trim: '#E7C35A', text: '#FFF4D2' },
    };
    const kb = SG_KINGDOM_BANNER[gen.kingdom];
    if (kb) {
      ctx.save();
      if (gen.isMain) {
        // Pole & gold spearhead finial
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-14, -30);
        ctx.lineTo(-14, 7);
        ctx.stroke();

        ctx.fillStyle = kb.trim;
        ctx.beginPath();
        ctx.moveTo(-14, -33);
        ctx.lineTo(-16, -29);
        ctx.lineTo(-12, -29);
        ctx.closePath();
        ctx.fill();

        // Red tassel under finial
        ctx.strokeStyle = '#B3262A';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-14, -29);
        ctx.lineTo(-16.5, -25);
        ctx.stroke();

        // Swallowtail grand general war banner
        ctx.fillStyle = kb.bg;
        ctx.strokeStyle = kb.trim;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-14, -28.5);
        ctx.lineTo(-1.5, -27);
        ctx.lineTo(-4, -19.5);
        ctx.lineTo(-1.5, -12);
        ctx.lineTo(-14, -10.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = kb.text;
        ctx.font = 'bold 8.5px "Yuji Syuku", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(kb.char, -8.5, -19.5);
      } else {
        // Compact junior kingdom pennant (distinct hierarchy from main generals)
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-13, -23);
        ctx.lineTo(-13, 5);
        ctx.stroke();

        ctx.fillStyle = kb.bg;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-13, -22.5);
        ctx.lineTo(-3, -20.5);
        ctx.lineTo(-4.5, -16);
        ctx.lineTo(-3, -11.5);
        ctx.lineTo(-13, -9.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = kb.text;
        ctx.font = 'bold 7px "Yuji Syuku", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(kb.char, -8.5, -16);
      }
      ctx.restore();
    }
  } else if (gen.isMain && !sil) {
    // Sengoku (SK) commander back-banner & sashimono
    if (v.bannerText) {
      ctx.fillStyle = '#E8E6E0';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.fillRect(-16, -26, 10, 20);
      ctx.strokeRect(-16, -26, 10, 20);
      ctx.fillStyle = ink;
      ctx.font = 'bold 7.5px "Yuji Syuku", serif';
      ctx.textAlign = 'center';
      ctx.fillText(v.bannerText, -11, -14);
    } else if (v.hat === 'suji_kabuto') {
      // Yoshihiro crossed Shimazu banners
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.fillStyle = '#E9E6DC';
      ctx.beginPath();
      ctx.moveTo(-14, -22); ctx.lineTo(-4, -2); ctx.lineTo(-10, 0); ctx.lineTo(-18, -18); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else {
      // Standard commander pennant / sashimono with Kamon crest
      ctx.fillStyle = '#1F2A44';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.fillRect(-17, -26, 9, 15);
      ctx.strokeRect(-17, -26, 9, 15);
      ctx.beginPath();
      ctx.moveTo(-14, -26); ctx.lineTo(-14, 6);
      ctx.stroke();
      if (v.kamon) {
        _drawKamon(ctx, v.kamon, -12.5, -18.5, 3.3, '#E7C35A');
      }
    }
  }

  // Cloak / High Collar behind
  if (v.cloak && !sil) {
    ctx.fillStyle = c2;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-11, -3);
    ctx.lineTo(-17, 13);
    ctx.lineTo(12, 13);
    ctx.lineTo(9, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  if (v.highCollar && !sil) {
    // Nobunaga soaring crimson-lined high collar
    ctx.fillStyle = '#B3262A';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -2);
    ctx.lineTo(-15, -14);
    ctx.lineTo(-6, -7);
    ctx.lineTo(6, -7);
    ctx.lineTo(15, -14);
    ctx.lineTo(12, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Junior back props (straw hat on back, rice bag)
  if (v.hat === 'back_hat' && !sil) {
    ctx.fillStyle = '#C9A36A';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-8, 2, 7, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }
  if (v.bag && !sil) {
    ctx.fillStyle = '#D8C7A0';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(-11, 5, 4.5, 6, 0.2, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }

  // Body (将军 has wider armored torso & golden pauldrons; 偏将 has slimmer tunic)
  ctx.fillStyle = sil ? ink : c1;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  const topW = gen.isMain ? 11 : 8.5;
  const botW = gen.isMain ? 13 : 10.5;
  ctx.beginPath();
  ctx.moveTo(-topW, -2);
  ctx.lineTo(topW, -2);
  ctx.lineTo(botW, 12);
  ctx.lineTo(-botW, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (gen.isMain && !sil) {
    // Ornate gilded shoulder pauldrons & chest medallion for 将军
    ctx.fillStyle = c2;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(-10, 0, 5, 3.5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(10, 0, 5, 3.5, 0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    if (gen.faction === 'sk' && v.kamon) {
      _drawKamon(ctx, v.kamon, 0, 2, 4.3, '#E7C35A');
    } else {
      ctx.fillStyle = '#E7C35A';
      ctx.beginPath();
      ctx.arc(0, 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (!sil && gen.faction === 'sk' && v.kamon) {
    // Junior SK generals also wear their clan Kamon on chest/tunic
    _drawKamon(ctx, v.kamon, 0, 3, 3.5, '#E7C35A');
  }

  // Sash / Trim
  if (!sil) {
    ctx.fillStyle = c2;
    ctx.fillRect(-topW, 5, topW * 2, 3.5);
  }
  if (v.beads && !sil) {
    // Tadakatsu golden prayer beads
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 2, 7, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  if (v.gourd && !sil) {
    // Zhang Bao wine gourd
    ctx.fillStyle = '#C9A227';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-8, 7, 3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }
  if (v.book && !sil) {
    // Zhuge Zhan scroll book
    ctx.fillStyle = '#EFE4CC';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.fillRect(-9, 1, 6, 8);
    ctx.strokeRect(-9, 1, 6, 8);
  }

  // Head
  const skinColor = v.redFace ? '#B5372B' : '#EFD8B8';
  ctx.fillStyle = sil ? ink : skinColor;
  ctx.beginPath();
  ctx.arc(0, -10, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Face details (ink eyes, eyebrows, beard, eyepatch)
  if (!sil) {
    // Cheek blush
    ctx.fillStyle = 'rgba(233, 164, 140, 0.5)';
    ctx.fillRect(-6, -8, 3, 2);
    ctx.fillRect(3, -8, 3, 2);

    // Eyes (slender ink stroke + dot)
    ctx.fillStyle = ink;
    ctx.fillRect(-5, -11, 3, 1.8);
    if (v.eyepatch) {
      ctx.fillRect(1.5, -12, 5, 3.5);
      ctx.beginPath();
      ctx.moveTo(-8, -14);
      ctx.lineTo(8, -9);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else {
      ctx.fillRect(2, -11, 3, 1.8);
    }

    // Beard
    if (v.beard === 'long') {
      ctx.fillStyle = '#1A1714';
      ctx.beginPath();
      ctx.moveTo(-3, -4);
      ctx.lineTo(3, -4);
      ctx.lineTo(0, 9);
      ctx.closePath();
      ctx.fill();
    } else if (v.beard === 'white_long') {
      ctx.fillStyle = '#F3F0E6';
      ctx.beginPath();
      ctx.moveTo(-3, -4);
      ctx.lineTo(3, -4);
      ctx.lineTo(0, 9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    } else if (v.beard === 'wild') {
      ctx.fillStyle = '#1A1714';
      ctx.beginPath();
      ctx.arc(0, -4, 7, 0, Math.PI);
      ctx.fill();
    } else if (v.beard === 'full' || v.beard === 'short' || v.beard === 'white_short') {
      ctx.fillStyle = v.beard === 'white_short' ? '#F3F0E6' : '#2B2622';
      ctx.fillRect(-3.5, -4, 7, 3);
    }
  }

  // Headgear (crucial for 64px silhouette recognition!)
  _drawHeadgear(ctx, v.hat, sil ? ink : c1, sil ? ink : c2, sil ? ink : c3, ink, sil);

  // Weapon (animated during attacks)
  _drawWeapon(ctx, v.weapon, sil ? ink : c2, sil ? ink : c3, ink, sil, opts.famed, atkP, atkAng);

  ctx.restore();
}

function _drawHeadgear(ctx, hat, c1, c2, c3, ink, sil) {
  ctx.save();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  switch (hat) {
    case 'chasen':
      // Oda Nobunaga: iconic spiky chasen topknot + Demon King mustache
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(0, -16, 9, Math.PI, 0);
      ctx.fill();
      // Spiky chasen hair tuft
      ctx.beginPath();
      ctx.moveTo(-3, -21);
      ctx.lineTo(0, -30);
      ctx.lineTo(3, -21);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = sil ? ink : '#C9A227';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, -22);
      ctx.lineTo(4, -22);
      ctx.stroke();
      if (!sil) {
        // Sharp Demon King mustache
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-5, -5);
        ctx.lineTo(-1, -6);
        ctx.lineTo(1, -6);
        ctx.lineTo(5, -5);
        ctx.stroke();
      }
      break;
    case 'small_helm':
      // Nobutada: compact ashigaru conical cap with crimson rim (distinct from Nobunaga)
      ctx.fillStyle = sil ? ink : '#3A3230';
      ctx.beginPath();
      ctx.moveTo(-11, -14);
      ctx.quadraticCurveTo(0, -23, 11, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#C44A3A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, -14);
      ctx.lineTo(10, -14);
      ctx.stroke();
      break;
    case 'iron_helm':
      // Huang Zhong: round iron helmet with brown plume
      ctx.fillStyle = sil ? ink : '#6E6A63';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#8A5A2A';
      ctx.fillRect(-2, -26, 4, 5);
      ctx.strokeRect(-2, -26, 4, 5);
      break;
    case 'red_kabuto':
      // Masakage: bright crimson bowl helmet with gold horn stud
      ctx.fillStyle = sil ? ink : '#C43A30';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#E7C35A';
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(-3, -18); ctx.lineTo(3, -18); ctx.closePath();
      ctx.fill();
      break;
    case 'black_kabuto':
      // Nobuyuki: black kabuto with Sanada gold coin crest
      ctx.fillStyle = sil ? ink : '#2E2E2E';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#C9A227';
      ctx.beginPath();
      ctx.arc(0, -19, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'suji_kabuto':
      // Yoshihiro: ridged iron suji-kabuto with silver brow plate
      ctx.fillStyle = sil ? ink : '#262626';
      ctx.beginPath();
      ctx.arc(0, -14, 10, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#E9E6DC';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-6, -15); ctx.lineTo(0, -23); ctx.lineTo(6, -15);
      ctx.stroke();
      break;
    case 'bald_white':
      // Huang Gai: gleaming bald pate with white side-tufts
      if (!sil) {
        ctx.fillStyle = '#F3F0E6';
        ctx.beginPath();
        ctx.arc(-9, -11, 2.5, 0, Math.PI * 2);
        ctx.arc(9, -11, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(-3, -15, 2.5, Math.PI, Math.PI * 1.5);
        ctx.stroke();
      }
      break;
    case 'back_hat':
      // Deng Ai: cloth headband in front (straw hat slung behind)
      ctx.fillStyle = sil ? ink : '#5A5070';
      ctx.fillRect(-9, -16, 18, 3);
      ctx.strokeRect(-9, -16, 18, 3);
      break;
    case 'crown':
    case 'gold_crown':
      ctx.fillStyle = sil ? ink : '#C9A227';
      ctx.fillRect(-6, -22, 12, 5);
      ctx.strokeRect(-6, -22, 12, 5);
      ctx.fillStyle = sil ? ink : '#E7C35A';
      ctx.fillRect(-2, -25, 4, 3);
      break;
    case 'turban_ribbon':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : c1;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-9, -15); ctx.lineTo(-17, -7);
      ctx.moveTo(-8, -13); ctx.lineTo(-15, -4);
      ctx.stroke();
      break;
    case 'turban':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
    case 'headband':
    case 'white_band':
      ctx.fillStyle = sil ? ink : (hat === 'white_band' ? '#F1EEE4' : '#B3262A');
      ctx.fillRect(-9, -17, 18, 3.5);
      ctx.strokeRect(-9, -17, 18, 3.5);
      break;
    case 'white_plume':
      ctx.fillStyle = sil ? ink : '#E9E6DC';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -23);
      ctx.quadraticCurveTo(-13, -28, -16, -15);
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = sil ? ink : '#F4F1E8';
      ctx.stroke();
      break;
    case 'small_plume':
      ctx.fillStyle = sil ? ink : '#E4E2D8';
      ctx.beginPath();
      ctx.arc(0, -14, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#5A86B4';
      ctx.fillRect(-1.5, -26, 3, 5);
      break;
    case 'lunjin':
      ctx.fillStyle = sil ? ink : '#2E4C7A';
      ctx.fillRect(-7, -24, 14, 8);
      ctx.strokeRect(-7, -24, 14, 8);
      break;
    case 'small_lunjin':
      ctx.fillStyle = sil ? ink : '#4A6A9A';
      ctx.fillRect(-5, -21, 10, 5);
      ctx.strokeRect(-5, -21, 10, 5);
      break;
    case 'tall_crown':
      ctx.fillStyle = sil ? ink : '#3A3550';
      ctx.fillRect(-5, -25, 10, 9);
      ctx.strokeRect(-5, -25, 10, 9);
      break;
    case 'lion_helm':
      ctx.fillStyle = sil ? ink : '#DFE4EA';
      ctx.beginPath();
      ctx.arc(0, -15, 10, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#B3262A';
      ctx.fillRect(-5, -24, 10, 5);
      break;
    case 'small_lion':
      ctx.fillStyle = sil ? ink : '#D4DAE0';
      ctx.beginPath();
      ctx.arc(0, -15, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
    case 'white_fur_helm':
      ctx.fillStyle = sil ? ink : '#F3F0E6';
      ctx.beginPath();
      ctx.arc(0, -18, 11.5, Math.PI * 0.9, Math.PI * 0.1);
      ctx.fill();
      ctx.stroke();
      break;
    case 'monk_cowl':
      ctx.fillStyle = sil ? ink : '#E8E6E0';
      ctx.beginPath();
      ctx.arc(0, -11, 11, Math.PI * 0.85, Math.PI * 0.15);
      ctx.fill();
      ctx.stroke();
      break;
    case 'cowl':
      ctx.fillStyle = sil ? ink : '#3A5A8A';
      ctx.beginPath();
      ctx.arc(0, -13, 9.5, Math.PI * 0.9, Math.PI * 0.1);
      ctx.fill();
      ctx.stroke();
      break;
    case 'crescent_moon':
      ctx.fillStyle = sil ? ink : '#1C2A44';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#E7C35A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -23, 9, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
      break;
    case 'deer_horn_red':
    case 'giant_deer_horn':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#C9A227';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-4, -20); ctx.lineTo(-11, -31);
      ctx.moveTo(4, -20); ctx.lineTo(11, -31);
      ctx.stroke();
      break;
    case 'small_deer_horn':
    case 'gold_tall_horn':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#D8B44A';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-3, -20); ctx.lineTo(-7, -27);
      ctx.moveTo(3, -20); ctx.lineTo(7, -27);
      ctx.stroke();
      break;
    case 'sunburst_helm':
      ctx.fillStyle = sil ? ink : '#C9A227';
      for (let a = -3; a <= 3; a++) {
        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(a * 4, -28);
        ctx.stroke();
      }
      break;
    case 'aoi_helm':
      ctx.fillStyle = sil ? ink : '#6A4A2A';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#D8B04A';
      ctx.beginPath();
      ctx.arc(0, -22, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'tall_eboshi':
      ctx.fillStyle = sil ? ink : '#1E1E1E';
      ctx.beginPath();
      ctx.moveTo(-6, -15);
      ctx.lineTo(0, -31);
      ctx.lineTo(6, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'straw_hat':
      ctx.fillStyle = sil ? ink : '#C9A36A';
      ctx.beginPath();
      ctx.moveTo(-14, -15);
      ctx.lineTo(0, -23);
      ctx.lineTo(14, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    default:
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
  }
  ctx.restore();
}

function _drawWeapon(ctx, w, c2, c3, ink, sil, famed, atkP = 0, atkAng = 0) {
  ctx.save();
  ctx.strokeStyle = famed ? '#7A3AA0' : ink;
  ctx.lineWidth = famed ? 2.6 : 2;

  const isThrust = w?.includes('spear') || w === 'tonbogiri';
  const isBow = w?.includes('bow') || w === 'yumi' || w === 'bow_shield';
  const isGun = w?.includes('matchlock') || w?.includes('cannon') || w === 'twin_pistols';
  const isFan = w?.includes('fan');
  const isQin = w === 'guqin';

  if (atkP > 0 && !sil) {
    if (isThrust) {
      const thrust = atkP < 0.25 ? (-4 * (atkP / 0.25)) : (Math.sin(((atkP - 0.25) / 0.75) * Math.PI) * 13);
      ctx.translate(Math.cos(atkAng) * thrust, Math.sin(atkAng) * thrust * 0.7);
      ctx.rotate(atkAng * 0.35 + (atkP < 0.25 ? -0.2 : 0.45));
    } else if (isBow) {
      const pull = atkP < 0.6 ? (atkP / 0.6) : Math.max(0, 1 - (atkP - 0.6) / 0.4);
      ctx.rotate(atkAng * 0.25);
      // Draw pulled bowstring & arrow
      ctx.save();
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(10, -13);
      ctx.lineTo(10 - pull * 8, -2);
      ctx.lineTo(10, 9);
      ctx.stroke();
      ctx.strokeStyle = '#B3262A';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(10 - pull * 8, -2);
      ctx.lineTo(24 - pull * 4, -2);
      ctx.stroke();
      ctx.restore();
    } else if (isGun) {
      const kick = atkP < 0.25 ? (atkP / 0.25) : Math.max(0, 1 - (atkP - 0.25) / 0.75);
      ctx.translate(-Math.cos(atkAng) * kick * 4, -Math.sin(atkAng) * kick * 2);
      if (atkP < 0.4) {
        ctx.fillStyle = `rgba(232, 116, 42, ${0.9 * (1 - atkP / 0.4)})`;
        ctx.beginPath();
        ctx.arc(21, -3, 5 * (1 - atkP), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isFan) {
      const sweep = Math.sin(atkP * Math.PI) * 0.9;
      ctx.rotate(sweep);
    } else if (isQin) {
      const strum = Math.sin(atkP * Math.PI * 6) * 2.5;
      ctx.translate(0, strum);
    } else {
      // Blade / Katana / Guandao slash
      const swing = atkP < 0.25 ? (-0.7 * (atkP / 0.25)) : (-0.7 + 1.85 * ((atkP - 0.25) / 0.75));
      ctx.translate(4, -2);
      ctx.rotate(swing);
      if (atkP > 0.28 && atkP < 0.85) {
        ctx.save();
        ctx.strokeStyle = famed ? 'rgba(176, 122, 216, 0.85)' : 'rgba(244, 241, 232, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(4, -4, 18, -0.7, 0.7);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  if (w === 'guandao') {
    ctx.beginPath();
    ctx.moveTo(11, 13);
    ctx.lineTo(14, -21);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : (famed ? '#7FD1B0' : '#DFE4EA');
    ctx.beginPath();
    ctx.moveTo(14, -21);
    ctx.quadraticCurveTo(23, -24, 17, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (w === 'small_guandao') {
    ctx.beginPath();
    ctx.moveTo(10, 10);
    ctx.lineTo(12, -13);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : '#D8E0DC';
    ctx.beginPath();
    ctx.moveTo(12, -13);
    ctx.quadraticCurveTo(18, -15, 14, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (isThrust) {
    ctx.beginPath();
    ctx.moveTo(10, 14);
    ctx.lineTo(12, -23);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : '#DFE4EA';
    ctx.beginPath();
    ctx.moveTo(10, -20);
    ctx.lineTo(12, -28);
    ctx.lineTo(14, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (w === 'katakama_spear') {
      ctx.beginPath();
      ctx.moveTo(12, -19);
      ctx.lineTo(18, -17);
      ctx.stroke();
    }
  } else if (isBow) {
    ctx.strokeStyle = sil ? ink : '#8A5A2A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(10, -2, 12, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    if (w === 'bow_shield' && !sil) {
      ctx.fillStyle = '#D8B04A';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-8, 4, 6, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
  } else if (isFan) {
    ctx.fillStyle = sil ? ink : c2;
    ctx.beginPath();
    ctx.moveTo(8, 2);
    ctx.arc(13, -4, 7, 0, Math.PI * 1.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (isQin) {
    ctx.fillStyle = sil ? ink : '#6A3A1A';
    ctx.fillRect(-10, -1, 20, 5);
    ctx.strokeRect(-10, -1, 20, 5);
  } else if (w === 'matchlock') {
    // Nobunaga: sleek long gold-inlaid matchlock musket
    ctx.fillStyle = sil ? ink : '#2B2622';
    ctx.fillRect(5, -5, 19, 3.5);
    ctx.strokeRect(5, -5, 19, 3.5);
    if (!sil) {
      ctx.fillStyle = '#C9A227';
      ctx.fillRect(7, -5, 4, 3.5);
    }
  } else if (w === 'hand_cannon') {
    // Nobutada: short stubby flared brass blunderbuss
    ctx.fillStyle = sil ? ink : '#5A4A3A';
    ctx.beginPath();
    ctx.moveTo(6, -5);
    ctx.lineTo(15, -7);
    ctx.lineTo(15, 0);
    ctx.lineTo(6, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (w === 'heavy_cannon') {
    // Yoshihiro: thick-barreled beast cannon
    ctx.fillStyle = sil ? ink : '#1E1E1E';
    ctx.fillRect(4, -7, 17, 6);
    ctx.strokeRect(4, -7, 17, 6);
  } else if (w === 'twin_pistols') {
    // Masamune: crossed dual pistols
    ctx.fillStyle = sil ? ink : '#1C2A44';
    ctx.fillRect(7, -7, 11, 3);
    ctx.fillRect(-15, -4, 10, 3);
    ctx.strokeRect(7, -7, 11, 3);
    ctx.strokeRect(-15, -4, 10, 3);
  } else if (w === 'dual_swords') {
    // Liu Bei: symmetrical dual swords
    ctx.beginPath();
    ctx.moveTo(9, 6); ctx.lineTo(16, -13);
    ctx.moveTo(-9, 6); ctx.lineTo(-16, -13);
    ctx.stroke();
  } else if (w === 'twin_daggers') {
    // Ma Dai: short twin daggers
    ctx.beginPath();
    ctx.moveTo(8, 5); ctx.lineTo(13, -4);
    ctx.moveTo(-8, 5); ctx.lineTo(-13, -4);
    ctx.stroke();
  } else if (w === 'iron_whip') {
    // Huang Gai: segmented bronze war whip
    ctx.strokeStyle = sil ? ink : '#9A6A3A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(9, 6); ctx.lineTo(16, -11);
    ctx.stroke();
  } else if (w === 'gunbai_katana' || w === 'gold_fan_katana') {
    // Shingen / Hideyoshi: war fan + katana
    ctx.beginPath();
    ctx.moveTo(9, 6); ctx.lineTo(17, -14);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : (w === 'gold_fan_katana' ? '#E7C35A' : '#2B2622');
    ctx.beginPath();
    ctx.arc(-9, 1, 5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else {
    // Katana / ring_blade
    ctx.beginPath();
    ctx.moveTo(9, 6);
    ctx.lineTo(17, -14);
    ctx.stroke();
  }
  ctx.restore();
}function renderUnitsAndEnemies(ctx, engine, layout) {
  const { cellSize, offsetX, offsetY } = layout;
  const time = engine.battleTime;

  // 1. Enemies (sorted by Y for proper overlap)
  const sortedEnemies = [...engine.enemies].sort((a, b) => a.y - b.y);
  for (const e of sortedEnemies) {
    const px = offsetX + e.x * cellSize;
    const py = offsetY + e.y * cellSize;
    _drawEnemy(ctx, e, px, py, cellSize, engine.map.enemyColor, time, engine.map.faction, engine.metaSave?.language || 'zh');
  }

  // 2. Formed Generals standing above their tile frame
  for (const f of engine.formedGenerals) {
    const cx = f.cells.reduce((s, p) => s + p[0] + 0.5, 0) / f.cells.length;
    const minR = Math.min(...f.cells.map(p => p[1]));
    const px = offsetX + cx * cellSize;
    const py = offsetY + minR * cellSize + 6;
    const st = engine.unitStates[f.key];
    const atkProgress = (st && st.atkAnimTimer > 0 && st.atkAnimDur > 0)
      ? (1 - st.atkAnimTimer / st.atkAnimDur)
      : 0;
    drawGeneralChibi(ctx, f.generalId, px, py, cellSize / 52 * 0.95, {
      time,
      atkProgress,
      atkAngle: st?.atkAngle || 0,
      famed: f.hasFamed,
    });
  }
}

function _drawBossSprite(ctx, bossId, isMidBoss, scale, bodyCol, hitFlash, bossForm = 1, hasShield = false, time = 0) {
  const ink = '#1E1A16';
  const skin = hitFlash ? '#FFFFFF' : (bossId === 'yoshimoto' ? '#F7EFE0' : '#E8C9A0');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;

  // Sumi-e ink-wash aura behind every Boss / Mid-Boss
  if (!hitFlash) {
    const auraR = (isMidBoss ? 19 : 23) * scale;
    const grad = ctx.createRadialGradient(0, -4 * scale, 2, 0, -4 * scale, auraR);
    grad.addColorStop(0, isMidBoss ? 'rgba(201, 162, 39, 0.25)' : 'rgba(179, 38, 42, 0.30)');
    grad.addColorStop(0.65, 'rgba(26, 23, 20, 0.22)');
    grad.addColorStop(1, 'rgba(26, 23, 20, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -4 * scale, auraR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Demon/form aura for Lu Bu form 4 or water shield glow for Cai Mao
  if (bossId === 'lubu' && bossForm >= 4 && !hitFlash) {
    ctx.fillStyle = 'rgba(214, 59, 47, 0.28)';
    ctx.beginPath();
    ctx.arc(0, -4 * scale, 18 * scale, 0, Math.PI * 2);
    ctx.fill();
  } else if (bossId === 'caimao' && hasShield && !hitFlash) {
    ctx.strokeStyle = 'rgba(142, 197, 232, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -4 * scale, 16 * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
  }

  // Mount / Palanquin / Back Banners behind body
  if (bossId === 'yoshimoto' && hasShield) {
    // Lacquered Imagawa palanquin (乘轿)
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#4B3522';
    ctx.fillRect(-18 * scale, 1 * scale, 36 * scale, 5 * scale);
    ctx.strokeRect(-18 * scale, 1 * scale, 36 * scale, 5 * scale);
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#6A7F3A';
    ctx.fillRect(-13 * scale, -4 * scale, 26 * scale, 13 * scale);
    ctx.strokeRect(-13 * scale, -4 * scale, 26 * scale, 13 * scale);
  } else if ((bossId === 'lubu' && bossForm >= 2) || bossId === 'katsuyori') {
    // Red Hare / Takeda charger warhorse
    ctx.fillStyle = hitFlash ? '#FFFFFF' : (bossId === 'lubu' ? '#B3262A' : '#3A2316');
    ctx.beginPath();
    ctx.ellipse(0, 5 * scale, 15 * scale, 7.5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#C9A227';
    ctx.fillRect(-10 * scale, 2 * scale, 20 * scale, 3 * scale);
  }

  if (bossId === 'mitsunari') {
    // Tall white Ishida back banner with "大"
    ctx.fillStyle = '#F7EFE0';
    ctx.fillRect(-17 * scale, -30 * scale, 10 * scale, 20 * scale);
    ctx.strokeRect(-17 * scale, -30 * scale, 10 * scale, 20 * scale);
    ctx.fillStyle = ink;
    ctx.font = `bold ${Math.round(8 * scale)}px "Yuji Syuku", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('大', -12 * scale, -20 * scale);
  } else if (bossId === 'yuanshao') {
    // Crimson imperial Yuan cloak
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#9E1F23';
    ctx.beginPath();
    ctx.moveTo(-12 * scale, -4 * scale);
    ctx.lineTo(-16 * scale, 12 * scale);
    ctx.lineTo(16 * scale, 12 * scale);
    ctx.lineTo(12 * scale, -4 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'caocao') {
    // Dark Wei warlord cape
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#1E2D4D';
    ctx.beginPath();
    ctx.moveTo(-12 * scale, -4 * scale);
    ctx.lineTo(-16 * scale, 12 * scale);
    ctx.lineTo(16 * scale, 12 * scale);
    ctx.lineTo(12 * scale, -4 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Armored / Robed Torso
  ctx.fillStyle = bodyCol;
  ctx.beginPath();
  ctx.moveTo(-10 * scale, -4 * scale);
  ctx.lineTo(10 * scale, -4 * scale);
  ctx.lineTo(12.5 * scale, 10 * scale);
  ctx.lineTo(-12.5 * scale, 10 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Armor / Robe trim
  if (!hitFlash) {
    if (bossId === 'katsuyori' || bossId === 'baba') {
      ctx.fillStyle = '#B02A2A';
      ctx.fillRect(-9 * scale, -3 * scale, 18 * scale, 11 * scale);
      _drawKamon(ctx, 'takeda', 0, 3 * scale, 4.2 * scale, '#E7C35A');
    } else if (bossId === 'yoshimoto' || bossId === 'asahina') {
      _drawKamon(ctx, 'date', 0, 3 * scale, 3.8 * scale, '#E7C35A'); // Imagawa Akatori / bar trim motif
    } else if (bossId === 'gaoshun' || bossId === 'zhanghe') {
      // Heavy iron plate bands
      ctx.fillStyle = '#4A433C';
      ctx.fillRect(-9 * scale, 0, 18 * scale, 3 * scale);
      ctx.fillRect(-9 * scale, 5 * scale, 18 * scale, 3 * scale);
    } else if (bossId === 'zhangjiao' || bossId === 'zhangbao_boss') {
      // Taoist yellow-gold sash
      ctx.fillStyle = '#E7C35A';
      ctx.fillRect(-10 * scale, 3 * scale, 20 * scale, 3 * scale);
    } else {
      ctx.fillStyle = '#C9A227';
      ctx.fillRect(-8 * scale, 3 * scale, 16 * scale, 2.5 * scale);
    }
  }

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -12 * scale, 7.2 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Face features (eyes / beard)
  if (!hitFlash) {
    ctx.fillStyle = (bossId === 'lubu' && bossForm >= 4) ? '#FF3B30' : ink;
    ctx.beginPath();
    ctx.arc(-2.4 * scale, -12 * scale, 1.2 * scale, 0, Math.PI * 2);
    ctx.arc(2.4 * scale, -12 * scale, 1.2 * scale, 0, Math.PI * 2);
    ctx.fill();
    if (bossId === 'zhangjiao' || bossId === 'caocao' || bossId === 'yuanshao') {
      ctx.fillStyle = bossId === 'zhangjiao' ? '#F4F1E8' : '#26201B';
      ctx.beginPath();
      ctx.moveTo(-2.5 * scale, -8.5 * scale);
      ctx.lineTo(0, -2.5 * scale);
      ctx.lineTo(2.5 * scale, -8.5 * scale);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Distinctive Headgear / Crowns / Helmets
  if (bossId === 'lubu') {
    // Golden circlet + soaring twin pheasant feathers
    ctx.fillStyle = '#C9A227';
    ctx.fillRect(-7 * scale, -19 * scale, 14 * scale, 4 * scale);
    ctx.strokeRect(-7 * scale, -19 * scale, 14 * scale, 4 * scale);
    ctx.strokeStyle = bossForm >= 4 ? '#FF453A' : '#E7C35A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-2 * scale, -19 * scale);
    ctx.quadraticCurveTo(-10 * scale, -29 * scale, -15 * scale, -35 * scale);
    ctx.moveTo(2 * scale, -19 * scale);
    ctx.quadraticCurveTo(10 * scale, -29 * scale, 15 * scale, -35 * scale);
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
  } else if (bossId === 'zhangjiao') {
    // Yellow Taoist lotus crown
    ctx.fillStyle = '#E7C35A';
    ctx.beginPath();
    ctx.moveTo(-7 * scale, -17 * scale);
    ctx.lineTo(-4 * scale, -26 * scale);
    ctx.lineTo(0, -22 * scale);
    ctx.lineTo(4 * scale, -26 * scale);
    ctx.lineTo(7 * scale, -17 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'zhangbao_boss') {
    // Yellow Turban knotted cloth crown
    ctx.fillStyle = '#D9B13A';
    ctx.fillRect(-8 * scale, -20 * scale, 16 * scale, 5 * scale);
    ctx.strokeRect(-8 * scale, -20 * scale, 16 * scale, 5 * scale);
    ctx.beginPath();
    ctx.moveTo(6 * scale, -18 * scale);
    ctx.lineTo(12 * scale, -13 * scale);
    ctx.stroke();
  } else if (bossId === 'yuanshao') {
    // Imperial flat-board Mian crown with dangling gold tassels
    ctx.fillStyle = '#C9A227';
    ctx.fillRect(-10 * scale, -23 * scale, 20 * scale, 4.5 * scale);
    ctx.strokeRect(-10 * scale, -23 * scale, 20 * scale, 4.5 * scale);
    ctx.fillStyle = '#E7C35A';
    ctx.fillRect(-6 * scale, -19 * scale, 2, 4);
    ctx.fillRect(0, -19 * scale, 2, 4);
    ctx.fillRect(4 * scale, -19 * scale, 2, 4);
  } else if (bossId === 'caocao') {
    // Winged dark Wei chancellor crown
    ctx.fillStyle = '#1E2D4D';
    ctx.fillRect(-7 * scale, -22 * scale, 14 * scale, 6 * scale);
    ctx.strokeRect(-7 * scale, -22 * scale, 14 * scale, 6 * scale);
    ctx.fillStyle = '#E7C35A';
    ctx.fillRect(-12 * scale, -19 * scale, 24 * scale, 2.5 * scale);
  } else if (bossId === 'yoshimoto') {
    // Tall lacquered black Eboshi noble hat
    ctx.fillStyle = '#1A1714';
    ctx.beginPath();
    ctx.moveTo(-6 * scale, -17 * scale);
    ctx.lineTo(-4 * scale, -30 * scale);
    ctx.lineTo(5 * scale, -28 * scale);
    ctx.lineTo(6 * scale, -17 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'otani') {
    // Otani Yoshitsugu iconic white linen head-wrap (白頭巾)
    ctx.fillStyle = '#F7EFE0';
    ctx.beginPath();
    ctx.arc(0, -13 * scale, 8 * scale, Math.PI * 0.9, Math.PI * 2.1);
    ctx.lineTo(8 * scale, -8 * scale);
    ctx.lineTo(-8 * scale, -8 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'katsuyori' || bossId === 'baba') {
    // Demon-horned Takeda Suwa kabuto
    ctx.fillStyle = '#8A1F1F';
    ctx.beginPath();
    ctx.arc(0, -15 * scale, 8 * scale, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#E7C35A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-4 * scale, -19 * scale); ctx.lineTo(-10 * scale, -27 * scale);
    ctx.moveTo(4 * scale, -19 * scale); ctx.lineTo(10 * scale, -27 * scale);
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
  } else if (bossId === 'mitsunari') {
    // Silver crescent / fan crest kabuto
    ctx.fillStyle = '#2A2A2A';
    ctx.beginPath();
    ctx.arc(0, -15 * scale, 8 * scale, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E7E7E7';
    ctx.fillRect(-2 * scale, -26 * scale, 4 * scale, 8 * scale);
  } else {
    // Iron warlord helmet (Zhang He / Cai Mao / Asahina / Gao Shun)
    ctx.fillStyle = bossId === 'caimao' ? '#24406E' : '#4A433C';
    ctx.beginPath();
    ctx.arc(0, -15 * scale, 7.8 * scale, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = bossId === 'gaoshun' ? '#B3262A' : '#E7C35A';
    ctx.fillRect(-3 * scale, -25 * scale, 6 * scale, 5 * scale);
    ctx.strokeRect(-3 * scale, -25 * scale, 6 * scale, 5 * scale);
  }

  // Distinctive Boss Weapon / Props
  if (bossId === 'lubu') {
    // Sky Piercer Halberd (方天画戟)
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(13 * scale, 10 * scale);
    ctx.lineTo(15 * scale, -24 * scale);
    ctx.stroke();
    ctx.fillStyle = '#DFE4EA';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(15 * scale, -29 * scale);
    ctx.lineTo(18 * scale, -20 * scale);
    ctx.lineTo(12 * scale, -20 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(15 * scale, -18 * scale, 5 * scale, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();
  } else if (bossId === 'zhangjiao') {
    // 9-section Taoist staff + crackling lightning orb
    ctx.strokeStyle = '#6A3A1A';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(12 * scale, 10 * scale);
    ctx.lineTo(12 * scale, -20 * scale);
    ctx.stroke();
    ctx.fillStyle = '#FFE27A';
    ctx.beginPath();
    ctx.arc(12 * scale, -22 * scale, (3.2 + Math.sin(time * 8) * 0.8) * scale, 0, Math.PI * 2);
    ctx.fill();
  } else if (bossId === 'zhangbao_boss') {
    // Floating yellow talisman papers
    ctx.fillStyle = '#F3D574';
    ctx.strokeStyle = '#B3262A';
    ctx.lineWidth = 1;
    const fy = Math.sin(time * 5) * 3;
    ctx.fillRect(11 * scale, -14 * scale + fy, 5 * scale, 8 * scale);
    ctx.strokeRect(11 * scale, -14 * scale + fy, 5 * scale, 8 * scale);
  } else if (bossId === 'zhanghe' || bossId === 'gaoshun') {
    // Heavy shield on left + spear on right
    ctx.fillStyle = bossId === 'gaoshun' ? '#1A1714' : '#3B5A9A';
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 1.5;
    ctx.fillRect(-15 * scale, -6 * scale, 7 * scale, 14 * scale);
    ctx.strokeRect(-15 * scale, -6 * scale, 7 * scale, 14 * scale);
  } else if (bossId === 'yoshimoto' || bossId === 'otani') {
    // Noble golden war fan
    ctx.fillStyle = '#E7C35A';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(10 * scale, 0);
    ctx.arc(12 * scale, -6 * scale, 6 * scale, 0, Math.PI * 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function _drawEnemy(ctx, e, px, py, cellSize, campColor, time, mapFaction = 'sg', lang = 'zh') {
  ctx.save();
  if (e.stealthTimer > 0) ctx.globalAlpha = 0.35;
  const isBoss = e.type === 'boss';
  const isMidBoss = e.type === 'midboss';
  const isElite = e.type === 'elite' || e.role === 'guard';
  const scale = isBoss ? 1.48 : (isMidBoss ? 1.32 : (isElite ? 1.18 : 0.90));
  const bob = (e.stunTimer > 0 || e.rootTimer > 0) ? 0 : Math.sin(time * 9 + e.id) * 1.8;
  const era = mapFaction === 'mix' ? (e.routeIdx === 1 ? 'sk' : 'sg') : mapFaction;

  ctx.translate(px, py + bob);

  // Shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 12 * scale, 11 * scale, 4 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  const hitFlash = e.hitFlash > 0;
  const bodyCol = e.defected ? '#E7C35A' : (hitFlash ? '#FFFFFF' : campColor);
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 2;

  if (isBoss || isMidBoss) {
    _drawBossSprite(ctx, e.bossId, isMidBoss, scale, bodyCol, hitFlash, e.bossForm || 1, e.shield > 0, time);
  } else {
    // Era-differentiated Regular Troops & Elites (Chinese SG vs Japanese SK)
    if (e.type === 'cav') {
      // Warhorse: Han brown/iron barding vs Sengoku dark-lacquered horse
      ctx.fillStyle = hitFlash ? '#FFFFFF' : (era === 'sk' ? '#2A221E' : '#6A4424');
      ctx.beginPath();
      ctx.ellipse(0, 4.5 * scale, 13.5 * scale, 7 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (!hitFlash) {
        ctx.fillStyle = era === 'sk' ? campColor : '#C9A227';
        ctx.fillRect(-9 * scale, 1 * scale, 18 * scale, 3 * scale);
      }
    }

    if (era === 'sk' && !hitFlash && (e.type === 'zoku' || e.type === 'cav' || isElite)) {
      // Ashigaru / Samurai back sashimono pennant
      ctx.fillStyle = isElite ? '#B3262A' : '#EFE4CC';
      ctx.fillRect(-13 * scale, -22 * scale, 5 * scale, 12 * scale);
      ctx.strokeRect(-13 * scale, -22 * scale, 5 * scale, 12 * scale);
      if (isElite) {
        ctx.fillStyle = '#E7C35A';
        ctx.font = `bold ${Math.round(6.5 * scale)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('将', -10.5 * scale, -14 * scale);
      }
    }

    // Torso (Han belted coat vs Sengoku Do-maru ashigaru armor)
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.moveTo(-8.5 * scale, -4 * scale);
    ctx.lineTo(8.5 * scale, -4 * scale);
    ctx.lineTo(10.5 * scale, 9 * scale);
    ctx.lineTo(-10.5 * scale, 9 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.fillStyle = era === 'sk' ? '#26201B' : '#C9A227';
      ctx.fillRect(-8 * scale, 2 * scale, 16 * scale, 2.5 * scale);
    }

    // Head
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#E8C9A0';
    ctx.beginPath();
    ctx.arc(0, -11 * scale, 6.5 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Era-distinctive Headgear & Shields / Weapons
    if (e.type === 'ninja') {
      if (era === 'sk') {
        // Sengoku Shinobi hood + silver headband + red scarf + kunai
        ctx.fillStyle = '#1C2438';
        ctx.beginPath();
        ctx.arc(0, -11.5 * scale, 7 * scale, Math.PI * 0.85, Math.PI * 2.15);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#D8DDE6';
        ctx.fillRect(-5 * scale, -15 * scale, 10 * scale, 2.5 * scale);
        ctx.fillStyle = '#B3262A';
        ctx.fillRect(-6 * scale, -5 * scale, 12 * scale, 3 * scale);
      } else {
        // Three Kingdoms Han Night-Scout (夜行斥候): dark cowl + curved daggers
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.arc(0, -12 * scale, 6.8 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(-6 * scale, -11 * scale, 12 * scale, 4 * scale);
      }
    } else if (e.type === 'shield') {
      if (era === 'sk') {
        // Sengoku Jingasa helmet + tall banded bamboo/wood Tate shield
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.moveTo(-10 * scale, -13 * scale);
        ctx.lineTo(0, -21 * scale);
        ctx.lineTo(10 * scale, -13 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#8A6A3A';
        ctx.fillRect(-11 * scale, -8 * scale, 9 * scale, 17 * scale);
        ctx.strokeRect(-11 * scale, -8 * scale, 9 * scale, 17 * scale);
        ctx.fillStyle = '#2B2622';
        ctx.fillRect(-11 * scale, -2 * scale, 9 * scale, 2 * scale);
        ctx.fillRect(-11 * scale, 4 * scale, 9 * scale, 2 * scale);
      } else {
        // Han Iron Helmet (兜鍪) + bronze-studded Hexagonal Tower Shield
        ctx.fillStyle = '#4A433C';
        ctx.beginPath();
        ctx.arc(0, -13 * scale, 7 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#5A432C';
        ctx.beginPath();
        ctx.moveTo(-12 * scale, -6 * scale);
        ctx.lineTo(-7 * scale, -9 * scale);
        ctx.lineTo(-2 * scale, -6 * scale);
        ctx.lineTo(-2 * scale, 7 * scale);
        ctx.lineTo(-7 * scale, 10 * scale);
        ctx.lineTo(-12 * scale, 7 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#C9A227';
        ctx.beginPath();
        ctx.arc(-7 * scale, 0.5 * scale, 2.2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isElite) {
      if (era === 'sk') {
        // Sengoku Samurai Commander: horned Kabuto
        ctx.fillStyle = '#1A1714';
        ctx.beginPath();
        ctx.arc(0, -13 * scale, 7.2 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-3 * scale, -17 * scale); ctx.lineTo(-8 * scale, -24 * scale);
        ctx.moveTo(3 * scale, -17 * scale); ctx.lineTo(8 * scale, -24 * scale);
        ctx.stroke();
      } else {
        // Three Kingdoms Elite General: Han iron helm + crimson plume + "将" crest
        ctx.fillStyle = '#4A433C';
        ctx.beginPath();
        ctx.arc(0, -13 * scale, 7.2 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#B3262A';
        ctx.fillRect(-2 * scale, -24 * scale, 4 * scale, 6 * scale);
        ctx.fillStyle = '#C9A227';
        ctx.fillRect(-6, -28, 12, 10);
        ctx.strokeRect(-6, -28, 12, 10);
        ctx.fillStyle = '#1A1714';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('将', 0, -20.5);
      }
    } else if (e.type === 'crossbow') {
      // Crossbowman headband & bow icon
      ctx.fillStyle = '#4A3A5A';
      ctx.fillRect(-7 * scale, -17 * scale, 14 * scale, 4.5 * scale);
      ctx.strokeRect(-7 * scale, -17 * scale, 14 * scale, 4.5 * scale);
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(8 * scale, -6 * scale, 6 * scale, -0.8, 0.8);
      ctx.stroke();
    } else {
      // Base zoku / cav
      if (era === 'sk') {
        // Conical lacquer Jingasa (陣笠)
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.moveTo(-10 * scale, -13 * scale);
        ctx.lineTo(0, -21 * scale);
        ctx.lineTo(10 * scale, -13 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#C9A227';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-9 * scale, -13.5 * scale);
        ctx.lineTo(9 * scale, -13.5 * scale);
        ctx.stroke();
      } else {
        // Han Soldier / Yellow Turban knotted cloth headband
        ctx.fillStyle = campColor;
        ctx.fillRect(-6.8 * scale, -17 * scale, 13.6 * scale, 4.5 * scale);
        ctx.strokeRect(-6.8 * scale, -17 * scale, 13.6 * scale, 4.5 * scale);
        ctx.beginPath();
        ctx.moveTo(6 * scale, -15 * scale);
        ctx.lineTo(10.5 * scale, -11 * scale);
        ctx.stroke();
      }
    }
  }

  // Defected Kobayakawa label
  if (e.defected) {
    ctx.fillStyle = '#C9A227';
    ctx.font = 'bold 10px "Yuji Syuku", serif';
    ctx.textAlign = 'center';
    ctx.fillText('寝返', 0, -22);
  }

  // Status overlays
  if (e.burnTimer > 0) {
    ctx.fillStyle = 'rgba(232, 116, 42, 0.75)';
    ctx.beginPath();
    ctx.arc(7 * scale, -8 * scale, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (e.slowTimer > 0) {
    ctx.strokeStyle = '#8EC5E8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 8 * scale, 9 * scale, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (e.stunTimer > 0) {
    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -22 * scale, 5, time * 6, time * 6 + Math.PI * 1.4);
    ctx.stroke();
  }
  if (e.rootTimer > 0) {
    ctx.strokeStyle = '#7A3AA0';
    ctx.lineWidth = 2;
    ctx.strokeRect(-9 * scale, -9 * scale, 18 * scale, 18 * scale);
  }

  // HP bar & Shield & Block count
  if (!e.defected) {
    const bw = (isBoss ? 56 : (isMidBoss ? 46 : 30));
    const bh = (isBoss || isMidBoss) ? 5.5 : 4;
    const by = -21 * scale;
    if (isBoss || isMidBoss) {
      const sb = e.storyBoss || STORY_BOSSES[e.bossId];
      const rawTitle = sb?.title?.[lang] || sb?.title?.zh || t(lang, `bosses.${e.bossId}.title`);
      const rawName = sb?.name?.[lang] || sb?.name?.zh || t(lang, `bosses.${e.bossId}.name`);
      const bTitle = (rawTitle && !String(rawTitle).startsWith('bosses.')) ? rawTitle : '';
      const bName = (rawName && !String(rawName).startsWith('bosses.')) ? rawName : (lang === 'ja' ? '敵将' : '敌将');
      const label = bTitle ? `${bTitle}·${bName}` : bName;
      const phaseKanji = ['壱', '弐', '参', '肆'][(e.bossForm ? e.bossForm - 1 : (e.storyPhaseIdx || 0))] || '壱';
      ctx.font = 'bold 8.5px "LXGW WenKai", sans-serif';
      const tw = ctx.measureText(label).width;
      const pillW = Math.min(92, tw + 22);
      ctx.fillStyle = 'rgba(26, 23, 20, 0.86)';
      ctx.fillRect(-pillW / 2, by - 13, pillW, 11);
      ctx.strokeStyle = isBoss ? '#C9A227' : '#8A7E72';
      ctx.lineWidth = 0.9;
      ctx.strokeRect(-pillW / 2, by - 13, pillW, 11);
      // Phase seal on left
      ctx.fillStyle = '#B3262A';
      ctx.fillRect(-pillW / 2 + 1, by - 12, 11, 9);
      ctx.fillStyle = '#F7EFE0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(phaseKanji, -pillW / 2 + 6.5, by - 7.5);
      ctx.fillText(label, 5, by - 7.5);
    }
    ctx.fillStyle = 'rgba(26, 23, 20, 0.82)';
    ctx.fillRect(-bw / 2 - 1, by - 1, bw + 2, bh + 2);
    const hpPct = Math.max(0, e.hp / e.maxHp);
    ctx.fillStyle = (isBoss || isMidBoss) ? '#B3262A' : '#C23B2F';
    ctx.fillRect(-bw / 2, by, bw * hpPct, bh);
    if (isBoss || isMidBoss) {
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 0.9;
      ctx.strokeRect(-bw / 2 - 1, by - 1, bw + 2, bh + 2);
    }

    if (e.shield > 0 && e.maxShield > 0) {
      const shPct = Math.max(0, e.shield / e.maxShield);
      ctx.fillStyle = '#F4F1E8';
      ctx.fillRect(-bw / 2, by - 3, bw * shPct, 2.5);
    }

    if (e.block > 0) {
      ctx.fillStyle = '#F4F1E8';
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1;
      ctx.fillRect(-bw / 2 - 11, by - 3, 9, 9);
      ctx.strokeRect(-bw / 2 - 11, by - 3, 9, 9);
      ctx.fillStyle = '#1A1714';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(e.block), -bw / 2 - 6.5, by + 4.5);
    }
  }

  ctx.restore();
}function drawBossPortrait(ctx, bossId, cx, cy, s = 1) {
  const b = BOSSES[bossId] || MID_BOSSES[bossId];
  if (!b) return;
  ctx.save();
  ctx.translate(cx, cy + 4 * s);
  ctx.scale(s, s);
  _drawBossSprite(ctx, bossId, !!MID_BOSSES[bossId], 1.28, b.color, false, 1, !!b.shieldRatio, 0);
  ctx.restore();
}


// === src/ui/helpers.js ===
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}function hydrateCanvasPortraits(rootEl) {
  const dpr = Math.max(2, Math.min(3, (typeof window !== 'undefined' && window.devicePixelRatio) || 2));
  const prepHiDpi = (cv) => {
    const logicalW = parseInt(cv.dataset.logicalW || cv.getAttribute('width') || cv.width || 64, 10);
    const logicalH = parseInt(cv.dataset.logicalH || cv.getAttribute('height') || cv.height || 64, 10);
    cv.dataset.logicalW = String(logicalW);
    cv.dataset.logicalH = String(logicalH);
    cv.style.width = `${logicalW}px`;
    cv.style.height = `${logicalH}px`;
    const targetW = Math.round(logicalW * dpr);
    const targetH = Math.round(logicalH * dpr);
    if (cv.width !== targetW) cv.width = targetW;
    if (cv.height !== targetH) cv.height = targetH;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, logicalW, logicalH);
    return { ctx, w: logicalW, h: logicalH };
  };

  const genCanvases = rootEl.querySelectorAll('canvas[data-gen-id]');
  for (const cv of genCanvases) {
    const id = cv.dataset.genId;
    const sil = cv.dataset.silhouette === '1';
    const scale = parseFloat(cv.dataset.scale || '1');
    const { ctx, w, h } = prepHiDpi(cv);
    drawGeneralChibi(ctx, id, w / 2, h * 0.58, scale, { static: true, silhouette: sil, noShadow: true });
  }
  const bossCanvases = rootEl.querySelectorAll('canvas[data-boss-id]');
  for (const cv of bossCanvases) {
    const id = cv.dataset.bossId;
    const scale = parseFloat(cv.dataset.scale || '1');
    const { ctx, w, h } = prepHiDpi(cv);
    drawBossPortrait(ctx, id, w / 2, h * 0.58, scale);
  }
}function showToast(msg) {
  let el = document.getElementById('toast-container');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast-container';
    document.body.appendChild(el);
  }
  const item = document.createElement('div');
  item.className = 'toast-item';
  item.textContent = msg;
  el.appendChild(item);
  setTimeout(() => {
    item.classList.add('fade-out');
    setTimeout(() => item.remove(), 300);
  }, 2000);
}


// === src/ui/icons.js ===
// Sumi-e / ancient ink-wash inline SVG icon library (zero external dependencies)

const ICON_PATHS = {
  // Ancient rolled scroll / bamboo slip (成就)
  scroll: `<path d="M7 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3Z" fill="currentColor" fill-opacity="0.08"/>
    <path d="M18 4a2 2 0 0 1 2 2v1H7a2 2 0 0 1-2-2c0-.55.45-1 1-1Z"/>
    <path d="M6 17h12v1a2 2 0 0 1-2 2H6a2 2 0 0 1 0-4Z"/>
    <path d="M8.5 10.5h7M8.5 13.5h5"/>`,

  // Traditional archery target with arrow (练兵场)
  target: `<circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.06"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
    <path d="M19.5 4.5 13 11m6.5-6.5h-3m3 0v3"/>`,

  // Ancient bronze padlock (未解锁)
  lock: `<rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor" fill-opacity="0.12"/>
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>
    <circle cx="12" cy="15" r="1.2" fill="currentColor"/>
    <path d="M12 16.2v1.8"/>`,

  // Yin-yang / Taiji ink seal (无尽)
  taiji: `<circle cx="12" cy="12" r="9"/>
    <path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9 9 9 0 0 1 0-18Z" fill="currentColor" fill-opacity="0.82"/>
    <circle cx="12" cy="7.5" r="1.3" fill="currentColor"/>
    <circle cx="12" cy="16.5" r="1.3" stroke="none" fill="#EFE4CC"/>`,

  // War banner / pennant (编队)
  flag: `<path d="M6 3v18"/>
    <path d="M6 4.5h12l-2.5 4 2.5 4H6Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="M9 8.5h4"/>`,

  // Crossed swords (武库 / 出征 / 装备)
  swords: `<path d="M4.5 19.5 19 5l1.5-1.5L19 5l-2 1.5L6.5 17"/>
    <path d="M19.5 19.5 5 5 3.5 3.5 5 5l2 1.5L17.5 17"/>
    <path d="m6 15 3 3m6-3-3 3"/>
    <path d="m3.5 20.5 2-2m15 2-2-2"/>`,

  // Unfolded battle map (战役)
  map: `<path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20Z" fill="currentColor" fill-opacity="0.08"/>
    <path d="M9 4v13.5M15 6.5V20"/>
    <path d="m11.2 10.5 1.8 1.8m0-1.8-1.8 1.8"/>`,

  // Thread-bound ancient chronicle (图鉴)
  book: `<path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 0 5 22Z" fill="currentColor" fill-opacity="0.08"/>
    <path d="M5 4.5V20a2 2 0 0 0 2 2h12v-4H7.5A2.5 2.5 0 0 0 5 20"/>
    <path d="M9 6.5h6M9 10h6M9 13.5h4"/>`,

  // Traditional wooden cog / mechanism (设置)
  gear: `<circle cx="12" cy="12" r="3.2"/>
    <path d="M12 2.8v2.2m0 14v2.2M4.8 6.5l1.9 1.1m10.6 6.1 1.9 1.1M4.8 17.5l1.9-1.1m10.6-6.1 1.9-1.1M2.8 12H5m14 0h2.2"/>
    <circle cx="12" cy="12" r="6.5" stroke-dasharray="3.2 2.4"/>`,

  // Ancient war buckler / shield (守护目标)
  shield: `<path d="M12 3.2 5 6.2v5.4c0 4.6 3 8.4 7 9.6 4-1.2 7-5 7-9.6V6.2Z" fill="currentColor" fill-opacity="0.12"/>
    <path d="M12 7v9.5M8.5 10.5h7"/>`,

  // Forged iron ingot & hammer (精铁)
  iron: `<path d="M5 17.5h14l-1.8-4H6.8Z" fill="currentColor" fill-opacity="0.18"/>
    <path d="m13.5 5.5 4 4-2 2-4-4Z" fill="currentColor" fill-opacity="0.22"/>
    <path d="m12.5 8.5-5 5"/>`,

  // Farming hoe / mattock (开垦)
  hoe: `<path d="M5 19 16.5 7.5"/>
    <path d="m13.5 4.5 5.5 5.5-2.5 1.5-4.5-4.5Z" fill="currentColor" fill-opacity="0.22"/>`,

  // Two ink brush vertical bars (暂停)
  pause: `<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.4"/>`,

  // Ancient bronze ding / chalice (成就达成)
  trophy: `<path d="M7 5h10v5a5 5 0 0 1-10 0Z" fill="currentColor" fill-opacity="0.14"/>
    <path d="M7 7H4.5a1.5 1.5 0 0 0 0 3H7m10-3h2.5a1.5 1.5 0 0 1 0 3H17"/>
    <path d="M12 15v4m-3.5 1h7"/>`,

  // Ink brush & inkstone (皮肤解锁)
  palette: `<path d="M12 4C7.5 4 4 7.3 4 11.4c0 2.7 1.8 4.4 4.2 4.4h1.3c1 0 1.5.7 1.3 1.7-.2.9.4 2.5 2 2.5 4.2 0 7.2-3.4 7.2-8C20 7.5 16.5 4 12 4Z" fill="currentColor" fill-opacity="0.1"/>
    <circle cx="8.5" cy="10" r="1" fill="currentColor"/>
    <circle cx="12" cy="8" r="1" fill="currentColor"/>
    <circle cx="15.5" cy="10.5" r="1" fill="currentColor"/>`,

  // Kit icons (锦囊)
  kit_fire: `<path d="M12.5 3.5c1.5 3 4.5 5 4.5 9a5 5 0 0 1-10 0c0-2.5 1.5-4.5 2.5-5.5 0 1.5 1 2.2 1.8 2.2.2-2.2.6-4.2 1.2-5.7Z" fill="currentColor" fill-opacity="0.18"/>
    <path d="M10.5 15.5a2 2 0 0 0 3.2-1.8c0-1-.8-1.8-1.5-2.5-.5.8-1.7 1.8-1.7 4.3Z"/>`,
  kit_discount: `<circle cx="12" cy="12" r="7.5" fill="currentColor" fill-opacity="0.12"/>
    <rect x="9.5" y="9.5" width="5" height="5" stroke-width="1.6"/>
    <path d="M12 2.5v2m0 15v2"/>`,
  kit_pick: `<rect x="5" y="4" width="14" height="16" rx="2" fill="currentColor" fill-opacity="0.1"/>
    <path d="M8.5 9.5h7M12 7v10M9 15.5h6"/>`,
  kit_food: `<path d="M6 10h12l-1.2 8.5H7.2Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="M8.5 10c0-2.5 1.6-4.5 3.5-4.5s3.5 2 3.5 4.5M9 14h6"/>`,
  kit_drum: `<ellipse cx="12" cy="8" rx="6.5" ry="2.8" fill="currentColor" fill-opacity="0.16"/>
    <path d="M5.5 8v7.5c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8V8"/>
    <path d="m7 4 3.5 3m6.5-3-3.5 3"/>`,
  kit_wall: `<path d="M4 19h16V9h-3v2.5h-3V9h-4v2.5H7V9H4Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="M4 14.5h16M9 14.5V19m6-4.5V19"/>`,
  kit_seek: `<circle cx="10.5" cy="10.5" r="6" fill="currentColor" fill-opacity="0.1"/>
    <path d="m15 15 4.5 4.5M8.5 10.5h4M10.5 8.5v4"/>`,
  kit_whetstone: `<path d="M4 17 15 6l5 5L9 22Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="m13 8 5 5M6.5 14.5l5 5"/>`,
  kit_ambush: `<path d="M4 19c2-5 4.5-8 8-8s6 3 8 8" fill="currentColor" fill-opacity="0.14"/>
    <path d="M12 4v7m-4-3 4 3 4-3"/>`,
  kit_gale: `<path d="M4 9h11a2.5 2.5 0 1 0-2.2-3.6M3 13.5h15a2.5 2.5 0 1 1-2.2 3.6M5 17.5h7"/>`,
};function icon(name, extraClass = '') {
  const paths = ICON_PATHS[name] || ICON_PATHS.scroll;
  const cls = extraClass ? `ink-svg-icon ${extraClass}` : 'ink-svg-icon';
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}function svgLockGlyph(x, y, size) {
  const s = size / 24;
  return `<g transform="translate(${(x - size / 2).toFixed(2)},${(y - size / 2).toFixed(2)}) scale(${s.toFixed(3)})" fill="none" stroke="#6E655A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="5" y="10.5" width="14" height="10" rx="2" fill="#6E655A" fill-opacity="0.22"/>
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>
  </g>`;
}


// === src/ui/menuView.js ===
function renderMenuView(container, app) {
  const save = app.save;
  const lang = save.language;
  const battleSnap = loadBattleSave();
  const endlessOpen = isEndlessUnlocked(save);
  const totalFrags = Object.values(save.fragments || {}).reduce((a, b) => a + b, 0);

  let resumeHtml = '';
  if (battleSnap) {
    const ch = battleSnap.mode === 'story' && battleSnap.chapterId ? STORY_CHAPTER_MAP[battleSnap.chapterId] : null;
    const mapName = ch ? (ch.title[lang] || ch.title.zh) : t(lang, `maps.${battleSnap.mapId}.name`);
    const modeName = t(lang, `mode.${battleSnap.mode || 'campaign'}`);
    const desc = t(lang, 'menu.resumeDesc', {
      map: mapName,
      wave: battleSnap.wave || 1,
      mode: modeName,
    });
    resumeHtml = `
      <div class="resume-banner">
        <div class="resume-stamp">続</div>
        <div class="resume-info">
          <div class="resume-title">${t(lang, 'menu.resumeBattle')}</div>
          <div class="resume-sub">${desc}</div>
        </div>
        <div class="resume-actions">
          <button class="btn-primary btn-sm" id="btn-resume-battle">${t(lang, 'battle.resume')}</button>
          <button class="btn-secondary btn-xs" id="btn-discard-battle">${t(lang, 'menu.discardBattle')}</button>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="menu-screen">
      <div class="menu-art-layer"></div>
      <div class="menu-vignette"></div>

      <div class="menu-top-bar">
        <button class="res-pill" id="btn-top-iron">
          <span class="res-icon">${icon('iron')}</span>
          <span>${t(lang, 'menu.iron')}</span>
          <strong>${save.iron}</strong>
        </button>
        <button class="res-pill" id="btn-top-frag">
          <span class="res-icon">✦</span>
          <span>${t(lang, 'menu.fragments')}</span>
          <strong>${totalFrags}</strong>
        </button>
      </div>

      <div class="menu-hero">
        <div class="title-plaque">
          <div class="plaque-faction-tags">
            <span class="faction-tag-sg">${t(lang, 'menu.sgBanner')}</span>
            <span class="plaque-cross">×</span>
            <span class="faction-tag-sk">${t(lang, 'menu.skBanner')}</span>
          </div>
          <h1 class="game-title-kanji">${t(lang, 'gameTitle')}</h1>
          <div class="title-seal-mark">印</div>
          <p class="game-subtitle">${t(lang, 'subtitle')}</p>
        </div>
      </div>

      ${resumeHtml}

      <div class="menu-center">
        <button class="sortie-plaque-btn" id="btn-main-sortie">
          <span class="sortie-ornament">❖</span>
          <span class="sortie-text-col">
            <span class="sortie-kanji">${t(lang, 'menu.sortie')}</span>
            <span class="sortie-sub">${t(lang, 'campaign.title')}</span>
          </span>
          <span class="sortie-ornament">❖</span>
        </button>
      </div>

      <div class="menu-side-row">
        <button class="talisman-btn" id="btn-achievements">
          <span class="talisman-icon">${icon('scroll')}</span>
          <span class="talisman-label">${t(lang, 'menu.achievements')}</span>
          <span class="talisman-sub">${save.achievements.length}/23</span>
        </button>
        <button class="talisman-btn" id="btn-training">
          <span class="talisman-icon">${icon('target')}</span>
          <span class="talisman-label">${t(lang, 'menu.training')}</span>
          <span class="talisman-sub">演武</span>
        </button>
        <button class="talisman-btn ${endlessOpen ? '' : 'locked'}" id="btn-endless">
          <span class="talisman-icon">${endlessOpen ? icon('taiji') : icon('lock')}</span>
          <span class="talisman-label">${t(lang, 'menu.endless')}</span>
          <span class="talisman-sub">${endlessOpen ? '∞' : '0/6'}</span>
        </button>
      </div>
    </div>
  `;

  container.querySelector('#btn-main-sortie').addEventListener('click', () => {
    audio.playSfx('sortie');
    app.navigate('campaign');
  });

  container.querySelector('#btn-achievements').addEventListener('click', () => {
    audio.playSfx('click');
    app.navigate('achievements');
  });

  container.querySelector('#btn-training').addEventListener('click', () => {
    audio.playSfx('click');
    app.navigate('campaign', { openMode: 'training' });
  });

  container.querySelector('#btn-endless').addEventListener('click', () => {
    audio.playSfx('click');
    if (!endlessOpen) {
      app.toast(t(lang, 'menu.endlessLocked'));
      return;
    }
    app.navigate('campaign', { openMode: 'endless' });
  });

  container.querySelector('#btn-top-iron')?.addEventListener('click', () => app.navigate('armory'));
  container.querySelector('#btn-top-frag')?.addEventListener('click', () => app.navigate('armory', { tab: 'fragments' }));

  if (battleSnap) {
    container.querySelector('#btn-resume-battle').addEventListener('click', () => {
      audio.playSfx('sortie');
      app.resumeSavedBattle();
    });
    container.querySelector('#btn-discard-battle').addEventListener('click', () => {
      audio.playSfx('click');
      clearBattleSave();
      renderMenuView(container, app);
    });
  }
}


// === src/data/geoData.js ===
// Pre-rendered Sumi-e basemap metadata & exact Web Mercator projection + collision-free node layoutconst GEO_MAPS = {
  shu_all: { img: 'assets/map_geo_shu_all.jpg', width: 750, height: 900, bounds: { lonMin: 100.5, lonMax: 123.5, latMin: 25.0, latMax: 42.5 } },
  shu_v1:  { img: 'assets/map_geo_shu_v1.jpg',  width: 750, height: 900, bounds: { lonMin: 110.5, lonMax: 121.0, latMin: 32.0, latMax: 41.5 } },
  shu_v2:  { img: 'assets/map_geo_shu_v2.jpg',  width: 750, height: 900, bounds: { lonMin: 109.5, lonMax: 116.5, latMin: 26.5, latMax: 35.0 } },
  shu_v3:  { img: 'assets/map_geo_shu_v3.jpg',  width: 750, height: 900, bounds: { lonMin: 102.5, lonMax: 109.0, latMin: 29.2, latMax: 35.2 } },
  shu_v4:  { img: 'assets/map_geo_shu_v4.jpg',  width: 750, height: 900, bounds: { lonMin: 103.5, lonMax: 114.2, latMin: 28.5, latMax: 37.2 } },

  oda_all: { img: 'assets/map_geo_oda_all.jpg', width: 750, height: 900, bounds: { lonMin: 134.4, lonMax: 139.8, latMin: 33.8, latMax: 37.4 } },
  oda_v1:  { img: 'assets/map_geo_oda_v1.jpg',  width: 750, height: 900, bounds: { lonMin: 135.95, lonMax: 137.65, latMin: 34.45, latMax: 35.75 } },
  oda_v2:  { img: 'assets/map_geo_oda_v2.jpg',  width: 750, height: 900, bounds: { lonMin: 135.45, lonMax: 137.45, latMin: 34.70, latMax: 36.15 } },
  oda_v3:  { img: 'assets/map_geo_oda_v3.jpg',  width: 750, height: 900, bounds: { lonMin: 135.60, lonMax: 138.45, latMin: 34.25, latMax: 36.10 } },
  oda_v4:  { img: 'assets/map_geo_oda_v4.jpg',  width: 750, height: 900, bounds: { lonMin: 134.60, lonMax: 139.60, latMin: 33.90, latMax: 37.20 } },

  campaign_cn: { img: 'assets/map_geo_campaign_cn.jpg', width: 750, height: 520, bounds: { lonMin: 106.0, lonMax: 122.5, latMin: 26.5, latMax: 41.0 } },
  campaign_jp: { img: 'assets/map_geo_campaign_jp.jpg', width: 750, height: 520, bounds: { lonMin: 135.0, lonMax: 138.8, latMin: 34.2, latMax: 36.4 } },
};

function latToMercY(lat) {
  const rad = (Math.max(-85, Math.min(85, lat)) * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}function projectLatLngPct(lat, lng, mapMeta) {
  const { bounds } = mapMeta;
  const x = ((lng - bounds.lonMin) / (bounds.lonMax - bounds.lonMin)) * 100;
  const yMin = latToMercY(bounds.latMin);
  const yMax = latToMercY(bounds.latMax);
  const y = (1 - (latToMercY(lat) - yMin) / (yMax - yMin)) * 100;
  return { x, y };
}

/**
 * Deterministic screen-space collision solver for map nodes + plaques.
 * items: [{ px, py }] in percentage (0..100).
 * frameW, frameH: reference CSS pixel dimensions (e.g. 345 x 414).
 * boxW, boxH: minimum clear bounding box around each node+label in CSS px.
 * Returns [{ px, py, bx, by, displaced }] in percentage (0..100).
 */function resolveNodeLayout(items, frameW = 345, frameH = 414, boxW = 92, boxH = 84) {
  const padX = Math.max(boxW * 0.54, 48);
  const padYTop = 30;
  const padYBot = Math.max(boxH * 0.65, 52);

  const nodes = items.map((it, idx) => {
    const ax = (it.px / 100) * frameW;
    const ay = (it.py / 100) * frameH;
    return {
      idx,
      ax,
      ay,
      x: Math.max(padX, Math.min(frameW - padX, ax)),
      y: Math.max(padYTop, Math.min(frameH - padYBot, ay)),
    };
  });

  // Deterministic iterative repulsion
  for (let iter = 0; iter < 60; iter++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
          // Break exact/near ties along a clean radial direction
          dx = (i % 2 === 0 ? -1 : 1) * 1.5;
          dy = -1.5;
        }
        const ox = boxW - Math.abs(dx);
        const oy = boxH - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) {
            const push = ox * 0.54 * (dx >= 0 ? 1 : -1);
            a.x -= push;
            b.x += push;
          } else {
            const push = oy * 0.54 * (dy >= 0 ? 1 : -1);
            a.y -= push;
            b.y += push;
          }
        }
      }
      // Gentle tether to true geographic pin
      nodes[i].x += (nodes[i].ax - nodes[i].x) * 0.04;
      nodes[i].y += (nodes[i].ay - nodes[i].y) * 0.04;
      // Clamp inside visible frame
      nodes[i].x = Math.max(padX, Math.min(frameW - padX, nodes[i].x));
      nodes[i].y = Math.max(padYTop, Math.min(frameH - padYBot, nodes[i].y));
    }
  }

  return nodes.map((n, i) => {
    const dist = Math.hypot(n.x - n.ax, n.y - n.ay);
    return {
      px: items[i].px,
      py: items[i].py,
      bx: (n.x / frameW) * 100,
      by: (n.y / frameH) * 100,
      displaced: dist > 10,
    };
  });
}


// === src/ui/storyMapView.js ===

function shortChapterName(ch, lang) {
  const full = ch.title[lang] || ch.title.zh;
  const parts = full.split(/[·・]/);
  return (parts[1] || full).trim();
}function renderStoryMapView(container, app, params = {}) {
  const save = app.save;
  const lang = save.language;
  const storyLine = params.storyLine || 'shu';
  const lineChapters = STORY_CHAPTERS.filter(c => c.line === storyLine);
  const vols = STORY_VOLUMES.filter(v => v.line === storyLine);

  // Determine current active chapter (first unlocked & uncleared, else last cleared)
  let currentCh = lineChapters[0];
  for (const ch of lineChapters) {
    if (isStoryChapterUnlocked(save, ch.id) && !save.storyProgress?.[ch.id]?.cleared) {
      currentCh = ch;
      break;
    }
    if (save.storyProgress?.[ch.id]?.cleared) currentCh = ch;
  }

  let activeVol = params.storyVol !== undefined ? params.storyVol : currentCh.volume;
  const shuStars = getStoryLineStars(save, 'shu');
  const odaStars = getStoryLineStars(save, 'oda');
  const flagCls = storyLine === 'shu' ? 'shu' : 'oda';

  container.innerHTML = `
    <div class="story-map-shell">
      <div class="story-line-switch">
        <button class="story-line-btn ${storyLine === 'shu' ? 'active shu' : ''}" data-story-line="shu">
          <span class="story-line-name">${t(lang, 'story.shuLine')}</span>
          <span class="story-line-stars">★ ${shuStars.total}/${shuStars.max}</span>
        </button>
        <button class="story-line-btn ${storyLine === 'oda' ? 'active oda' : ''}" data-story-line="oda">
          <span class="story-line-name">${t(lang, 'story.odaLine')}</span>
          <span class="story-line-stars">★ ${odaStars.total}/${odaStars.max}</span>
        </button>
      </div>

      <div class="story-vol-bar">
        <button class="vol-pill ${activeVol === 'all' ? 'active' : ''}" data-vol="all">${lang === 'ja' ? '全図' : '总览'}</button>
        ${vols.map(v => `
          <button class="vol-pill ${activeVol === v.volume ? 'active' : ''}" data-vol="${v.volume}">
            ${(v.title[lang] || v.title.zh).split(/[·・]/)[0].trim()}
          </button>
        `).join('')}
      </div>

      <div class="geo-map-frame scroll-unfold" id="story-map-frame">
        <img class="geo-basemap-img" id="story-basemap-img" alt="" draggable="false" />
        <svg class="geo-overlay-svg" id="story-overlay-svg" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
        <div class="geo-nodes-layer" id="story-nodes-layer"></div>
        <button class="swipe-nav-btn prev" id="btn-vol-prev" aria-label="Previous volume">‹</button>
        <button class="swipe-nav-btn next" id="btn-vol-next" aria-label="Next volume">›</button>
        <div class="vol-caption-badge" id="vol-caption-badge"></div>
      </div>

      <div id="story-detail-sheet-slot"></div>
    </div>
  `;

  const frameEl = container.querySelector('#story-map-frame');
  const imgEl = container.querySelector('#story-basemap-img');
  const svgEl = container.querySelector('#story-overlay-svg');
  const nodesEl = container.querySelector('#story-nodes-layer');
  const prevBtn = container.querySelector('#btn-vol-prev');
  const nextBtn = container.querySelector('#btn-vol-next');
  const captionEl = container.querySelector('#vol-caption-badge');
  const sheetSlot = container.querySelector('#story-detail-sheet-slot');

  const openDetailSheet = (chId) => {
    const ch = lineChapters.find(c => c.id === chId);
    if (!ch) return;
    const unlocked = isStoryChapterUnlocked(save, ch.id);
    const prog = save.storyProgress?.[ch.id] || { cleared: false, stars: 0, ifCleared: false, firstClearClaimed: false };
    const reward = ch.firstClearReward;
    const starsHtml = [1, 2, 3].map(s => `<span class="${s <= (prog.stars || 0) ? 'star-on' : 'star-off'}">★</span>`).join('');

    sheetSlot.innerHTML = `
      <div class="story-sheet-backdrop" id="story-sheet-backdrop">
        <div class="story-bottom-sheet">
          <button class="modal-close" id="close-story-sheet">✕</button>
          <div class="sheet-eraloc">${ch.eraLoc[lang] || ch.eraLoc.zh} · ${t(lang, 'story.wavesCount', { n: ch.maxWaves })}</div>
          <div class="sheet-title-row">
            <h3>${ch.title[lang] || ch.title.zh}</h3>
            <div class="story-ch-stars">${starsHtml}</div>
          </div>
          <p class="sheet-obj">${ch.objective.desc[lang] || ch.objective.desc.zh}</p>
          <div class="sheet-tags-row">
            ${ch.mandatoryLoss ? `<span class="story-tag loss">${t(lang, 'story.mandatoryLossTag')}</span>` : ''}
            ${prog.ifCleared ? `<span class="story-tag if-tag">${t(lang, 'story.ifClearedBadge')}</span>` : ''}
            ${!prog.firstClearClaimed && reward ? `<span class="story-reward-tag">${t(lang, 'story.firstClearReward', { iron: reward.iron, frag: reward.fragments })}${reward.famedPick ? t(lang, 'story.famedPickBonus') : ''}</span>` : ''}
          </div>
          ${unlocked
            ? `<button class="btn-primary btn-full" id="btn-story-sortie">${icon('swords')} ${t(lang, 'campaign.startSortie')}</button>`
            : `<div class="sheet-locked-msg">${icon('lock')} ${t(lang, 'story.lockedHint')}</div>`}
        </div>
      </div>
    `;
    sheetSlot.querySelector('#close-story-sheet')?.addEventListener('click', () => {
      sheetSlot.innerHTML = '';
    });
    sheetSlot.querySelector('#story-sheet-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'story-sheet-backdrop') sheetSlot.innerHTML = '';
    });
    sheetSlot.querySelector('#btn-story-sortie')?.addEventListener('click', () => {
      audio.playSfx('sortie');
      app.startBattle({ mapId: ch.mapId, mode: 'story', chapterId: ch.id, difficulty: 'normal' });
    });
  };

  const renderVol = () => {
    sheetSlot.innerHTML = '';
    container.querySelectorAll('[data-vol]').forEach(b => {
      const bv = b.dataset.vol === 'all' ? 'all' : parseInt(b.dataset.vol, 10);
      b.classList.toggle('active', bv === activeVol);
    });

    const mapKey = activeVol === 'all' ? `${storyLine}_all` : `${storyLine}_v${activeVol}`;
    const mapMeta = GEO_MAPS[mapKey];
    imgEl.src = mapMeta.img;

    const frameW = Math.max(320, frameEl.clientWidth || 351);
    const frameH = Math.round(frameW * (mapMeta.height / mapMeta.width));

    if (activeVol === 'all') {
      // Overview: ONLY 4 volume region plaques
      captionEl.textContent = storyLine === 'shu'
        ? (lang === 'ja' ? '蜀漢全図 · 四巻' : '蜀汉全图 · 点击分卷')
        : (lang === 'ja' ? '織田全図 · 四巻' : '织田全图 · 点击分卷');
      prevBtn.style.display = 'none';
      nextBtn.style.display = '';

      const volPts = vols.map(v => {
        const chs = lineChapters.filter(c => c.volume === v.volume);
        const avgLat = chs.reduce((s, c) => s + c.lat, 0) / chs.length;
        const avgLng = chs.reduce((s, c) => s + c.lng, 0) / chs.length;
        const pt = projectLatLngPct(avgLat, avgLng, mapMeta);
        return { v, chs, px: pt.x, py: pt.y };
      });

      const layout = resolveNodeLayout(volPts, frameW, frameH, 134, 62);
      let svgHtml = '';
      // Connect volume centroids in order
      for (let i = 0; i < volPts.length - 1; i++) {
        const a = volPts[i];
        const b = volPts[i + 1];
        const unlockedNext = isStoryChapterUnlocked(save, volPts[i + 1].chs[0].id);
        svgHtml += `<path d="M ${a.px.toFixed(2)} ${a.py.toFixed(2)} L ${b.px.toFixed(2)} ${b.py.toFixed(2)}" fill="none" stroke="${unlockedNext ? '#2B2622' : 'rgba(43,38,34,0.4)'}" stroke-width="0.65" ${unlockedNext ? '' : 'stroke-dasharray="1.6,1.2"'} />`;
      }
      for (let i = 0; i < layout.length; i++) {
        const l = layout[i];
        if (l.displaced) {
          svgHtml += `<line x1="${l.px.toFixed(2)}" y1="${l.py.toFixed(2)}" x2="${l.bx.toFixed(2)}" y2="${l.by.toFixed(2)}" stroke="#2B2622" stroke-width="0.45" />`;
        }
        svgHtml += `<circle cx="${l.px.toFixed(2)}" cy="${l.py.toFixed(2)}" r="1.2" fill="#2B2622" stroke="#EFE4CC" stroke-width="0.4" />`;
      }
      svgEl.innerHTML = svgHtml;

      nodesEl.innerHTML = layout.map((l, i) => {
        const { v, chs } = volPts[i];
        const vUnlocked = isStoryChapterUnlocked(save, chs[0].id);
        const vStars = chs.reduce((s, c) => s + (save.storyProgress?.[c.id]?.stars || 0), 0);
        const isCurrentVol = v.volume === currentCh.volume;
        const vTitle = v.title[lang] || v.title.zh;
        return `
          <button class="vol-region-plaque ${flagCls} ${vUnlocked ? 'unlocked' : 'locked'} ${isCurrentVol ? 'is-current' : ''}"
            style="left:${l.bx.toFixed(2)}%; top:${l.by.toFixed(2)}%"
            data-open-vol="${v.volume}">
            <div class="vrp-title">${vUnlocked ? '' : icon('lock')} ${vTitle}</div>
            <div class="vrp-meta">★ ${vStars}/${chs.length * 3}</div>
          </button>
        `;
      }).join('');

      nodesEl.querySelectorAll('[data-open-vol]').forEach(btn => {
        btn.addEventListener('click', () => {
          audio.playSfx('click');
          activeVol = parseInt(btn.dataset.openVol, 10);
          renderVol();
        });
      });
    } else {
      // Volume fixed camera: ONLY this volume's 4 chapters + 3 connecting routes
      const volObj = vols.find(v => v.volume === activeVol);
      captionEl.textContent = volObj ? (volObj.title[lang] || volObj.title.zh) : '';
      prevBtn.style.display = '';
      nextBtn.style.display = activeVol < 4 ? '' : 'none';

      const chs = lineChapters.filter(c => c.volume === activeVol);
      const pts = chs.map(ch => {
        const pt = projectLatLngPct(ch.lat, ch.lng, mapMeta);
        return { ch, px: pt.x, py: pt.y };
      });
      const layout = resolveNodeLayout(pts, frameW, frameH, 98, 86);

      let svgHtml = '';
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const cleared = Boolean(save.storyProgress?.[a.ch.id]?.cleared);
        const mx = (a.px + b.px) / 2;
        const my = (a.py + b.py) / 2 - 4;
        svgHtml += `<path d="M ${a.px.toFixed(2)} ${a.py.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${b.px.toFixed(2)} ${b.py.toFixed(2)}" fill="none" stroke="${cleared ? '#2B2622' : 'rgba(43,38,34,0.48)'}" stroke-width="${cleared ? '0.8' : '0.6'}" ${cleared ? '' : 'stroke-dasharray="1.8,1.4"'} stroke-linecap="round" />`;
      }
      for (let i = 0; i < layout.length; i++) {
        const l = layout[i];
        if (l.displaced) {
          svgHtml += `<line x1="${l.px.toFixed(2)}" y1="${l.py.toFixed(2)}" x2="${l.bx.toFixed(2)}" y2="${l.by.toFixed(2)}" stroke="#2B2622" stroke-width="0.5" />`;
        }
        svgHtml += `<circle cx="${l.px.toFixed(2)}" cy="${l.py.toFixed(2)}" r="1.35" fill="${storyLine === 'shu' ? '#2B6A5A' : '#A8282A'}" stroke="#EFE4CC" stroke-width="0.45" />`;
      }
      svgEl.innerHTML = svgHtml;

      nodesEl.innerHTML = layout.map((l, i) => {
        const ch = pts[i].ch;
        const chNum = lineChapters.findIndex(c => c.id === ch.id) + 1;
        const unlocked = isStoryChapterUnlocked(save, ch.id);
        const prog = save.storyProgress?.[ch.id] || { cleared: false, stars: 0 };
        const isCurrent = ch.id === currentCh.id;
        const nameStr = shortChapterName(ch, lang);
        const starsHtml = prog.cleared
          ? `<div class="geo-node-stars">${[1, 2, 3].map(s => `<span class="${s <= (prog.stars || 0) ? 'star-on' : 'star-off'}">★</span>`).join('')}</div>`
          : '';

        return `
          <button class="geo-node-wrap ${flagCls} ${unlocked ? 'unlocked' : 'locked'} ${prog.cleared ? 'cleared' : ''} ${isCurrent ? 'is-current' : ''}"
            style="left:${l.bx.toFixed(2)}%; top:${l.by.toFixed(2)}%"
            data-ch-id="${ch.id}">
            <span class="geo-node-medallion">
              ${unlocked ? `<span class="geo-node-seq">${chNum}</span>` : icon('lock')}
            </span>
            <span class="geo-node-plaque">
              <span class="geo-node-name">${nameStr}</span>
              ${starsHtml}
            </span>
          </button>
        `;
      }).join('');

      nodesEl.querySelectorAll('[data-ch-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          audio.playSfx('click');
          openDetailSheet(btn.dataset.chId);
        });
      });
    }
  };

  // Line switchers
  container.querySelectorAll('[data-story-line]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.playSfx('click');
      renderStoryMapView(container, app, { storyLine: btn.dataset.storyLine });
    });
  });

  // Volume pill bar
  container.querySelectorAll('[data-vol]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.playSfx('click');
      const v = btn.dataset.vol;
      activeVol = v === 'all' ? 'all' : parseInt(v, 10);
      renderVol();
    });
  });

  const stepVol = (delta) => {
    const order = ['all', 1, 2, 3, 4];
    const idx = order.indexOf(activeVol);
    const nextIdx = Math.max(0, Math.min(order.length - 1, idx + delta));
    if (nextIdx !== idx) {
      audio.playSfx('click');
      activeVol = order[nextIdx];
      renderVol();
    }
  };

  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepVol(-1); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepVol(1); });

  // Horizontal swipe to switch volumes
  let swStartX = 0, swStartY = 0, swTracking = false;
  frameEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    swTracking = true;
    swStartX = e.clientX;
    swStartY = e.clientY;
  });
  frameEl.addEventListener('pointerup', (e) => {
    if (!swTracking) return;
    swTracking = false;
    const dx = e.clientX - swStartX;
    const dy = e.clientY - swStartY;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepVol(dx < 0 ? 1 : -1);
    }
  });
  frameEl.addEventListener('pointercancel', () => { swTracking = false; });

  renderVol();
}


// === src/ui/campaignView.js ===
function renderCampaignView(container, app, params = {}) {
  const save = app.save;
  const lang = save.language;
  const modeTab = params.openMode || 'campaign';
  const storyLine = params.storyLine || 'shu';
  const endlessOpen = isEndlessUnlocked(save);

  let currentMapId = '01_kokin';
  for (const m of MAPS) {
    if (isMapUnlocked(save, m.id) && !save.mapProgress[m.id]?.cleared) {
      currentMapId = m.id;
      break;
    }
  }

  const renderSplitSubmap = (meta, stageList, titleText, badgeCls) => {
    const pts = stageList.map(m => {
      const lat = m.lat != null ? m.lat : 35.01;
      const lng = m.lng != null ? m.lng : 135.75;
      const pt = projectLatLngPct(lat, lng, meta);
      return { m, px: pt.x, py: pt.y };
    });
    const layout = resolveNodeLayout(pts, 350, 242, 96, 82);

    let svgHtml = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const cleared = Boolean(save.mapProgress[a.m.id]?.cleared);
      const mx = (a.px + b.px) / 2;
      const my = (a.py + b.py) / 2 - 4;
      svgHtml += `<path d="M ${a.px.toFixed(2)} ${a.py.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${b.px.toFixed(2)} ${b.py.toFixed(2)}" fill="none" stroke="${cleared ? '#2B2622' : 'rgba(43,38,34,0.45)'}" stroke-width="${cleared ? '0.85' : '0.65'}" ${cleared ? '' : 'stroke-dasharray="1.8,1.3"'} stroke-linecap="round" />`;
    }
    for (let i = 0; i < layout.length; i++) {
      const l = layout[i];
      if (l.displaced) {
        svgHtml += `<line x1="${l.px.toFixed(2)}" y1="${l.py.toFixed(2)}" x2="${l.bx.toFixed(2)}" y2="${l.by.toFixed(2)}" stroke="#2B2622" stroke-width="0.5" />`;
      }
      svgHtml += `<circle cx="${l.px.toFixed(2)}" cy="${l.py.toFixed(2)}" r="1.4" fill="#2B2622" stroke="#EFE4CC" stroke-width="0.45" />`;
    }

    const nodesHtml = layout.map((l, i) => {
      const m = pts[i].m;
      const unlocked = isMapUnlocked(save, m.id);
      const prog = save.mapProgress[m.id] || { cleared: false, bestStars: 0, bestDiff: null };
      const isCurrent = m.id === currentMapId;
      const numKanji = ['壱', '弐', '参', '肆', '伍', '陸', '秘'][m.index] || '戦';
      const factionCls = m.faction === 'sg' ? 'shu' : (m.faction === 'sk' ? 'oda' : 'mix');
      const starsHtml = prog.bestStars > 0
        ? `<div class="geo-node-stars">${[1, 2, 3].map(s => `<span class="${s <= prog.bestStars ? 'star-on' : 'star-off'}">★</span>`).join('')}</div>`
        : '';

      return `
        <button class="geo-node-wrap ${factionCls} ${unlocked ? 'unlocked' : 'locked'} ${prog.cleared ? 'cleared' : ''} ${isCurrent ? 'is-current' : ''}"
          style="left:${l.bx.toFixed(2)}%; top:${l.by.toFixed(2)}%"
          data-map-id="${m.id}">
          <span class="geo-node-medallion">
            ${unlocked ? `<span class="geo-node-seq">${numKanji}</span>` : (m.hidden ? '<span class="geo-node-seq">？</span>' : icon('lock'))}
          </span>
          <span class="geo-node-plaque">
            <span class="geo-node-name">${unlocked ? t(lang, `maps.${m.id}.name`) : (m.hidden ? '???' : t(lang, `maps.${m.id}.name`))}</span>
            ${starsHtml}
          </span>
        </button>
      `;
    }).join('');

    return `
      <div class="campaign-submap scroll-unfold">
        <img class="geo-basemap-img" src="${meta.img}" alt="" draggable="false" />
        <svg class="geo-overlay-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${svgHtml}</svg>
        <div class="geo-nodes-layer">${nodesHtml}</div>
        <div class="submap-cartouche ${badgeCls}">${titleText}</div>
      </div>
    `;
  };

  let bodyHtml = '';
  if (modeTab === 'story') {
    bodyHtml = `<div id="story-map-host" class="story-map-host"></div>`;
  } else if (modeTab === 'campaign') {
    const cnStages = MAPS.slice(0, 3);
    const jpStages = MAPS.slice(3);
    bodyHtml = `
      <div class="campaign-split-wrap">
        ${renderSplitSubmap(GEO_MAPS.campaign_cn, cnStages, t(lang, 'campaign.sgLine'), 'sg')}
        ${renderSplitSubmap(GEO_MAPS.campaign_jp, jpStages, t(lang, 'campaign.skLine'), 'sk')}
      </div>
    `;
  } else if (modeTab === 'endless') {
    const unlockedMaps = MAPS.filter(m => save.mapProgress[m.id]?.cleared);
    bodyHtml = `
      <div class="mode-list-panel">
        <div class="card-ink mode-intro">
          <h3>${icon('taiji')} ${t(lang, 'campaign.endlessTitle')}</h3>
          <p class="muted">${endlessOpen ? t(lang, 'campaign.trainingDesc') : t(lang, 'menu.endlessLocked')}</p>
        </div>
        <div class="stage-card-list">
          ${unlockedMaps.map(m => `
            <div class="stage-banner-card faction-${m.faction}">
              <div class="stage-banner-art" style="background-image:url('${getMapArtUrl(m.id)}')"></div>
              <div class="stage-banner-overlay">
                <div>
                  <div class="stage-row-title">${t(lang, `maps.${m.id}.name`)} · <small>${t(lang, `maps.${m.id}.shape`)}</small></div>
                  <div class="stage-row-sub">${t(lang, 'campaign.endlessBest', { wave: save.endlessBest[m.id] || 0 })}</div>
                </div>
                <button class="btn-primary btn-sm" data-start-endless="${m.id}">${t(lang, 'campaign.startSortie')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    const unlockedMaps = MAPS.filter(m => isMapUnlocked(save, m.id));
    bodyHtml = `
      <div class="mode-list-panel">
        <div class="card-ink mode-intro">
          <h3>${icon('target')} ${t(lang, 'campaign.trainingTitle')}</h3>
          <p class="muted">${t(lang, 'campaign.trainingDesc')}</p>
          <div class="training-wave-row">
            <label>${t(lang, 'battle.trainingWavePick')}:
              <input type="range" id="training-wave-slider" min="1" max="20" value="1">
              <strong id="training-wave-val" class="wave-badge">1</strong>
            </label>
          </div>
        </div>
        <div class="stage-card-list">
          ${unlockedMaps.map(m => `
            <div class="stage-banner-card faction-${m.faction}">
              <div class="stage-banner-art" style="background-image:url('${getMapArtUrl(m.id)}')"></div>
              <div class="stage-banner-overlay">
                <div>
                  <div class="stage-row-title">${t(lang, `maps.${m.id}.name`)}</div>
                  <div class="stage-row-sub">${t(lang, `maps.${m.id}.shape`)}</div>
                </div>
                <button class="btn-primary btn-sm" data-start-training="${m.id}">${t(lang, 'campaign.startSortie')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-wrap campaign-page">
      <div class="page-header">
        <div class="header-title-row">
          <h2>${t(lang, 'campaign.title')}</h2>
          <span class="header-kanji-sub">天下図</span>
        </div>
        <div class="tab-bar">
          <button class="tab-btn ${modeTab === 'story' ? 'active' : ''}" data-mode="story">${t(lang, 'campaign.storyTab')}</button>
          <button class="tab-btn ${modeTab === 'campaign' ? 'active' : ''}" data-mode="campaign">${t(lang, 'mode.campaign')}</button>
          <button class="tab-btn ${modeTab === 'training' ? 'active' : ''}" data-mode="training">${t(lang, 'mode.training')}</button>
          <button class="tab-btn ${modeTab === 'endless' ? 'active' : ''} ${endlessOpen ? '' : 'disabled'}" data-mode="endless">${t(lang, 'mode.endless')}</button>
        </div>
      </div>
      ${bodyHtml}
      <div id="stage-modal-slot"></div>
    </div>
  `;

  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.mode;
      if (m === 'endless' && !endlessOpen) {
        app.toast(t(lang, 'menu.endlessLocked'));
        return;
      }
      audio.playSfx('click');
      renderCampaignView(container, app, { openMode: m, storyLine });
    });
  });

  if (modeTab === 'story') {
    const host = container.querySelector('#story-map-host');
    if (host) renderStoryMapView(host, app, { storyLine });
  } else if (modeTab === 'campaign') {
    container.querySelectorAll('[data-map-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mapId = btn.dataset.mapId;
        if (!isMapUnlocked(save, mapId)) {
          app.toast(t(lang, 'campaign.unlockHint'));
          return;
        }
        audio.playSfx('click');
        _openStageModal(container.querySelector('#stage-modal-slot'), mapId, app);
      });
    });
  } else if (modeTab === 'endless') {
    container.querySelectorAll('[data-start-endless]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.playSfx('sortie');
        app.startBattle({ mapId: btn.dataset.startEndless, mode: 'endless', difficulty: 'normal' });
      });
    });
  } else {
    const slider = container.querySelector('#training-wave-slider');
    const valEl = container.querySelector('#training-wave-val');
    slider?.addEventListener('input', () => { valEl.textContent = slider.value; });
    container.querySelectorAll('[data-start-training]').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = parseInt(slider?.value || '1', 10);
        audio.playSfx('sortie');
        app.startBattle({ mapId: btn.dataset.startTraining, mode: 'training', difficulty: 'normal', trainingWave: w });
      });
    });
  }
}

function _openStageModal(slot, mapId, app) {
  const save = app.save;
  const lang = save.language;
  const map = MAPS.find(m => m.id === mapId);
  const prog = save.mapProgress[mapId];
  let selectedDiff = 'normal';

  const renderModal = () => {
    const famedHtml = (map.famedIds || []).map(fid => {
      const owned = save.ownedFamed.includes(fid);
      return `<span class="famed-chip ${owned ? 'owned' : ''}">${owned ? t(lang, `weapons.${fid}`) : '???'}</span>`;
    }).join('');

    const diffs = ['normal', 'hard', 'shura'];
    const diffBtns = diffs.map(d => {
      const open = isDifficultyUnlocked(save, mapId, d);
      return `<button class="diff-pick-btn ${selectedDiff === d ? 'active' : ''} ${open ? '' : 'locked'}" data-diff="${d}" ${open ? '' : 'disabled'}>
        <span class="diff-seal-mini">${t(lang, `diff.short.${d}`)}</span> ${t(lang, `diff.${d}`)}
      </button>`;
    }).join('');

    slot.innerHTML = `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body stage-modal-body">
            <div class="stage-hero-banner">
              <img class="stage-hero-img" src="${getMapArtUrl(mapId)}" alt="" />
              <button class="modal-close light" id="close-stage-modal">✕</button>
              <div class="stage-hero-scrim">
                <div class="stage-hero-title">${t(lang, `maps.${mapId}.name`)}</div>
                <div class="stage-hero-shape">${t(lang, `maps.${mapId}.shape`)}</div>
              </div>
            </div>
            ${prog ? `<div class="best-rec">★ ${t(lang, 'campaign.bestRecord', { diff: t(lang, `diff.${prog.bestDiff || 'normal'}`), stars: prog.bestStars })}</div>` : ''}
            <div class="stage-section card-inset">
              <strong>${t(lang, 'campaign.mapFeature')}</strong>
              <p>${t(lang, `maps.${mapId}.feature`)}</p>
            </div>
            <div class="stage-section card-inset">
              <strong>${icon('shield')} ${t(lang, 'campaign.mapProtect')}：${t(lang, `maps.${mapId}.protectName`)}</strong>
              <p>${t(lang, `maps.${mapId}.protectDesc`)}</p>
            </div>
            <div class="stage-section card-inset boss-preview-row">
              <div class="boss-medallion">
                <canvas width="64" height="64" data-boss-id="${map.bossId}" data-scale="0.85"></canvas>
              </div>
              <div>
                <strong>${t(lang, 'campaign.mapBoss')}: ${t(lang, `bosses.${map.bossId}.title`)} · ${t(lang, `bosses.${map.bossId}.name`)}</strong>
                <p>${t(lang, `bosses.${map.bossId}.skill`)}</p>
              </div>
            </div>
            ${famedHtml ? `<div class="stage-section"><strong>${t(lang, 'campaign.mapFamed')}</strong><div class="famed-row">${famedHtml}</div></div>` : ''}
            <div class="stage-section">
              <strong>${t(lang, 'campaign.selectDiff')}</strong>
              <div class="diff-row">${diffBtns}</div>
            </div>
            <button class="btn-primary btn-full btn-sortie-go" id="btn-launch-stage">${icon('swords')} ${t(lang, 'campaign.startSortie')}</button>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;

    hydrateCanvasPortraits(slot);
    slot.querySelector('#close-stage-modal').addEventListener('click', () => { slot.innerHTML = ''; });
    slot.querySelector('.modal-backdrop').addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop')) slot.innerHTML = '';
    });
    slot.querySelectorAll('.diff-pick-btn').forEach(b => {
      b.addEventListener('click', () => {
        selectedDiff = b.dataset.diff;
        renderModal();
      });
    });
    slot.querySelector('#btn-launch-stage').addEventListener('click', () => {
      audio.playSfx('sortie');
      slot.innerHTML = '';
      app.startBattle({ mapId, mode: 'campaign', difficulty: selectedDiff });
    });
  };

  renderModal();
}


// === src/data/bonds.js ===
// All 17 Standard Bonds + 4 Cross-Era Bonds (Section 4)const BONDS = [
  {
    id: 'taoyuan',
    crossEra: false,
    type: 'exact',
    members: ['liubei', 'guanyu', 'zhangfei'],
  },
  {
    id: 'five_tigers',
    crossEra: false,
    type: 'subset',
    pool: ['guanyu', 'zhangfei', 'zhaoyun', 'huangzhong', 'machao'],
    count: 3,
  },
  {
    id: 'fish_water',
    crossEra: false,
    type: 'exact',
    members: ['liubei', 'zhugeliang'],
  },
  {
    id: 'changban',
    crossEra: false,
    type: 'exact',
    members: ['zhangfei', 'zhaoyun'],
  },
  {
    id: 'kurouji',
    crossEra: false,
    type: 'exact',
    members: ['zhouyu', 'huanggai'],
  },
  {
    id: 'wolong_zhonghu',
    crossEra: false,
    type: 'exact',
    members: ['zhugeliang', 'simayi'],
  },
  {
    id: 'tiger_sons',
    crossEra: false,
    type: 'exact',
    members: ['guanping', 'zhangbao'],
  },
  {
    id: 'kawanakajima',
    crossEra: false,
    type: 'exact',
    members: ['shingen', 'kenshin'],
  },
  {
    id: 'east_west',
    crossEra: false,
    type: 'exact',
    members: ['yukimura', 'tadakatsu'],
  },
  {
    id: 'entrust',
    crossEra: false,
    type: 'exact',
    members: ['yukimura', 'masamune'],
  },
  {
    id: 'demon_tiger',
    crossEra: false,
    type: 'exact',
    members: ['nobunaga', 'shingen'],
  },
  {
    id: 'three_unifiers',
    crossEra: false,
    type: 'exact',
    members: ['nobunaga', 'hideyoshi', 'ieyasu'],
  },
  {
    id: 'sacrifice_rear',
    crossEra: false,
    type: 'exact',
    members: ['yoshihiro', 'toyohisa'],
  },
  {
    id: 'sanada_brothers',
    crossEra: false,
    type: 'exact',
    members: ['nobuyuki', 'yukimura'],
    oncePerBattleHp: true,
  },
  {
    id: 'young_lords',
    crossEra: false,
    type: 'junior_count',
    count: 3,
  },
  {
    id: 'zhong_banner',
    crossEra: false,
    type: 'char_count',
    char: '忠',
    count: 3,
    oncePerBattleHp: true,
  },
  {
    id: 'xin_banner',
    crossEra: false,
    type: 'char_count',
    char: '信',
    count: 3,
  },

  // Cross-Era Bonds (only active in 07_ranse and Endless mode)
  {
    id: 'wushen',
    crossEra: true,
    type: 'exact',
    members: ['guanyu', 'kenshin'],
  },
  {
    id: 'bingfa',
    crossEra: true,
    type: 'exact',
    members: ['zhugeliang', 'shingen'],
  },
  {
    id: 'danqi',
    crossEra: true,
    type: 'exact',
    members: ['zhaoyun', 'yukimura'],
  },
  {
    id: 'guishen',
    crossEra: true,
    type: 'exact',
    members: ['zhangfei', 'tadakatsu'],
  },
];const BOND_MAP = Object.fromEntries(BONDS.map(b => [b.id, b]));


// === src/ui/formationView.js ===
function renderFormationView(container, app) {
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


// === src/ui/armoryView.js ===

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
}function renderArmoryView(container, app, params = {}) {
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
        <div class="page-header">
          <div class="header-title-row">
            <h2>${t(lang, 'armory.title')}</h2>
            <span class="header-kanji-sub">神兵閣</span>
          </div>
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


// === src/data/storyDialogues.js ===
// Bilingual (zh / ja) dialogues for all 32 Story Mode chapters
// Each line: { speakerId, name: {zh, ja}, side: 'left'|'right'|'center', text: {zh, ja} }

const L = (speakerId, nameZh, nameJa, side, textZh, textJa) => ({
  speakerId,
  name: { zh: nameZh, ja: nameJa },
  side,
  text: { zh: textZh, ja: textJa },
});const STORY_DIALOGUES = {
  shu_01: {
    start: [
      L('zhangfei', '张飞', '張飛', 'left', '黄巾贼杀到家门口了！俺这身力气总得有个去处！', '黄巾賊が家の前まで攻めてきたぞ！この力、使わずにいられるか！'),
      L('guanyu', '关羽', '関羽', 'left', '关某愿同往。', '関某も共に向かおう。'),
      L('liubei', '刘备', '劉備', 'left', '百姓流离，备不能坐视。', '民が苦しむのを、備は見過ごせぬ。'),
    ],
    event_7: [L('liubei', '刘备', '劉備', 'left', '今日结为兄弟，同心协力，救困扶危。', '今日、義兄弟の契りを結び、力を合わせて民を救おう。')],
    midboss: [
      L(null, '程远志', '程遠志', 'right', '三个白身，也敢拦路？', '名もなき浪人どもが、道を塞ぐか？'),
      L('guanyu', '关羽', '関羽', 'left', '拦的就是你。', '貴様を止めるために立っている。'),
    ],
    boss: [
      L(null, '张角', '張角', 'right', '苍天已死，黄天当立！', '蒼天すでに死せり、黄天まさに立つべし！'),
      L('liubei', '刘备', '劉備', 'left', '百姓要的是活路，不是你的黄天。', '民が望むのは生きる道だ、お前の黄天ではない。'),
    ],
    win: [
      L('zhangfei', '张飞', '張飛', 'left', '痛快！', '痛快だ！'),
      L('liubei', '刘备', '劉備', 'left', '贼首虽退，乱世才刚开头。', '賊の頭は退けたが、乱世はまだ始まったばかりだ。'),
    ],
    lose: [L('liubei', '刘备', '劉備', 'left', '乡亲们，是备无能。', '皆の者、備の力不足を許してくれ。')],
  },

  shu_02: {
    start: [
      L(null, '诸侯甲', '諸侯', 'right', '区区县令部下，也敢上帐？', 'たかが県令の配下が、軍議に顔を出しおって。'),
      L('zhangfei', '张飞', '張飛', 'left', '你说谁？', '何だと、もう一遍言ってみろ！'),
      L('liubei', '刘备', '劉備', 'left', '三弟，战场上见分晓。', '三弟よ、戦場で力を見せよう。'),
    ],
    midboss: [L('guanyu', '关羽', '関羽', 'left', '酒且斟下，某去便来。', 'この酒が冷めぬうちに、首を討ち取って参る。')],
    event_14: [L('zhangfei', '张飞', '張飛', 'left', '三姓家奴休走！', '三姓の家奴、逃げるな！')],
    boss: [
      L('lubu', '吕布', '呂布', 'right', '一个一个来太慢，一起上吧。', '一人ずつでは退屈だ。まとめてかかってこい。'),
      L('liubei', '刘备', '劉備', 'left', '如你所愿。', '望むところだ。'),
    ],
    win: [
      L('guanyu', '关羽', '関羽', 'left', '此人之勇，世间少有。', 'あの男の武勇、世に稀なり。'),
      L('zhangfei', '张飞', '張飛', 'left', '下回俺一个人收拾他！', '次は俺一人でぶっ飛ばしてやる！'),
    ],
    lose: [L('guanyu', '关羽', '関羽', 'left', '大哥先走！', '兄者、先にお逃げください！')],
  },

  shu_03: {
    start: [
      L('liubei', '刘备', '劉備', 'left', '曹公二十万大军分路而来。', '曹操の二十万の大軍が二手に分かれて迫っている。'),
      L('zhangfei', '张飞', '張飛', 'left', '趁他远来，今夜劫营！', '長旅で疲れている今夜こそ、夜襲をかけよう！'),
    ],
    event_7: [L('zhangfei', '张飞', '張飛', 'left', '空的？中计了！', '空だと？罠にはまったか！')],
    midboss: [L(null, '于禁', '于禁', 'right', '丞相早料到你们会来。', '丞相は貴様らが来ると見抜いていたのだ。')],
    boss: [
      L('zhangliao', '张辽', '張遼', 'right', '云长何在？辽有话说。', '雲長はどこだ？遼から話がある。'),
      L('guanyu', '关羽', '関羽', 'left', '战场之上，先问过某的刀。', '戦場においては、まず我が青龍刀に問え。'),
    ],
    win: [
      L('liubei', '刘备', '劉備', 'left', '兄弟失散，备只能暂投河北。', '兄弟離れ離れとなってしまった、ひとまず河北に身を寄せよう。'),
      L('guanyu', '关羽', '関羽', 'left', '嫂嫂在此，某不能走。', '義姉上たちがここにおられる、某は動けぬ。'),
    ],
    lose: [L('zhangfei', '张飞', '張飛', 'left', '大哥！二哥！你们在哪！', '兄者！雲長兄！どこにいるんだ！')],
  },

  shu_04: {
    start: [
      L('caocao', '曹操', '曹操', 'left', '颜良勇不可当，云长可有办法？', '顔良の勢いは凄まじい。雲長に策はあるか？'),
      L('guanyu', '关羽', '関羽', 'left', '某看他，如插标卖首。', '某の目には、首を差し出して待つ木偶にしか見えませぬ。'),
    ],
    event_7: [L('zhangliao', '张辽', '張遼', 'left', '辽为公掠阵。', '遼が貴殿の援護をいたそう。')],
    midboss: [L(null, '颜良', '顔良', 'right', '来者通名！', '何者だ、名を名乗れ！')],
    boss: [L(null, '文丑', '文醜', 'right', '还我兄长命来！', '兄者の命、返してもらうぞ！')],
    win: [
      L('guanyu', '关羽', '関羽', 'left', '兄长尚在河北。丞相厚恩已报，某当告辞。', '兄者は河北におられる。丞相のご恩は返した、これにて失礼いたす。'),
      L('caocao', '曹操', '曹操', 'right', '各为其主，由他去吧。', '各々の主のためだ、追うな、行かせてやれ。'),
    ],
    lose: [L('guanyu', '关羽', '関羽', 'left', '恨未能再见兄长。', '兄者に再び会えぬままとは……無念なり。')],
  },

  shu_05: {
    start: [
      L('zhangfei', '张飞', '張飛', 'left', '那村夫年纪轻轻，有什么本事？', 'あの若造の田舎者に、何ができるっていうんだ？'),
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '翼德且看今夜。', '翼徳殿、今宵の戦をご覧あれ。'),
    ],
    event_7: [L('zhaoyun', '赵云', '趙雲', 'left', '云领命，只许败，不许胜。', '承知した。退くのみ、勝ってはならぬな。')],
    midboss: [L(null, '李典', '李典', 'right', '道窄草深，须防火攻。', '道は狭く草が深い、火計に気をつけろ。')],
    boss: [
      L(null, '夏侯惇', '夏侯惇', 'right', '诸葛村夫，不过如此！', '諸葛亮とやらも大したことはないな！'),
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '将军请回头看。', '将軍、どうか後ろをご覧あれ。'),
    ],
    win: [
      L('zhangfei', '张飞', '張飛', 'left', '俺服了，真服了。', '参った、心底感服したぜ。'),
      L('liubei', '刘备', '劉備', 'left', '吾得孔明，如鱼得水。', '孔明を得たことは、まさに魚が水を得たようなものだ。'),
    ],
    lose: [L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '风向不对，且退。', '風向きが悪い、ひとまず退こう。')],
  },

  shu_06: {
    start: [
      L(null, '部下', '部下', 'left', '带着百姓走不快啊！', '民を連れていては足が遅くなります！'),
      L('liubei', '刘备', '劉備', 'left', '举大事者以人为本，弃之何忍。', '大事を成す者は人を本となす。見捨てることなどできぬ。'),
    ],
    event_7: [L('zhaoyun', '赵云', '趙雲', 'left', '主母与公子还在乱军中，云去寻！', '奥方と若君がまだ乱軍の中におられる、雲が探して参る！')],
    midboss: [L(null, '夏侯恩', '夏侯恩', 'right', '丞相赐我宝剑，你拿命来试！', '丞相より賜りし名剣、貴様の首で試してくれる！')],
    event_17: [L('zhangfei', '张飞', '張飛', 'left', '燕人张翼德在此！谁敢决死战！', '燕人・張翼徳ここにあり！死を恐れぬ者はかかってこい！')],
    boss: [
      L(null, '张郃', '張郃', 'right', '常山赵子龙，留下怀中之物。', '常山の趙子龍、懐の赤子を置いていけ。'),
      L('zhaoyun', '赵云', '趙雲', 'left', '除非云死。', 'この雲が死なぬ限り渡さぬ。'),
    ],
    win: [
      L('zhaoyun', '赵云', '趙雲', 'left', '公子无恙。', '若君はご無事でございます。'),
      L('liubei', '刘备', '劉備', 'left', '为这孺子，几损我一员大将。', 'この幼子のために、危うく大将を失うところであった。'),
    ],
    lose: [L('zhaoyun', '赵云', '趙雲', 'left', '云有负主公。', '主君のご期待に背いてしまいました。')],
  },

  shu_07: {
    start: [
      L('zhouyu', '周瑜', '周瑜', 'left', '万事俱备。', '万事整った。'),
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '只欠东风。', 'あとは東南の風を待つのみ。'),
    ],
    event_7: [L('huanggai', '黄盖', '黄蓋', 'left', '这顿打，老夫挨得值。', 'この老骨への杖打ち、受けて甲斐があったわ。')],
    midboss: [L(null, '蔡瑁', '蔡瑁', 'right', '北军不习水战，看我的。', '北軍は水戦に不慣れだ、この私に任せろ。')],
    event_14: [
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '风来了。', '風が来たぞ。'),
      L('zhouyu', '周瑜', '周瑜', 'left', '此人不除，必为后患。', 'この男、生かしておけば後の禍となるな。'),
    ],
    boss: [L('caocao', '曹操', '曹操', 'right', '区区火势，焉能阻我！', 'これしきの火勢で、余を止められるものか！')],
    win: [
      L('caocao', '曹操', '曹操', 'right', '若奉孝在，不使孤至此。', '奉孝が生きておれば、これほどの惨めな目には……。'),
      L('guanyu', '关羽', '関羽', 'left', '某在华容道候他多时。昔日恩义，今日两清。', '華容道にてお待ち申した。かつての恩義、今日をもって返却いたす。'),
    ],
    lose: [L('zhouyu', '周瑜', '周瑜', 'left', '天不与我东南风。', '天は我らに東南の風を与えぬか。')],
  },

  shu_08: {
    start: [L('guanyu', '关羽', '関羽', 'left', '长沙某只需五百校刀手。', '長沙を落とすに、校刀手五百もあれば足りる。')],
    midboss: [L(null, '杨龄', '楊齢', 'right', '休想过我这关！', 'この関門は通さん！')],
    boss: [
      L('huangzhong', '黄忠', '黄忠', 'right', '老将黄汉升在此。', '老将・黄漢升、ここにあり。'),
      L('guanyu', '关羽', '関羽', 'left', '久闻老将军大名。', '老将軍の御名、かねてより承知いたしておる。'),
    ],
    win: [
      L('huangzhong', '黄忠', '黄忠', 'left', '这一箭只射盔缨，算是还你。', 'この矢は兜の緒のみを射た、昨日の借りは返したぞ。'),
      L('liubei', '刘备', '劉備', 'left', '得老将军，长沙有幸。', '老将軍を迎えられ、まことに幸いなり。'),
    ],
    lose: [L('guanyu', '关羽', '関羽', 'left', '老将军好箭法。', '老将軍の見事な弓術よ。')],
  },

  shu_09: {
    start: [
      L('pangtong', '庞统', '龐統', 'left', '小路险，统自走小路，主公走大路。', '間道は険しい。統が間道を行きます、主公は大路をどうぞ。'),
      L('liubei', '刘备', '劉備', 'left', '军师的马驽钝，换我的白马。', '軍師の馬は鈍い、私の白馬と乗り換えよう。'),
    ],
    midboss: [L(null, '吴兰', '呉蘭', 'right', '蜀道岂容外人！', '蜀の道をよそ者に踏ませてたまるか！')],
    event_14: [L('pangtong', '庞统', '龐統', 'left', '此地何名？落凤坡？……吾道号凤雏。', 'ここはどこだ？落鳳坡……？我が号は鳳雛……。')],
    event_17: [L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '亮来迟了。', '亮、遅れを取りました。')],
    boss: [L(null, '张任', '張任', 'right', '忠臣不事二主。', '忠臣は二君に仕えず。')],
    win: [L('liubei', '刘备', '劉備', 'left', '真义士也，厚葬之。', 'まことの義士であった、丁重に葬れ。')],
    lose: [L('liubei', '刘备', '劉備', 'left', '士元，备对不住你。', '士元よ、備はお前に申し訳ないことをした。')],
  },

  shu_10: {
    start: [
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '马超英勇，须云长来敌。', '馬超の武勇には、雲長殿を当てるべきですな。'),
      L('zhangfei', '张飞', '張飛', 'left', '军师小看人！俺去！', '軍師、俺を見くびるな！俺が行く！'),
    ],
    midboss: [L('madai', '马岱', '馬岱', 'right', '先过我这关！', 'まずはこの私を越えてみよ！')],
    event_14: [L('zhangfei', '张飞', '張飛', 'left', '点起火把，今夜不分胜负不回营！', '松明を灯せ！今夜は決着がつくまで陣に戻らんぞ！')],
    boss: [
      L('machao', '马超', '馬超', 'right', '环眼贼，报上名来。', '大目玉の賊め、名を名乗れ。'),
      L('zhangfei', '张飞', '張飛', 'left', '你张爷爷！', 'お前の張おじさまだ！'),
    ],
    win: [
      L('liubei', '刘备', '劉備', 'left', '锦马超名不虚传。备愿以兄弟相待。', '錦馬超の名に違わぬ武勇、ぜひ義兄弟として迎えたい。'),
      L('machao', '马超', '馬超', 'left', '超今日得遇明主。', '超、今日ようやく明君に出会えました。'),
    ],
    lose: [L('zhangfei', '张飞', '張飛', 'left', '再来三百合！', 'もう三百合やり合おうぜ！')],
  },

  shu_11: {
    start: [
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '老将军年高，恐非夏侯渊敌手。', '老将軍は高齢、夏侯淵の相手は荷が重いかと。'),
      L('huangzhong', '黄忠', '黄忠', 'left', '廉颇八十尚能食肉，忠未满七十！', '廉頗は八十でも肉を食らった。この忠はまだ七十にも満たぬ！'),
    ],
    midboss: [L(null, '夏侯尚', '夏侯尚', 'right', '老匹夫还敢上阵？', '老いぼれめ、まだ戦場に立つ気か？')],
    event_14: [L('huangzhong', '黄忠', '黄忠', 'left', '鼓声起，随我下山！', '太鼓が鳴ったぞ、我に続いて山を駆け下りよ！')],
    boss: [L(null, '夏侯渊', '夏侯淵', 'right', '兵贵神速，看你挡不挡得住。', '兵は神速を貴ぶ、防ぎきれるか！')],
    win: [
      L('huangzhong', '黄忠', '黄忠', 'left', '幸不辱命。', '幸いにも命を辱めずに済みました。'),
      L('liubei', '刘备', '劉備', 'left', '汉中可定矣。', 'これで漢中は定まったな。'),
    ],
    lose: [L('huangzhong', '黄忠', '黄忠', 'left', '老了……当真老了么。', '老いたか……やはり老いてしまったのか。')],
  },

  shu_12: {
    start: [L('zhaoyun', '赵云', '趙雲', 'left', '约定午时不回，云便去接应。', '昼までに戻らねば、雲が救援に向かう。')],
    event_7: [L('huangzhong', '黄忠', '黄忠', 'left', '子龙来得正好！', '子龍、いいところに来てくれた！')],
    event_14: [
      L(null, '部将', '部将', 'left', '快关营门！', '急いで門を閉めろ！'),
      L('zhaoyun', '赵云', '趙雲', 'left', '大开营门，偃旗息鼓。', '門を全開にし、旗を伏せ太鼓を止めよ。'),
    ],
    boss: [L(null, '徐晃', '徐晃', 'right', '营中无人？先锋随我进。', '陣に人がおらぬ？先鋒は我に続け。')],
    win: [L('liubei', '刘备', '劉備', 'left', '子龙一身都是胆也。', '子龍は全身これ胆の塊よ。')],
    lose: [L('zhaoyun', '赵云', '趙雲', 'left', '是云算错了。', '雲の読み誤りであったか。')],
  },

  shu_13: {
    start: [
      L('guanping', '关平', '関平', 'left', '父亲，江陵、公安皆失。', '父上、江陵も公安も落ちました。'),
      L('guanyu', '关羽', '関羽', 'left', '廖化，你突围去上庸求救。', '廖化よ、囲みを突破して上庸へ援軍を求めよ。'),
    ],
    event_7: [L(null, '士卒', '兵士', 'left', '将军，弟兄们的家眷都在江陵……', '将軍、兵たちの家族が皆江陵に……。')],
    midboss: [L(null, '潘璋', '潘璋', 'right', '云长，大势已去。', '雲長よ、もはや大勢は決した。')],
    boss: [
      L(null, '吕蒙', '呂蒙', 'right', '君侯别来无恙。', '関羽殿、お変わりないか。'),
      L('guanyu', '关羽', '関羽', 'left', '鼠辈！', '鼠輩めが！'),
    ],
    win: [
      L('guanyu', '关羽', '関羽', 'left', '玉可碎而不可改其白。平儿，走。', '玉は砕くともその白さを変えず。平よ、行くぞ。'),
      L(null, '旁白', 'ナレーション', 'center', '建安二十四年冬，关羽父子遇害。', '建安二十四年冬、関羽父子はここに果てた。'),
    ],
    lose: [L('guanping', '关平', '関平', 'left', '父亲，儿先行一步。', '父上、平は先へ参ります。')],
  },

  shu_14: {
    start: [
      L('zhaoyun', '赵云', '趙雲', 'left', '国贼是曹氏，非孙权也。', '国賊は曹氏であって、孫権ではございませぬ。'),
      L('liubei', '刘备', '劉備', 'left', '不报兄弟之仇，虽有万里江山，何足为贵。', '義兄弟の仇を討たずして、万里の江山に何の価値があろうか。'),
    ],
    event_7: [L('huangzhong', '黄忠', '黄忠', 'left', '臣年七十有余，寿亦足矣。', '臣も七十余年、天寿は全ういたしました。')],
    midboss: [L(null, '朱然', '朱然', 'right', '营栅连七百里，正好放火。', '七百里に連なる陣営、火を放つには絶好だな。')],
    boss: [L(null, '陆逊', '陸遜', 'right', '书生在此，等候陛下多时。', '書生めがここに控え、陛下を長らくお待ち申した。')],
    win: [
      L('liubei', '刘备', '劉備', 'left', '朕不早听丞相之言，故有今败。', '丞相の諫言を早く聞かなかったばかりに、この敗北を招いた。'),
      L(null, '旁白', 'ナレーション', 'center', '章武三年，刘备托孤于白帝城。', '章武三年、劉備は白帝城にて後事を託した。'),
    ],
    lose: [L('liubei', '刘备', '劉備', 'left', '云长，翼德，兄来了。', '雲長、翼徳よ、兄も今行くぞ。')],
  },

  shu_15: {
    start: [
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '街亭虽小，干系甚重，当道下寨。', '街亭は小地なれど極めて重要、街道を塞ぐように布陣せよ。'),
      L('jiangwei', '姜维', '姜維', 'left', '维初降，愿效死力。', '降ったばかりの身ですが、死力を尽くします。'),
    ],
    event_7: [
      L(null, '马谡', '馬謖', 'left', '居高临下，势如破竹。', '高所より見下ろせば、破竹の勢いよ。'),
      L(null, '王平', '王平', 'left', '参军，若断了水道如何是好？', '参軍、もし水の手を断たれたらどうするのですか？'),
    ],
    event_14: [L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '城门大开，焚香操琴。', '城門を開き、香を焚いて琴を弾じよう。')],
    boss: [
      L(null, '张郃', '張郃', 'right', '长坂一别，二十年了。', '長坂以来、二十年ぶりだな。'),
      L('zhaoyun', '赵云', '趙雲', 'left', '今日正好了账。', '今日こそ決着をつけよう。'),
    ],
    win: [L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '马谡……斩。亮自请贬三等。', '馬謖を……斬る。亮も三等降格を願い出る。')],
    lose: [L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '大事去矣，亮之过也。', '大事は去った、すべて亮の過ちである。')],
  },

  shu_16: {
    start: [
      L('jiangwei', '姜维', '姜維', 'left', '丞相，您又一夜未睡。', '丞相、また一睡もされておられぬのですか。'),
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '食少事烦，亮自知之。只是不敢负先帝所托。', '食は細り務めは多い、亮も承知している。ただ先帝のご遺託に背けぬのだ。'),
    ],
    midboss: [L(null, '郭淮', '郭淮', 'right', '蜀军粮尽，不必与战。', '蜀軍は兵糧が尽きかけている、相手にするな。')],
    event_14: [L('simayi', '司马懿', '司馬懿', 'right', '我父子今日皆死于此矣！', '我が父子も今日ここで果てるか！')],
    event_17: [L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '谋事在人，成事在天。', '謀事は人にあり、成事は天にあり。')],
    event_25: [
      L('weiyan', '魏延', '魏延', 'left', '魏兵至矣！', '魏軍が攻めて参りました！'),
      L('jiangwei', '姜维', '姜維', 'left', '当心脚下！', '足元にお気をつけください！'),
    ],
    boss: [L('simayi', '司马懿', '司馬懿', 'right', '孔明，你的灯还亮着么？', '孔明よ、お前の灯はまだ消えずにいるか？')],
    win: [
      L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '再不能临阵讨贼矣。悠悠苍天，曷此其极。', 'もはや陣頭に立ち賊を討つことは叶わぬか。悠々たる蒼天よ……。'),
      L(null, '旁白', 'ナレーション', 'center', '建兴十二年八月，丞相卒于军中。', '建興十二年八月、丞相は陣中に没した。'),
    ],
    win_if: [L('zhugeliang', '诸葛亮', '諸葛亮', 'left', '灯还亮着。伯约，整军，出祁山。', '灯はまだ消えておらぬ。伯約よ、軍を整え、再び祁山へ出陣だ。')],
    lose: [L('jiangwei', '姜维', '姜維', 'left', '丞相！', '丞相っ！')],
  },

  // ==================== ODA DIALOGUES (织1 - 织16) ====================
  oda_01: {
    start: [
      L('toshiie', '利家', '利家', 'left', '主公，风浪太大，船家不肯开船！', '殿、風浪が激しく船頭が船を出そうとしませぬ！'),
      L('nobunaga', '信长', '信長', 'left', '源义经当年也渡过去了。开船。', '源義経も昔は渡ったのだ。船を出せ。'),
    ],
    event_7: [
      L('nagahide', '长秀', '長秀', 'left', '美浓的蝮蛇，竟真肯借兵。', '美濃の蝮め、本当に兵を貸すとは。'),
      L('nobunaga', '信长', '信長', 'left', '岳父想看看我这女婿值几个钱。', '舅殿もこの婿にどれほどの値打ちがあるか見たいのだろう。'),
    ],
    midboss: [L(null, '守将', '守将', 'right', '尾张的大傻瓜来了！', '尾張の大うつけが来たぞ！')],
    boss: [
      L(null, '大将', '大将', 'right', '此砦三面天险，你攻不进来。', 'この砦は三方が天然の要害、攻め落とせるものか。'),
      L('nobunaga', '信长', '信長', 'left', '铁炮，轮番上。', '鉄砲、入れ替わり撃て。'),
    ],
    win: [
      L('nobunaga', '信长', '信長', 'left', '死了这么多人啊。', 'これほど多くの者が死んだか。'),
      L('toshiie', '利家', '利家', 'left', '主公……哭了？', '殿が……泣いておられる？'),
    ],
    lose: [L('nobunaga', '信长', '信長', 'left', '退。记住今天。', '退け。今日のことを忘れるな。')],
  },

  oda_02: {
    start: [
      L('nagahide', '长秀', '長秀', 'left', '对面是勘十郎大人，柴田、林都在他那边。', '向こうは勘十郎様、柴田も林もあちらについております。'),
      L('nobunaga', '信长', '信長', 'left', '兄弟之争，也是战。', '兄弟の争いもまた戦だ。'),
    ],
    midboss: [
      L(null, '林通具', '林通具', 'right', '你不配做织田家督！', '貴様など織田の家督に相応しくない！'),
      L('nobunaga', '信长', '信長', 'left', '那你亲自来取。', 'なら貴様が直接取りに来い。'),
    ],
    event_14: [L('nobunaga', '信长', '信長', 'left', '你们认得我是谁吗！', '貴様ら、我を誰と心得ている！')],
    boss: [L('katsuie', '胜家', '勝家', 'right', '为信胜大人，胜家得罪了。', '信勝様のため、勝家お相手仕る。')],
    win: [
      L('katsuie', '胜家', '勝家', 'left', '……败军之将，任凭处置。', '……敗軍の将、いかようにも処分くだされ。'),
      L('nobunaga', '信长', '信長', 'left', '头发剃了就行。命留着给我用。', '頭を丸めればそれでよい。命は我のために残しておけ。'),
    ],
    lose: [L('toshiie', '利家', '利家', 'left', '主公，先回清洲！', '殿、ひとまず清洲へお引きを！')],
  },

  oda_03: {
    start: [
      L('katsuie', '胜家', '勝家', 'left', '岩仓兵力三千。', '岩倉の兵は三千にございます。'),
      L('nobunaga', '信长', '信長', 'left', '打完这一仗，尾张只有一个织田。', 'この戦が終われば、尾張の織田は一つになる。'),
    ],
    event_7: [L(null, '一巴', '一巴', 'left', '弥七郎，我这可是铁炮，对不住了。', '弥七郎、俺のは鉄砲だ、悪く思うなよ。')],
    midboss: [L(null, '弥七郎', '弥七郎', 'right', '弓也能杀人。', '弓でも人は殺せるのだ。')],
    boss: [
      L(null, '信贤', '信賢', 'right', '同是织田，何苦相逼！', '同じ織田でありながら、なぜここまで追い詰める！'),
      L('nobunaga', '信长', '信長', 'left', '正因同是织田。', '同じ織田だからこそだ。'),
    ],
    win: [
      L('nagahide', '长秀', '長秀', 'left', '岩仓开城了。', '岩倉が開城いたしました。'),
      L('nobunaga', '信长', '信長', 'left', '下一个，在东边。', '次は東だ。'),
    ],
    lose: [L('katsuie', '胜家', '勝家', 'left', '阵脚乱了，收兵！', '陣が乱れた、兵を引くぞ！')],
  },

  oda_04: {
    start: [
      L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '今川大军压境！', '今川の大軍が押し寄せております！'),
      L('nobunaga', '信长', '信長', 'left', '舞毕《敦盛》，出阵。', '「敦盛」を舞い終えた。出陣だ。'),
    ],
    event_7: [
      L('toshiie', '又左', '又左', 'left', '主公，又左偷偷跟来了。', '殿、又左、こっそり付いて参りました。'),
      L('nobunaga', '信长', '信長', 'left', '拿首级回来再说话。', '首を挙げてから物を言え。'),
    ],
    midboss: [L(null, '宗信', '宗信', 'right', '本阵在此，一步不许过！', '本陣はここだ、一歩も通さん！')],
    boss: [
      L('yoshimoto', '义元', '義元', 'right', '尾张的傻瓜，也敢来送死？', '尾張のうつけめ、死にに来たか？'),
      L('nobunaga', '信长', '信長', 'left', '雨下得正好。全军，直取本阵！', 'ちょうどよい雨だ。全軍、本陣を突け！'),
    ],
    win: [
      L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '毛利新助取了义元首级！', '毛利新助殿が義元の首を討ち取りました！'),
      L('nobunaga', '信长', '信長', 'left', '从今天起，天下会记住织田。', '今日より、天下は織田の名を覚えるだろう。'),
      L('nagahide', '长秀', '長秀', 'left', '三河的松平元康，回冈崎去了。', '三河の松平元康は岡崎へ引き返したようです。'),
    ],
    lose: [L('nobunaga', '信长', '信長', 'left', '是梦是幻，且到此吧。', '夢幻のごとくなり、これまでか。')],
  },

  oda_05: {
    start: [
      L('katsuie', '胜家', '勝家', 'left', '斋藤义龙刚死，美浓人心未定。', '斎藤義龍が亡くなったばかり、美濃の民心は揺らいでおります。'),
      L('nobunaga', '信长', '信長', 'left', '所以现在就打。', 'だから今攻めるのだ。'),
    ],
    midboss: [
      L(null, '足立', '足立', 'right', '人称“首取足立”，你的头我要了。', '「首取り足立」の異名、貴様の首を貰い受ける！'),
      L('toshiie', '利家', '利家', 'left', '我等这一天两年了！', 'この日を二年待っていたんだ！'),
    ],
    event_14: [
      L('nobunaga', '信长', '信長', 'left', '又左，回来吧。', '又左、戻ってこい。'),
      L('toshiie', '利家', '利家', 'left', '……是！', '……はっ！'),
    ],
    boss: [L(null, '日比野', '日比野', 'right', '织田小儿趁人之丧！', '織田の小僧、人の喪につけ込みおって！')],
    win: [
      L('nagahide', '长秀', '長秀', 'left', '斩首百七十余。', '討ち取った首百七十余り。'),
      L('nobunaga', '信长', '信長', 'left', '美浓，早晚是我的。', '美濃は遅かれ早かれ我が物だ。'),
    ],
    lose: [L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '水涨了，快撤！', '川が増水してきた、早く退きましょう！')],
  },

  oda_06: {
    start: [L('nobunaga', '信长', '信長', 'left', '拿下此城，我就有资格谈天下。', 'この城を落とせば、天下を語る資格が得られる。')],
    midboss: [L(null, '道利', '道利', 'right', '稻叶山从未被外人攻破。', '稲葉山が外敵に落とされたことなど一度もない。')],
    event_14: [L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '看见瓢箪就往上冲！', '瓢箪が見えたら一気に駆け上がれ！')],
    boss: [L(null, '龙兴', '龍興', 'right', '三人众背我，天也背我么！', '三人衆も天も、我を見放すのか！')],
    win: [L('nobunaga', '信长', '信長', 'left', '此地改名岐阜。印章刻四个字：天下布武。', 'この地を岐阜と改める。印章には四字を刻め――「天下布武」。')],
    lose: [L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '后山那条路，下回我亲自探。', '裏山の道、次は俺が自ら探ってみせます。')],
  },

  oda_07: {
    start: [
      L(null, '义昭', '義昭', 'left', '织田殿，京都可就靠你了。', '織田殿、京のことはそなたに頼むぞ。'),
      L('nobunaga', '信长', '信長', 'left', '公方请稍候。', '公方様、しばしお待ちを。'),
    ],
    midboss: [L(null, '吉田', '吉田', 'right', '箕作坚城，你们爬得上来么？', '箕作の堅城、よじ登れるものか？')],
    event_14: [L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '几百支松明，今夜就拿下箕作。', '数百の松明で、今宵のうちに箕作を落としてみせます。')],
    boss: [L(null, '承祯', '承禎', 'right', '六角守近江百年，轮不到你过路。', '六角は百年近江を守ってきた、通すわけにはいかぬ。')],
    win: [
      L('katsuie', '胜家', '勝家', 'left', '六角弃城跑了。', '六角は城を捨てて逃げました。'),
      L('nobunaga', '信长', '信長', 'left', '上洛。', '上洛だ。'),
    ],
    lose: [L('nagahide', '长秀', '長秀', 'left', '暂回岐阜吧。', 'ひとまず岐阜へ引き返しましょう。')],
  },

  oda_08: {
    start: [L('nobunaga', '信长', '信長', 'left', '朝仓义景不肯上洛，那就去请他。', '朝倉義景が上洛に応じぬなら、こちらから迎えに行こう。')],
    event_7: [
      L(null, '使者', '使者', 'left', '阿市夫人送来一袋小豆，两头扎紧。', 'お市様より、両端を縛った小豆の袋が届いております。'),
      L('nobunaga', '信长', '信長', 'left', '……长政反了。', '……長政が裏切ったか。'),
    ],
    midboss: [L(null, '吉家', '吉家', 'right', '袋中之鼠，还想走？', '袋の鼠め、逃げられると思うな！')],
    event_14: [
      L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '殿军交给我！', '殿は俺にお任せください！'),
      L('ieyasu', '家康', '家康', 'left', '三河兵也留下。', '三河勢もここに残ろう。'),
    ],
    boss: [
      L(null, '景健', '景健', 'right', '信长何在！', '信長はどこだ！'),
      L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '早到京都喝茶了。', 'とっくに京で茶を啜ってるさ。'),
    ],
    win: [
      L('nobunaga', '信长', '信長', 'left', '猴子，你这次记一大功。', '猿よ、今回は大功を挙げたな。'),
      L(null, '光秀', '光秀', 'left', '殿军辛苦了。', '殿のご苦労、お察しいたします。'),
    ],
    lose: [L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '俺这条命，值了。', '俺の命、これで本望だ。')],
  },

  oda_09: {
    start: [
      L('nobunaga', '信长', '信長', 'left', '浅井归我，朝仓归三河殿。', '浅井は我、朝倉は三河殿が引き受けよ。'),
      L('ieyasu', '家康', '家康', 'left', '遵命。', '承知いたしました。'),
    ],
    midboss: [L(null, '员昌', '員昌', 'right', '直取信长首级！', '信長の首を討ち取れ！')],
    event_14: [L('tadakatsu', '忠胜', '忠勝', 'left', '谁敢与本多平八郎一战！', '本多平八郎と渡り合う者はおらぬか！')],
    boss: [
      L(null, '直隆', '直隆', 'right', '越前真柄，太刀五尺三寸！', '越前の真柄、太刀五尺三寸！'),
      L('tadakatsu', '忠胜', '忠勝', 'left', '来得好。', '望むところだ。'),
    ],
    win: [
      L('hideyoshi', '藤吉郎', '藤吉郎', 'left', '河水都红了。', '川の水が真っ赤に染まっております。'),
      L('nobunaga', '信长', '信長', 'left', '长政，下回到你城下见。', '長政よ、次はお前の城下で会おう。'),
    ],
    lose: [L('ieyasu', '家康', '家康', 'left', '撤过河去，重整阵势。', '川を越えて退き、陣を立て直すぞ。')],
  },

  oda_10: {
    start: [
      L('tadakatsu', '忠胜', '忠勝', 'left', '信玄从城下过而不攻。', '信玄め、城下を素通りしおった。'),
      L('ieyasu', '家康', '家康', 'left', '踩着我的门口过去，还缩在城里，算什么武士。', '庭先を踏み荒らされて城に籠もってばかりで、何が武士か。'),
    ],
    midboss: [L(null, '昌景', '昌景', 'right', '三河小子，上钩了。', '三河の小僧、まんまと釣られたな。')],
    event_14: [L(null, '酒井忠次', '酒井忠次', 'left', '城门大开，篝火燃起，我来击鼓。', '城門を開け放ち、篝火を焚け。この忠次が太鼓を打ち鳴らす。')],
    boss: [L('shingen', '信玄', '信玄', 'right', '年轻人，胆子不小。', '若造にしては、なかなかの度胸よ。')],
    win: [L('ieyasu', '家康', '家康', 'left', '把我这副狼狈相画下来。', 'この惨めな姿を絵に描かせて残しておけ。')],
    lose: [L('tadakatsu', '忠胜', '忠勝', 'left', '主公快走，这里有我！', '殿はお逃げを、ここは私が引き受けます！')],
  },

  oda_11: {
    start: [
      L('nobutada', '信忠', '信忠', 'left', '父亲，儿请为先锋。', '父上、先鋒をお任せください。'),
      L('nobunaga', '信长', '信長', 'left', '跟着看。', '後ろについて見ていろ。'),
    ],
    midboss: [L(null, '久政', '久政', 'right', '是老夫害了长政。', 'わしが長政を誤らせてしまった……。')],
    event_14: [L('hideyoshi', '秀吉', '秀吉', 'left', '从中间切断，父子两头不能相顾。', '真ん中から分断すれば、父子互いに助け合えぬはず。')],
    boss: [
      L(null, '长政', '長政', 'right', '义兄，长政只能战到底。', '義兄上、長政は最後まで戦うのみ。'),
      L('nobunaga', '信长', '信長', 'left', '为何不降。', 'なぜ降らぬのだ。'),
    ],
    win: [
      L(null, '阿市', 'お市', 'left', '兄长，这三个孩子是无辜的。', '兄上、この三人の子に罪はございません。'),
      L('nobunaga', '信长', '信長', 'left', '……带走。', '……連れて行け。'),
    ],
    lose: [L('hideyoshi', '秀吉', '秀吉', 'left', '再迟，夫人就出不来了。', 'これ以上遅れれば、お市様が危ない。')],
  },

  oda_12: {
    start: [L('nobunaga', '信长', '信長', 'left', '挖壕，立栅。让他们自己撞上来。', '堀を掘り、柵を立てよ。奴ら自ら突っ込ませてやる。')],
    event_7: [L(null, '强右卫门', '強右衛門', 'left', '援军就要到了！城里的弟兄，撑住！', '援軍が来るぞ！城の皆、持ち堪えろ！')],
    midboss: [L(null, '昌景', '昌景', 'right', '明知是栅，也要冲。', '柵と知っていても突っ込むのみ！')],
    boss: [L('katsuyori', '胜赖', '勝頼', 'right', '父亲未能过去的地方，我来过！', '父上が越えられなかった場所を、俺が越えてみせる！')],
    win: [
      L('ieyasu', '家康', '家康', 'left', '甲州名将，十去其七。', '甲州の名将、十のうち七まで討たれましたな。'),
      L('nobunaga', '信长', '信長', 'left', '时代变了。', '時代が変わったのだ。'),
    ],
    lose: [L('tadakatsu', '忠胜', '忠勝', 'left', '栅破了！', '柵が破られた！')],
  },

  oda_13: {
    start: [
      L('katsuie', '胜家', '勝家', 'left', '救七尾城。', '七尾城を救うぞ。'),
      L('hideyoshi', '秀吉', '秀吉', 'left', '城恐怕已经没了，不宜深入。', '城はすでに落ちているはず、深入りは禁物ですぞ。'),
    ],
    event_7: [
      L('hideyoshi', '秀吉', '秀吉', 'left', '这仗我不打。', 'この戦、俺は降りさせてもらう。'),
      L('katsuie', '胜家', '勝家', 'left', '猴子，你担得起么！', '猿め、その責任を取れるのか！'),
    ],
    midboss: [L(null, '朝信', '朝信', 'right', '渡了河，就别想回去。', '川を渡ったからには、生きて帰さぬ。')],
    boss: [L('kenshin', '谦信', '謙信', 'right', '毘沙门天在上。织田军，不过如此？', '毘沙門天照覧あれ。織田軍、この程度か？')],
    win: [
      L('toshiie', '利家', '利家', 'left', '总算过河了。', 'なんとか川を渡り切りました。'),
      L('katsuie', '胜家', '勝家', 'left', '这笔账，记在我头上。', 'この不覚、すべてわしの責任だ。'),
    ],
    lose: [L('katsuie', '胜家', '勝家', 'left', '是胜家无能。', '勝家の無能ゆえだ。')],
  },

  oda_14: {
    start: [L('nobunaga', '信长', '信長', 'left', '两年前他们烧了我的船。嘉隆，造一条烧不着的。', '二年前、奴らに船を焼かれた。嘉隆よ、燃えぬ船を造れ。')],
    midboss: [L(null, '宗胜', '宗勝', 'right', '海上的事，陆上人懂什么。', '海の上のことは、陸の者には分かるまい。')],
    event_14: [L('yoshitaka', '嘉隆', '嘉隆', 'left', '铁甲大船，请主公过目！', '鉄甲船、御覧に入れましょう！')],
    boss: [L(null, '元吉', '元吉', 'right', '濑户内是村上的海。', '瀬戸内は村上の海だ。')],
    win: [
      L('nagahide', '长秀', '長秀', 'left', '毛利水军退了。', '毛利水軍が退きました。'),
      L('nobunaga', '信长', '信長', 'left', '本愿寺的粮，断了。', 'これで本願寺の兵糧も尽きよう。'),
    ],
    lose: [L('yoshitaka', '嘉隆', '嘉隆', 'left', '船阵散了！', '船団が崩れた！')],
  },

  oda_15: {
    start: [L('nobutada', '信忠', '信忠', 'left', '父亲还在路上。不等了。', '父上はまだ道中か。待たずに行くぞ。')],
    event_7: [L('katsuyori', '胜赖', '勝頼', 'right', '跟我走的，只剩这几十人么。', '最後まで付いてくるのは、これだけか……。')],
    midboss: [L(null, '盛信', '盛信', 'right', '高远只有战死的人，没有投降的人。', '高遠には討ち死にする者はあれど、降る者はなし。')],
    boss: [L(null, '昌恒', '昌恒', 'right', '此路狭窄，一夫当关。', 'この細道、一夫関に当たらば万夫も開くなし。')],
    win: [L('nobunaga', '信长', '信長', 'left', '信忠，天下可以交给你了。', '信忠よ、天下はお前に任せられるな。')],
    lose: [L('nobutada', '信忠', '信忠', 'left', '儿……急躁了。', 'それがし……急ぎ過ぎました。')],
  },

  oda_16: {
    start: [
      L('ranmaru', '兰丸', '蘭丸', 'left', '主公！寺外是桔梗旗！', '殿！寺の外は水色桔梗の旗印です！'),
      L('nobunaga', '信长', '信長', 'left', '是光秀么。……无可奈何。', '光秀か。……是非に及ばず。'),
    ],
    midboss: [L(null, '秀满', '秀満', 'right', '敌在本能寺！', '敵は本能寺にあり！')],
    event_14: [L('nobunaga', '信长', '信長', 'left', '弓弦断了，拿枪来。', '弓の弦が切れた、槍を持て。')],
    event_17: [L('ranmaru', '兰丸', '蘭丸', 'left', '主公请入内，此处有我。', '殿は奥へお入りください、ここは蘭丸が引き受けます。')],
    boss: [
      L(null, '光秀', '光秀', 'right', '殿下，光秀今夜无路可退。', '殿下、今宵の光秀にはもう退く道がございませぬ。'),
      L('nobunaga', '信长', '信長', 'left', '金柑头，你等这天多久了？', '金柑頭め、この日をどれほど待ち望んでいた？'),
    ],
    win: [
      L('nobunaga', '信长', '信長', 'left', '人间五十年，到此够了。', '人間五十年、もはやこれまでか。'),
      L(null, '旁白', 'ナレーション', 'center', '三日后，羽柴秀吉自备中回师。', '三日後、羽柴秀吉が備中より大返しを果たした。'),
    ],
    win_if: [L('nobunaga', '信长', '信長', 'left', '后路通了。兰丸，备马。光秀，岐阜见。', '活路は開けた。蘭丸、馬を引け。光秀よ、岐阜で会おう。')],
    lose: [L('ranmaru', '兰丸', '蘭丸', 'left', '主公！', '殿っ！')],
  },
};


// === src/ui/codexView.js ===
function renderCodexView(container, app) {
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


// === src/ui/achievementsView.js ===
function renderAchievementsView(container, app) {
  const save = app.save;
  const lang = save.language;

  container.innerHTML = `
    <div class="page-wrap">
      <div class="page-header">
        <div class="header-title-row">
          <h2>${t(lang, 'achievements.title')}</h2>
          <span class="header-kanji-sub">功勳錄</span>
        </div>
        <span class="muted">${t(lang, 'achievements.progress', { cur: save.achievements.length, total: ACHIEVEMENTS.length })}</span>
      </div>
      <div class="ach-list">
        ${ACHIEVEMENTS.map(a => {
          const done = save.achievements.includes(a.id);
          return `
            <div class="card-ink ach-row ${done ? 'done' : 'pending'}">
              <div>
                <strong>${t(lang, `achievementsList.${a.id}.name`)}</strong>
                <div class="muted">${t(lang, `achievementsList.${a.id}.desc`)}</div>
              </div>
              <div class="ach-reward">
                <span>${icon('iron')} +${a.iron}</span>
                ${done ? `<span class="claimed-pill">${t(lang, 'achievements.claimed')}</span>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}


// === src/ui/settingsView.js ===
function renderSettingsView(container, app) {
  const save = app.save;
  const lang = save.language;
  const s = save.settings;

  const seg = (key, curVal, options) => `
    <div class="seg-group" data-setting="${key}">
      ${options.map(opt => `
        <button class="seg-btn ${curVal === opt.val ? 'active' : ''}" data-val="${opt.val}">${opt.label}</button>
      `).join('')}
    </div>
  `;

  container.innerHTML = `
    <div class="page-wrap">
      <div class="page-header">
        <div class="header-title-row">
          <h2>${t(lang, 'settings.title')}</h2>
          <span class="header-kanji-sub">軍帳令</span>
        </div>
      </div>
      <div class="card-ink settings-list">
        <div class="setting-row">
          <span>${t(lang, 'settings.language')}</span>
          ${seg('language', lang, [{ val: 'zh', label: '简体中文' }, { val: 'ja', label: '日本語' }])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.vfx')}</span>
          ${seg('vfx', s.vfx, [
            { val: 'low', label: t(lang, 'settings.vfxLow') },
            { val: 'med', label: t(lang, 'settings.vfxMed') },
            { val: 'high', label: t(lang, 'settings.vfxHigh') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.grid')}</span>
          ${seg('grid', s.grid, [
            { val: 'standard', label: t(lang, 'settings.gridStd') },
            { val: 'clear', label: t(lang, 'settings.gridClear') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.ultMode')}</span>
          ${seg('ultMode', s.ultMode, [
            { val: 'auto', label: t(lang, 'settings.ultAuto') },
            { val: 'manual', label: t(lang, 'settings.ultManual') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.bgm')}</span>
          ${seg('bgm', String(s.bgm), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.sfx')}</span>
          ${seg('sfx', String(s.sfx), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'settings.shake')}</span>
          ${seg('shake', String(s.shake), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
        <div class="setting-row">
          <span>${t(lang, 'story.bossIntroToggle')}</span>
          ${seg('bossIntro', String(s.bossIntro !== false), [
            { val: 'true', label: t(lang, 'settings.on') },
            { val: 'false', label: t(lang, 'settings.off') },
          ])}
        </div>
      </div>

      <div class="card-ink settings-save-box">
        <h3>${t(lang, 'settings.saveSection')}</h3>
        <div class="save-btn-row">
          <button class="btn-secondary btn-sm" id="btn-export-save">${t(lang, 'settings.exportSave')}</button>
          <button class="btn-secondary btn-sm" id="btn-import-save">${t(lang, 'settings.importSave')}</button>
          <button class="btn-danger btn-sm" id="btn-clear-save">${t(lang, 'settings.clearSave')}</button>
        </div>
        <textarea id="save-io-box" class="save-textarea" placeholder="JSON..."></textarea>
      </div>
    </div>
  `;

  container.querySelectorAll('.seg-group').forEach(grp => {
    const key = grp.dataset.setting;
    grp.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.val;
        if (key === 'language') {
          save.language = val;
        } else if (key === 'bgm' || key === 'sfx' || key === 'shake' || key === 'bossIntro') {
          save.settings[key] = val === 'true';
        } else {
          save.settings[key] = val;
        }
        writeSave(save);
        audio.applySettings(save.settings);
        audio.playSfx('click');
        app.renderNav();
        renderSettingsView(container, app);
      });
    });
  });

  const ioBox = container.querySelector('#save-io-box');
  container.querySelector('#btn-export-save').addEventListener('click', () => {
    const str = exportFullSave();
    ioBox.value = str;
    navigator.clipboard?.writeText(str).then(() => app.toast(t(lang, 'settings.copied'))).catch(() => {});
  });
  container.querySelector('#btn-import-save').addEventListener('click', () => {
    if (importFullSave(ioBox.value)) {
      app.reloadSave();
      app.toast(t(lang, 'settings.importSuccess'));
      app.renderNav();
      renderSettingsView(container, app);
    } else {
      app.toast(t(lang, 'settings.importFail'));
    }
  });
  container.querySelector('#btn-clear-save').addEventListener('click', () => {
    if (window.confirm(t(lang, 'settings.clearConfirm'))) {
      app.save = clearAllSaves();
      app.renderNav();
      renderSettingsView(container, app);
    }
  });
}


// === src/engine/rng.js ===
// Deterministic seeded PRNG (Mulberry32) with state snapshot supportclass SeededRNG {
  constructor(seed = Date.now()) {
    this.state = (seed >>> 0) || 0x9e3779b9;
  }

  getState() {
    return this.state >>> 0;
  }

  setState(s) {
    this.state = (s >>> 0) || 0x9e3779b9;
  }

  next() {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  range(min, max) {
    return min + this.next() * (max - min);
  }

  int(min, maxInclusive) {
    return Math.floor(this.range(min, maxInclusive + 1));
  }

  pick(arr) {
    if (!arr || arr.length === 0) return null;
    return arr[Math.floor(this.next() * arr.length)];
  }

  weightedPick(items, weightFn) {
    let total = 0;
    const weights = items.map(item => {
      const w = Math.max(0, weightFn(item));
      total += w;
      return w;
    });
    if (total <= 0) return items[0] || null;
    let r = this.next() * total;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }
}


// === src/engine/formation.js ===

/**
 * Tile representation:
 * { id: number, char: string, kind: 'troop'|'name', troopType?: 'blade'|'spear'|'bow'|'cannon', level: number (1..5), hasLevel: boolean }
 */function canPlaceTile(mapGrid, col, row) {
  if (row < 0 || row >= CONSTANTS.BOARD_ROWS || col < 0 || col >= CONSTANTS.BOARD_COLS) return false;
  return mapGrid[row][col] === '.';
}function canMergeTiles(a, b) {
  if (!a || !b) return false;
  if (a.char !== b.char) return false;
  // Section 2.7: unmerged name tiles internally have level=1 and hasLevel=false; two same-char same-level can merge
  return a.level === b.level && a.level < CONSTANTS.MAX_LEVEL;
}function mergeTiles(a, b, nextId) {
  return {
    id: nextId,
    char: a.char,
    kind: a.kind,
    troopType: a.troopType,
    level: Math.min(CONSTANTS.MAX_LEVEL, a.level + 1),
    hasLevel: true,
  };
}

/**
 * Find all possible matches on the board for generals belonging to the active formation groups.
 * Returns candidate matches:
 * { key, generalId, cells: [[c,r], ...], orientation: 'h'|'v', isMain, length }
 */function findCandidateMatches(board, activeGroupIds) {
  const allowedGenerals = new Set();
  for (const gid of activeGroupIds) {
    const grp = GROUP_MAP[gid];
    if (grp) {
      allowedGenerals.add(grp.mainId);
      allowedGenerals.add(grp.juniorId);
    } else if (GENERAL_MAP[gid]) {
      allowedGenerals.add(gid);
    }
  }

  const candidates = [];
  const checkSeq = (coords, orientation) => {
    const chars = coords.map(([c, r]) => board[r]?.[c]?.char || '');
    if (chars.some(ch => !ch)) return;
    const word = chars.join('');
    for (const gId of allowedGenerals) {
      const gen = GENERAL_MAP[gId];
      if (!gen || gen.glyphs.length !== coords.length) continue;
      if (gen.glyphs.join('') === word) {
        const key = `${gId}@${orientation}@${coords[0][0]},${coords[0][1]}`;
        candidates.push({
          key,
          generalId: gId,
          cells: coords,
          orientation,
          isMain: gen.isMain,
          length: gen.glyphs.length,
          orderPos: coords[0][1] * CONSTANTS.BOARD_COLS + coords[0][0],
        });
      }
    }
  };

  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      // Horizontal lengths 2 & 3
      if (c + 1 < CONSTANTS.BOARD_COLS) checkSeq([[c, r], [c + 1, r]], 'h');
      if (c + 2 < CONSTANTS.BOARD_COLS) checkSeq([[c, r], [c + 1, r], [c + 2, r]], 'h');
      // Vertical lengths 2 & 3
      if (r + 1 < CONSTANTS.BOARD_ROWS) checkSeq([[c, r], [c, r + 1]], 'v');
      if (r + 2 < CONSTANTS.BOARD_ROWS) checkSeq([[c, r], [c, r + 1], [c, r + 2]], 'v');
    }
  }
  return candidates;
}

/**
 * Resolve non-overlapping formed generals with Section 2.8 priority:
 * 1. Override selected by user (overlapOverrides)
 * 2. Main > Junior
 * 3. Longer length (3 > 2)
 * 4. Earlier position (top-to-bottom, left-to-right)
 */function resolveFormations(board, activeGroupIds, overlapOverrides = {}) {
  const candidates = findCandidateMatches(board, activeGroupIds);

  // Detect which candidates overlap with at least one other candidate
  const overlapsMap = new Map(); // cellKey -> candidate[]
  for (const cand of candidates) {
    for (const [c, r] of cand.cells) {
      const ck = `${c},${r}`;
      if (!overlapsMap.has(ck)) overlapsMap.set(ck, []);
      overlapsMap.get(ck).push(cand);
    }
  }

  const switchableCells = new Set();
  for (const [ck, list] of overlapsMap.entries()) {
    if (list.length > 1) switchableCells.add(ck);
  }

  // Sort candidates by priority
  candidates.sort((a, b) => {
    const aOv = overlapOverrides[a.cells.map(p => `${p[0]},${p[1]}`).join('|')] ? 1 : 0;
    const bOv = overlapOverrides[b.cells.map(p => `${p[0]},${p[1]}`).join('|')] ? 1 : 0;
    // Also check per-cell override signature
    const aPreferred = Object.values(overlapOverrides).includes(a.key) ? 1 : 0;
    const bPreferred = Object.values(overlapOverrides).includes(b.key) ? 1 : 0;
    if (aPreferred !== bPreferred) return bPreferred - aPreferred;
    if (aOv !== bOv) return bOv - aOv;
    if (a.isMain !== b.isMain) return a.isMain ? -1 : 1;
    if (a.length !== b.length) return b.length - a.length;
    return a.orderPos - b.orderPos;
  });

  const usedCells = new Set();
  const usedGeneralIds = new Set();
  const formed = [];
  for (const cand of candidates) {
    if (usedGeneralIds.has(cand.generalId)) continue;
    if (cand.cells.some(([c, r]) => usedCells.has(`${c},${r}`))) continue;
    usedGeneralIds.add(cand.generalId);
    for (const [c, r] of cand.cells) usedCells.add(`${c},${r}`);
    // Determine if this formed general participates in an overlap conflict
    const conflictAlternatives = new Set([cand.key]);
    for (const [c, r] of cand.cells) {
      const list = overlapsMap.get(`${c},${r}`) || [];
      for (const alt of list) conflictAlternatives.add(alt.key);
    }
    formed.push({
      ...cand,
      hasOverlapChoice: conflictAlternatives.size > 1,
      alternatives: Array.from(conflictAlternatives),
    });
  }

  return { formed, candidates, switchableCells };
}

/**
 * Sync tile levels when a general is formed (Section 2.7.2):
 * Formed general level = max level of its constituent tiles.
 * All constituent tiles sync to that level (if > 1, or keep hasLevel if any had level).
 */function syncFormedTileLevels(board, formedItem) {
  let maxLv = 1;
  let anyHasLevel = false;
  for (const [c, r] of formedItem.cells) {
    const t = board[r][c];
    if (t) {
      if (t.level > maxLv) maxLv = t.level;
      if (t.hasLevel) anyHasLevel = true;
    }
  }
  for (const [c, r] of formedItem.cells) {
    const t = board[r][c];
    if (t) {
      t.level = maxLv;
      if (maxLv > 1 || anyHasLevel) t.hasLevel = true;
    }
  }
  return maxLv;
}

/**
 * Feed a single tile into an existing formed general (Section 2.7.4):
 * - fedTile must be a 'name' tile whose char is in the target general's glyphs.
 * - Target general must be < level 5.
 * - fedTile cannot be one of the target general's own cells.
 * - New level = min(5, max(genLevel + 1, fedTile.level)).
 * - Target EXP is preserved unless it hits level 5 (then EXP resets to 0).
 */function canFeedTileToGeneral(fedTile, targetGeneral, targetCurrentLevel) {
  if (!fedTile || !targetGeneral) return false;
  if (fedTile.kind !== 'name') return false;
  if (targetCurrentLevel >= CONSTANTS.MAX_LEVEL) return false;
  const gen = GENERAL_MAP[targetGeneral.generalId];
  if (!gen) return false;
  return gen.glyphs.includes(fedTile.char);
}function computeFedLevel(currentLevel, fedTileLevel) {
  return Math.min(CONSTANTS.MAX_LEVEL, Math.max(currentLevel + 1, fedTileLevel || 1));
}

/**
 * Evaluate active bonds from formed generals (Section 4):
 * - Up to 3 active bonds at once.
 * - Already active bonds stay active as long as their condition still holds.
 * - Remaining slots filled in BONDS table order.
 */function evaluateBonds(formedGenerals, prevActiveBondIds = [], allowCrossEra = false) {
  const presentIds = formedGenerals.map(f => f.generalId);
  const presentSet = new Set(presentIds);

  const checkBond = (bond) => {
    if (bond.crossEra && !allowCrossEra) return null;
    if (bond.type === 'exact') {
      if (bond.members.every(id => presentSet.has(id))) {
        return bond.members;
      }
      return null;
    }
    if (bond.type === 'subset') {
      const matched = bond.pool.filter(id => presentSet.has(id));
      if (matched.length >= bond.count) return matched.slice(0, bond.count);
      return null;
    }
    if (bond.type === 'junior_count') {
      const juniors = formedGenerals.filter(f => !GENERAL_MAP[f.generalId].isMain).map(f => f.generalId);
      if (juniors.length >= bond.count) return juniors.slice(0, bond.count);
      return null;
    }
    if (bond.type === 'char_count') {
      const matched = formedGenerals
        .filter(f => GENERAL_MAP[f.generalId].glyphs.includes(bond.char))
        .map(f => f.generalId);
      if (matched.length >= bond.count) return matched.slice(0, bond.count);
      return null;
    }
    return null;
  };

  const active = [];
  const activeIds = new Set();

  // Keep already-active bonds first
  for (const prevId of prevActiveBondIds) {
    const bond = BONDS.find(b => b.id === prevId);
    if (!bond) continue;
    const members = checkBond(bond);
    if (members) {
      active.push({ bond, members });
      activeIds.add(bond.id);
    }
    if (active.length >= CONSTANTS.MAX_BONDS) break;
  }

  // Fill remaining slots in table order
  for (const bond of BONDS) {
    if (active.length >= CONSTANTS.MAX_BONDS) break;
    if (activeIds.has(bond.id)) continue;
    const members = checkBond(bond);
    if (members) {
      active.push({ bond, members });
      activeIds.add(bond.id);
    }
  }

  return active;
}

/**
 * Find characters that would complete a bond that is currently missing 1 member (Section 4.2)
 */function findBondHintChars(formedGenerals, allowCrossEra = false) {
  const presentSet = new Set(formedGenerals.map(f => f.generalId));
  const hintChars = new Set();

  for (const bond of BONDS) {
    if (bond.crossEra && !allowCrossEra) continue;
    if (bond.type === 'exact') {
      const missing = bond.members.filter(id => !presentSet.has(id));
      if (missing.length === 1) {
        const gen = GENERAL_MAP[missing[0]];
        if (gen) gen.glyphs.forEach(ch => hintChars.add(ch));
      }
    } else if (bond.type === 'subset') {
      const have = bond.pool.filter(id => presentSet.has(id));
      if (have.length === bond.count - 1) {
        for (const id of bond.pool) {
          if (!presentSet.has(id)) {
            GENERAL_MAP[id]?.glyphs.forEach(ch => hintChars.add(ch));
          }
        }
      }
    }
  }
  return hintChars;
}

/**
 * Heritage (传承) check: returns Map<generalId, boolean> for active heritage pairs
 * Adjacent means any cell of main is orthogonally adjacent (Manhattan dist === 1) to any cell of junior.
 */function evaluateHeritage(formedGenerals) {
  const heritageActive = new Set();
  const byId = new Map();
  for (const f of formedGenerals) {
    if (!byId.has(f.generalId)) byId.set(f.generalId, []);
    byId.get(f.generalId).push(f);
  }

  for (const f of formedGenerals) {
    const gen = GENERAL_MAP[f.generalId];
    if (!gen || !gen.isMain) continue;
    const juniors = byId.get(gen.pairId);
    if (!juniors) continue;
    for (const jf of juniors) {
      let adjacent = false;
      for (const [c1, r1] of f.cells) {
        for (const [c2, r2] of jf.cells) {
          if (Math.abs(c1 - c2) + Math.abs(r1 - r2) === 1) {
            adjacent = true;
            break;
          }
        }
        if (adjacent) break;
      }
      if (adjacent) {
        heritageActive.add(f.key);
        heritageActive.add(jf.key);
      }
    }
  }
  return heritageActive;
}

/**
 * Check if two formed generals are orthogonally adjacent (used for Liu Bei & Kagetsuna passives)
 */function areGeneralsAdjacent(f1, f2) {
  if (!f1 || !f2 || f1.key === f2.key) return false;
  for (const [c1, r1] of f1.cells) {
    for (const [c2, r2] of f2.cells) {
      if (Math.abs(c1 - c2) + Math.abs(r1 - r2) === 1) return true;
    }
  }
  return false;
}


// === src/engine/battle.js ===

const TROOP_KEYS = ['blade', 'spear', 'bow', 'cannon'];

function dist(x1, y1, x2, y2) {
  return Math.hypot(x1 - x2, y1 - y2);
}

// Compute distance from point (px, py) to segment (ax, ay)-(bx, by)
function pointToSegmentDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return dist(px, py, ax, ay);
  let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return dist(px, py, ax + t * dx, ay + t * dy);
}

function buildRouteData(waypoints) {
  const segs = [];
  let totalLen = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const [x1, y1] = waypoints[i];
    const [x2, y2] = waypoints[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    segs.push({ x1: x1 + 0.5, y1: y1 + 0.5, x2: x2 + 0.5, y2: y2 + 0.5, len, startDist: totalLen });
    totalLen += len;
  }
  return { waypoints, segs, totalLen };
}

function sampleRoute(routeData, progressDist) {
  const clamped = Math.max(0, Math.min(routeData.totalLen, progressDist));
  for (let i = 0; i < routeData.segs.length; i++) {
    const s = routeData.segs[i];
    if (clamped <= s.startDist + s.len || i === routeData.segs.length - 1) {
      const local = s.len > 0 ? (clamped - s.startDist) / s.len : 0;
      return {
        x: s.x1 + (s.x2 - s.x1) * local,
        y: s.y1 + (s.y2 - s.y1) * local,
        angle: Math.atan2(s.y2 - s.y1, s.x2 - s.x1),
      };
    }
  }
  const last = routeData.segs[routeData.segs.length - 1];
  return { x: last.x2, y: last.y2, angle: 0 };
}class BattleEngine {
  constructor({ mapId, mode = 'campaign', difficulty = 'normal', trainingWave = 1, chapterId = null, metaSave, seed = Date.now(), onEvent = null }) {
    this.metaSave = metaSave;
    this.chapterId = chapterId;
    this.chapter = (mode === 'story' && chapterId) ? STORY_CHAPTER_MAP[chapterId] : null;
    this.mapId = this.chapter ? this.chapter.mapId : mapId;
    this.map = MAP_DATA[this.mapId];
    this.mode = mode; // 'campaign' | 'endless' | 'training' | 'story'
    this.difficulty = difficulty;
    this.trainingWave = trainingWave;
    this.rng = new SeededRNG(seed);
    this.onEvent = onEvent || (() => {});

    this.routeDatas = this.map.routes.map(buildRouteData);

    this.formationGroups = (this.mode === 'story' && this.chapter)
      ? [...(this.chapter.charPool || []), ...(this.chapter.guests || [])]
      : ((metaSave.formation && metaSave.formation.length)
        ? [...metaSave.formation]
        : ['liubei', 'guanyu', 'zhangfei', 'nobunaga', 'shingen', 'kenshin']);

    this.maxHp = CONSTANTS.BASE_MAX_HP;
    this.hp = CONSTANTS.BASE_MAX_HP;
    this.tookDamage = false;

    if (mode === 'endless') {
      this.food = CONSTANTS.ENDLESS_INITIAL_FOOD;
    } else if (mode === 'training') {
      this.food = 999;
    } else if (mode === 'story' && this.chapter) {
      this.food = CONSTANTS.INITIAL_FOOD_BASE + 18 * (this.chapter.chapterNum - 1);
    } else {
      this.food = CONSTANTS.INITIAL_FOOD_BASE + CONSTANTS.INITIAL_FOOD_PER_MAP * this.map.index;
    }

    this.wave = mode === 'training' ? trainingWave : 1;
    this.maxWaves = mode === 'endless' ? 9999 : (this.chapter ? this.chapter.maxWaves : CONSTANTS.MAX_WAVES);
    this.phase = 'prep'; // 'prep' | 'wave' | 'kit' | 'ended'
    this.prepTimer = mode === 'training' ? 9999 : CONSTANTS.PREP_FIRST_WAVE;
    this.battleTime = 0;
    this.waveTime = 0;

    this.recruitCount = 0;
    this.nextTileUid = 1;
    this.nextEnemyUid = 1;

    // 7x10 board & 7 bench slots
    this.board = Array.from({ length: CONSTANTS.BOARD_ROWS }, () => Array(CONSTANTS.BOARD_COLS).fill(null));
    this.bench = Array(CONSTANTS.BENCH_SIZE).fill(null);

    // Starter tiles: 刀, 槍, 弓
    this.bench[0] = this._makeTile('刀', 'troop', 'blade', 1, true);
    this.bench[1] = this._makeTile('槍', 'troop', 'spear', 1, true);
    this.bench[2] = this._makeTile('弓', 'troop', 'bow', 1, true);

    // Land reclamation: 8 connected road-adjacent cells initially (all unlocked in training)
    this.reclaimedCells = this._initReclaimedCells();
    this.hoes = 0;

    this.overlapOverrides = {};
    this.formedGenerals = []; // [{ key, generalId, cells, orientation, isMain, length, level, ultCd, ultMaxCd, atkTimer, heritage, ... }]
    this.activeBonds = []; // [{ bond, members }]
    this.bondHintChars = new Set();
    this.generalExp = {}; // generalId -> { exp, level }
    this.unitStates = {}; // formedKey -> { ultCd, atkTimer, atkAnimTimer, atkAnimDur, atkAngle, ... }
    this.troopAtkTimers = {}; // `${c},${r}` -> timer
    this.troopAnimStates = {}; // `${c},${r}` -> { timer, dur, angle }

    // Kits & persistent battle buffs
    this.kits = {
      discountStacks: 0,
      drumStacks: 0,
      whetstoneStacks: 0,
      galeStacks: 0,
      seekCharges: 0,
      nextWaveFire: false,
      nextBossAmbush: false,
    };
    this.pendingKitChoices = null; // [kitId, kitId, kitId]
    this.kitRerollsUsed = 0;
    this.pickingCharModal = false;

    // Bonds one-time triggers
    this.bondHpGranted = {}; // bondId -> true
    this.sacrificeUsed = false;
    this.shingenBingfaTimer = 0;

    // Map gimmicks
    this.gimmick = {
      fogTimer: 0,
      fogCells: [], // [{ c, r, remaining }]
      wuchaoHp: this.map.gimmick === 'wuchao' ? this.map.wuchaoHp : 0,
      wuchaoBurnt: false,
      windCycle: 0,
      rainCycle: 0,
      mistTimer: 0,
      fences: [], // [{ c, r, hp, maxHp }]
      fencesRemaining: this.map.gimmick === 'fence' ? this.map.maxFences : 0,
      kobayakawaSpawned: false,
    };

    // Wave spawning & active combat entities
    this.spawnQueue = [];
    this.enemies = [];
    this.projectiles = [];
    this.fireZones = []; // { routeIdx, centerDist, halfLen, remaining, dps }
    this.walls = []; // Hideyoshi walls: { routeIdx, dist, remaining, dps }
    this.pendingActions = []; // Delayed effects (danqi, yoshihiro pull, nobunaga 3-volley, kenshin spin, etc.)
    this.pendingLightning = []; // Boss lightning warnings
    this.pendingCharge = null; // Katsuyori charge
    this.pendingGlobalShield = null; // Mitsunari shield warn

    // Buff timers
    this.liubeiUltTimer = 0;
    this.liubeiUltAtkBonus = 0;
    this.ieyasuShieldCharges = 0;
    this.ieyasuUsedThisWave = false;
    this.shingenMountainUsed = false;

    // Story mode state
    this.storyState = this._initStoryState();
    if (this.chapter?.mechanics?.fences) {
      this.gimmick.fencesRemaining = this.chapter.mechanics.fences;
    }

    // Pre-rolled next recruit char (for Zhuge Liang preview)
    this.nextPreviewChar = null;
    this.nextPreviewChar = this._rollNextChar();

    // Settlement & loot tracking
    this.droppedWeapons = [];
    this.result = null; // 'win' | 'lose' | null
    this.battleAchievements = [];
    this.bossIntroTimer = 0; // pauses logic briefly for UI boss banner if desired
    this.freezeTimer = 0; // Huang Zhong 0.5s freeze
    this.caocaoHuarongUsed = false;

    // Auto-check initial board state
    if (this.chapter?.mechanics?.startGeneral) {
      this._placeStartStoryGeneral(this.chapter.mechanics.startGeneral);
    }
    this.refreshFormations(false);
  }

  _initStoryState() {
    if (this.mode !== 'story' || !this.chapter) return null;
    const ch = this.chapter;
    const endPos = this.routeDatas[0] ? sampleRoute(this.routeDatas[0], this.routeDatas[0].totalLen) : { x: 3, y: 5 };
    const gateMaxHp = ch.mechanics?.siegeGate ? Math.round(1200 * (1 + 0.1 * (ch.chapterNum - 1))) : 0;
    return {
      activePool: [...(ch.charPool || []), ...(ch.guests || [])],
      removedGenerals: [],
      giftedGenerals: [],
      noNameStreak: 0,
      tempTile: null,
      siegeGate: {
        active: !!ch.mechanics?.siegeGate,
        hp: gateMaxHp,
        maxHp: gateMaxHp,
        x: endPos.x,
        y: endPos.y,
        vulnerable: false,
        destroyed: false,
        gourdFlank: false,
      },
      convoy: {
        active: !!ch.mechanics?.escortConvoy,
        routeIdx: 0,
        dist: this.routeDatas[0] ? Math.min(10, this.routeDatas[0].totalLen * 0.35) : 0,
        hp: CONSTANTS.BASE_MAX_HP,
        maxHp: CONSTANTS.BASE_MAX_HP,
        x: this.routeDatas[0] ? sampleRoute(this.routeDatas[0], Math.min(10, this.routeDatas[0].totalLen * 0.35)).x : 0.5,
        y: this.routeDatas[0] ? sampleRoute(this.routeDatas[0], Math.min(10, this.routeDatas[0].totalLen * 0.35)).y : 0.5,
        invulnTimer: 0,
        arrived: false,
      },
      sevenStarLamp: {
        active: !!ch.mechanics?.sevenStarLamp,
        litCount: 0,
        weiyanPrompted: false,
        weiyanBlocked: false,
      },
      escapePath: {
        active: !!ch.mechanics?.honnojiEscape,
        segments: 0,
      },
      specialAction: null,
      nightDarkness: false,
      highlandCells: (ch.mechanics?.highlandCells || []).map(([c, r]) => `${c},${r}`),
      hillCells: [],
      hillWaterCut: false,
      ironcladCells: [],
      lureCharge: 0,
      eastWindActive: false,
      rainExtinguish: false,
      globalAtkMod: 0,
      globalAtkTimer: 0,
      globalAtkSpdMod: 0,
      globalAtkSpdTimer: 0,
      generalAtkBonus: {},
      generalAtkSpdBonus: {},
      generalUltHalf: {},
      foodProdMult: 1,
      enemyHpMult: 1,
      enemySpeedMult: 1,
      enemyCountMult: 1,
      foodHalveWaves: 0,
      doubleTopSpawn: false,
      cannonVolley: !!ch.mechanics?.cannonVolley,
      cannonBowDuel: false,
      narrowPassSpearBonus: 0,
      stopEnemyHeal: false,
      campFireActive: false,
      campFireTimer: 0,
      floodBackActive: false,
      floodBackTimer: 0,
      arrowRainActive: false,
      arrowRainTimer: 0,
      fireArrowActive: !!ch.mechanics?.fireArrowInterval,
      fireArrowTimer: 0,
      templeFireActive: false,
      templeFireTimer: 0,
      toshiieKills: 0,
      toshiiePardoned: !ch.mechanics?.toshiieProbationKills,
      pangtongReboundWave: 0,
      huangzhongExpireWave: 0,
      triggeredDialogues: [],
      telegraphs: [],
      bossPauseTimer: 0,
      storyQuotes: [],
    };
  }

  _placeStartStoryGeneral(spec) {
    const gen = GENERAL_MAP[spec.generalId];
    if (!gen) return;
    const cells = [...this.reclaimedCells].map(k => k.split(',').map(Number));
    for (const [c, r] of cells) {
      const right = `${c + 1},${r}`;
      if (this.reclaimedCells.has(right) && !this.board[r][c] && !this.board[r][c + 1]) {
        this.board[r][c] = this._makeTile(gen.glyphs[0], 'name', null, spec.level || 2, true);
        this.board[r][c + 1] = this._makeTile(gen.glyphs[1], 'name', null, spec.level || 2, true);
        return;
      }
    }
  }

  _initReclaimedCells() {
    const reclaimed = new Set();
    const grid = this.map.grid;
    const isRoad = (c, r) => {
      const ch = grid[r]?.[c];
      return ch === '#' || ch === 'S' || ch === 'Z';
    };
    const allBuild = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (grid[r][c] === '.') {
          if (this.mode === 'training') {
            reclaimed.add(`${c},${r}`);
          } else {
            const adjRoad = isRoad(c - 1, r) || isRoad(c + 1, r) || isRoad(c, r - 1) || isRoad(c, r + 1);
            allBuild.push({ c, r, adjRoad, key: `${c},${r}` });
          }
        }
      }
    }
    if (this.mode === 'training' || allBuild.length === 0) return reclaimed;

    const adjCells = allBuild.filter(p => p.adjRoad);
    const seedPool = adjCells.length > 0 ? adjCells : allBuild;
    const buildSet = new Set(allBuild.map(p => p.key));
    const adjSet = new Set(adjCells.map(p => p.key));
    const cellMap = new Map(allBuild.map(p => [p.key, p]));
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const targetCount = Math.min(CONSTANTS.INITIAL_RECLAIMED_LAND, allBuild.length);

    // Compute connected component size of each buildable cell so we pick a >= 8 island when available
    const compSizeMap = new Map();
    for (const p of allBuild) {
      if (compSizeMap.has(p.key)) continue;
      const comp = [p];
      const seen = new Set([p.key]);
      for (let i = 0; i < comp.length; i++) {
        const cur = comp[i];
        for (const [dc, dr] of dirs) {
          const nk = `${cur.c + dc},${cur.r + dr}`;
          if (buildSet.has(nk) && !seen.has(nk)) {
            seen.add(nk);
            comp.push(cellMap.get(nk));
          }
        }
      }
      for (const m of comp) compSizeMap.set(m.key, comp.length);
    }

    // Prefer seeds in components with size >= targetCount, else largest component, then closest to center
    seedPool.sort((a, b) => {
      const sA = compSizeMap.get(a.key) || 0;
      const sB = compSizeMap.get(b.key) || 0;
      const okA = sA >= targetCount ? 1 : 0;
      const okB = sB >= targetCount ? 1 : 0;
      if (okA !== okB) return okB - okA;
      if (!okA && sA !== sB) return sB - sA;
      const dA = Math.abs(a.c - 3) + Math.abs(a.r - 3.5);
      const dB = Math.abs(b.c - 3) + Math.abs(b.r - 3.5);
      return dA - dB;
    });

    const seed = seedPool[0];
    const queue = [seed];
    reclaimed.add(seed.key);

    while (queue.length > 0 && reclaimed.size < targetCount) {
      const cur = queue.shift();
      // Prefer road-adjacent neighbors first so initial 8 tiles border the enemy path
      const nextRoad = [];
      const nextOther = [];
      for (const [dc, dr] of dirs) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        const nKey = `${nc},${nr}`;
        if (!buildSet.has(nKey) || reclaimed.has(nKey)) continue;
        if (adjSet.has(nKey)) nextRoad.push({ c: nc, r: nr, key: nKey });
        else nextOther.push({ c: nc, r: nr, key: nKey });
      }
      for (const nxt of [...nextRoad, ...nextOther]) {
        if (reclaimed.size >= targetCount) break;
        reclaimed.add(nxt.key);
        queue.push(nxt);
      }
    }

    // Fallback top-up if river/walls split every buildable island under targetCount
    if (reclaimed.size < targetCount) {
      const remaining = [...allBuild]
        .filter(p => !reclaimed.has(p.key))
        .sort((a, b) => {
          if (a.adjRoad !== b.adjRoad) return a.adjRoad ? -1 : 1;
          return (Math.abs(a.c - seed.c) + Math.abs(a.r - seed.r)) - (Math.abs(b.c - seed.c) + Math.abs(b.r - seed.r));
        });
      for (const p of remaining) {
        if (reclaimed.size >= targetCount) break;
        reclaimed.add(p.key);
      }
    }
    return reclaimed;
  }

  isCellReclaimed(col, row) {
    return this.reclaimedCells.has(`${col},${row}`);
  }

  canPlaceAt(col, row) {
    return canPlaceTile(this.map.grid, col, row) && this.isCellReclaimed(col, row);
  }

  hasUntilledLand() {
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (this.map.grid[r][c] === '.' && !this.reclaimedCells.has(`${c},${r}`)) {
          return true;
        }
      }
    }
    return false;
  }

  buyHoe() {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false, reason: 'phase' };
    if (!this.hasUntilledLand()) return { ok: false, reason: 'all_reclaimed' };
    const cost = this.mode === 'training' ? 0 : CONSTANTS.HOE_BUY_COST;
    if (this.food < cost) return { ok: false, reason: 'no_food' };
    this.food -= cost;
    this.hoes += 1;
    this._emit('hoe_gain', { hoes: this.hoes, cost });
    this.saveProgress();
    return { ok: true, hoes: this.hoes };
  }

  tillCell(col, row) {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false, reason: 'phase' };
    if (!canPlaceTile(this.map.grid, col, row)) return { ok: false, reason: 'blocked' };
    if (this.isCellReclaimed(col, row)) return { ok: false, reason: 'already_reclaimed' };
    if (this.hoes <= 0) return { ok: false, reason: 'no_hoes' };
    this.hoes -= 1;
    this.reclaimedCells.add(`${col},${row}`);
    this._emit('till_land', { col, row, hoes: this.hoes });
    this.saveProgress();
    return { ok: true, col, row, hoes: this.hoes };
  }

  _makeTile(char, kind, troopType = null, level = 1, hasLevel = false) {
    return {
      id: this.nextTileUid++,
      char,
      kind,
      troopType,
      level,
      hasLevel,
    };
  }

  _emit(type, payload = {}) {
    try {
      this.onEvent(type, payload);
    } catch (_) {}
  }

  // ---------- Save & Resume Serialization ----------

  serialize() {
    return {
      version: 1,
      mapId: this.mapId,
      mode: this.mode,
      chapterId: this.chapterId,
      difficulty: this.difficulty,
      trainingWave: this.trainingWave,
      rngState: this.rng.getState(),
      formationGroups: this.formationGroups,
      maxHp: this.maxHp,
      hp: this.hp,
      tookDamage: this.tookDamage,
      food: this.food,
      wave: this.wave,
      maxWaves: this.maxWaves,
      phase: this.phase,
      prepTimer: this.prepTimer,
      battleTime: this.battleTime,
      waveTime: this.waveTime,
      recruitCount: this.recruitCount,
      nextTileUid: this.nextTileUid,
      nextEnemyUid: this.nextEnemyUid,
      board: this.board,
      bench: this.bench,
      reclaimedCells: [...this.reclaimedCells],
      hoes: this.hoes,
      overlapOverrides: this.overlapOverrides,
      generalExp: this.generalExp,
      unitStates: this.unitStates,
      troopAtkTimers: this.troopAtkTimers,
      activeBondIds: this.activeBonds.map(b => b.bond.id),
      kits: this.kits,
      pendingKitChoices: this.pendingKitChoices,
      kitRerollsUsed: this.kitRerollsUsed,
      pickingCharModal: this.pickingCharModal,
      bondHpGranted: this.bondHpGranted,
      sacrificeUsed: this.sacrificeUsed,
      shingenBingfaTimer: this.shingenBingfaTimer,
      gimmick: this.gimmick,
      spawnQueue: this.spawnQueue,
      enemies: this.enemies,
      projectiles: this.projectiles,
      fireZones: this.fireZones,
      walls: this.walls,
      pendingActions: this.pendingActions,
      pendingLightning: this.pendingLightning,
      pendingCharge: this.pendingCharge,
      pendingGlobalShield: this.pendingGlobalShield,
      liubeiUltTimer: this.liubeiUltTimer,
      liubeiUltAtkBonus: this.liubeiUltAtkBonus,
      ieyasuShieldCharges: this.ieyasuShieldCharges,
      ieyasuUsedThisWave: this.ieyasuUsedThisWave,
      shingenMountainUsed: this.shingenMountainUsed,
      nextPreviewChar: this.nextPreviewChar,
      droppedWeapons: this.droppedWeapons,
      result: this.result,
      caocaoHuarongUsed: this.caocaoHuarongUsed,
      storyState: this.storyState,
    };
  }

  static deserialize(snap, metaSave, onEvent = null) {
    const engine = new BattleEngine({
      mapId: snap.mapId,
      mode: snap.mode || 'campaign',
      chapterId: snap.chapterId || null,
      difficulty: snap.difficulty || 'normal',
      trainingWave: snap.trainingWave || 1,
      metaSave,
      seed: snap.rngState || Date.now(),
      onEvent,
    });
    engine.rng.setState(snap.rngState || 1);
    engine.formationGroups = snap.formationGroups || engine.formationGroups;
    engine.maxHp = snap.maxHp ?? 3;
    engine.hp = snap.hp ?? 3;
    engine.tookDamage = !!snap.tookDamage;
    engine.food = snap.food ?? 50;
    engine.wave = snap.wave ?? 1;
    engine.maxWaves = snap.maxWaves ?? 10;
    engine.phase = snap.phase || 'prep';
    engine.prepTimer = snap.prepTimer ?? 12;
    engine.battleTime = snap.battleTime ?? 0;
    engine.waveTime = snap.waveTime ?? 0;
    engine.recruitCount = snap.recruitCount ?? 0;
    engine.nextTileUid = snap.nextTileUid ?? 10;
    engine.nextEnemyUid = snap.nextEnemyUid ?? 1;
    engine.board = snap.board;
    engine.bench = snap.bench;
    if (Array.isArray(snap.reclaimedCells)) {
      engine.reclaimedCells = new Set(snap.reclaimedCells);
    } else {
      // Legacy save migration: unlock all buildable cells
      engine.reclaimedCells = new Set();
      for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          if (engine.map.grid[r][c] === '.') engine.reclaimedCells.add(`${c},${r}`);
        }
      }
    }
    engine.hoes = snap.hoes ?? 0;
    engine.overlapOverrides = snap.overlapOverrides || {};
    engine.generalExp = snap.generalExp || {};
    engine.unitStates = snap.unitStates || {};
    engine.troopAtkTimers = snap.troopAtkTimers || {};
    engine.kits = { ...engine.kits, ...(snap.kits || {}) };
    engine.pendingKitChoices = snap.pendingKitChoices || null;
    engine.kitRerollsUsed = snap.kitRerollsUsed || 0;
    engine.pickingCharModal = !!snap.pickingCharModal;
    engine.bondHpGranted = snap.bondHpGranted || {};
    engine.sacrificeUsed = !!snap.sacrificeUsed;
    engine.shingenBingfaTimer = snap.shingenBingfaTimer || 0;
    engine.gimmick = { ...engine.gimmick, ...(snap.gimmick || {}) };
    engine.spawnQueue = snap.spawnQueue || [];
    engine.enemies = snap.enemies || [];
    engine.projectiles = snap.projectiles || [];
    engine.fireZones = snap.fireZones || [];
    engine.walls = snap.walls || [];
    engine.pendingActions = snap.pendingActions || [];
    engine.pendingLightning = snap.pendingLightning || [];
    engine.pendingCharge = snap.pendingCharge || null;
    engine.pendingGlobalShield = snap.pendingGlobalShield || null;
    engine.liubeiUltTimer = snap.liubeiUltTimer || 0;
    engine.liubeiUltAtkBonus = snap.liubeiUltAtkBonus || 0;
    engine.ieyasuShieldCharges = snap.ieyasuShieldCharges || 0;
    engine.ieyasuUsedThisWave = !!snap.ieyasuUsedThisWave;
    engine.shingenMountainUsed = !!snap.shingenMountainUsed;
    engine.nextPreviewChar = snap.nextPreviewChar || engine._rollNextChar();
    engine.droppedWeapons = snap.droppedWeapons || [];
    engine.result = snap.result || null;
    engine.caocaoHuarongUsed = !!snap.caocaoHuarongUsed;
    if (snap.storyState) {
      engine.storyState = { ...engine._initStoryState(), ...snap.storyState };
    }

    engine.refreshFormations(false, snap.activeBondIds || []);
    return engine;
  }

  saveProgress() {
    if (this.phase === 'ended') {
      clearBattleSave();
    } else {
      writeBattleSave(this.serialize());
    }
    writeSave(this.metaSave);
  }

  // ---------- Economy & Recruiting ----------

  getRecruitCost() {
    if (this.mode === 'training') return 0;
    let cost = CONSTANTS.RECRUIT_BASE_COST + CONSTANTS.RECRUIT_COST_INC * this.recruitCount;
    cost -= 3 * this.kits.discountStacks;
    if (this.hasBond('fish_water')) cost -= 2;
    return Math.max(CONSTANTS.RECRUIT_MIN_COST, cost);
  }

  isBenchFull() {
    return this.bench.every(slot => slot !== null);
  }

  hasBond(bondId) {
    return this.activeBonds.some(b => b.bond.id === bondId);
  }

  hasGeneralOnBoard(generalId) {
    return this.formedGenerals.some(f => f.generalId === generalId);
  }

  _collectHandChars(excludeFormed = false) {
    const formedSet = new Set();
    if (excludeFormed) {
      for (const f of this.formedGenerals) {
        for (const [c, r] of f.cells) formedSet.add(`${c},${r}`);
      }
    }
    const counts = {};
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (excludeFormed && formedSet.has(`${c},${r}`)) continue;
        const t = this.board[r][c];
        if (t && t.kind === 'name') counts[t.char] = (counts[t.char] || 0) + 1;
      }
    }
    for (const t of this.bench) {
      if (t && t.kind === 'name') counts[t.char] = (counts[t.char] || 0) + 1;
    }
    return counts;
  }

  _getNamePoolAndPity() {
    const allowedGenerals = [];
    if (this.mode === 'story' && this.storyState) {
      const removed = new Set(this.storyState.removedGenerals || []);
      for (const gid of this.storyState.activePool) {
        if (removed.has(gid)) continue;
        if (GENERAL_MAP[gid]) allowedGenerals.push(GENERAL_MAP[gid]);
      }
    } else {
      for (const gid of this.formationGroups) {
        const grp = GROUP_MAP[gid];
        if (grp) {
          allowedGenerals.push(GENERAL_MAP[grp.mainId]);
          allowedGenerals.push(GENERAL_MAP[grp.juniorId]);
        }
      }
    }

    const formedIds = new Set(this.formedGenerals.map(f => f.generalId));
    const handCounts = this._collectHandChars(true);

    const charWeights = {};
    const pityChars = new Set();

    for (const gen of allowedGenerals) {
      if (formedIds.has(gen.id)) continue;

      const baseW = gen.isMain ? CONSTANTS.MAIN_GLYPH_WEIGHT : CONSTANTS.JUNIOR_GLYPH_WEIGHT;
      // Count how many distinct positions of gen.glyphs the player already holds (unformed)
      const tempCounts = { ...handCounts };
      const missing = [];
      let have = 0;
      for (const ch of gen.glyphs) {
        if ((tempCounts[ch] || 0) > 0) {
          tempCounts[ch]--;
          have++;
        } else {
          missing.push(ch);
        }
      }
      if (missing.length === 0) continue;

      for (const mCh of missing) {
        charWeights[mCh] = (charWeights[mCh] || 0) + baseW;
      }

      const halfNeed = Math.ceil(gen.glyphs.length / 2);
      if (have >= halfNeed) {
        const isThreeLast = gen.glyphs.length === 3 && missing.length === 1;
        const mult = this.mode === 'story'
          ? CONSTANTS.STORY_PITY_HALF_MULT
          : (isThreeLast ? CONSTANTS.PITY_THREE_CHAR_LAST_MULT : CONSTANTS.PITY_HALF_MULT);
        for (const mCh of missing) {
          charWeights[mCh] = (charWeights[mCh] || 0) + baseW * (mult - 1);
          pityChars.add(mCh);
        }
      }
    }

    return { charWeights, pityChars };
  }

  _rollNextChar() {
    const { charWeights, pityChars } = this._getNamePoolAndPity();
    const nameChars = Object.keys(charWeights);

    if (this.kits.seekCharges > 0 && pityChars.size > 0) {
      const list = Array.from(pityChars);
      const ch = this.rng.pick(list);
      return { char: ch, kind: 'name' };
    }

    if (this.mode === 'story' && this.storyState) {
      const removed = this.storyState.removedGenerals || [];
      const activeGenCount = this.storyState.activePool.filter(gid => !removed.includes(gid)).length;
      const smallPool = activeGenCount < 6;
      const storyTroopRate = smallPool ? 0.80 : 0.62;
      const pityStreak = smallPool ? 4 : CONSTANTS.STORY_PITY_NO_NAME_STREAK;
      if (nameChars.length > 0 && this.storyState.noNameStreak >= pityStreak) {
        this.storyState.noNameStreak = 0;
        const ch = this.rng.weightedPick(nameChars, c => charWeights[c] || 1);
        return { char: ch, kind: 'name' };
      }
      if (this.rng.next() < storyTroopRate || nameChars.length === 0) {
        const troopType = this.rng.pick(TROOP_KEYS);
        this.storyState.noNameStreak++;
        return { char: CONSTANTS.TROOPS[troopType].glyph, kind: 'troop', troopType };
      }
      this.storyState.noNameStreak = 0;
      const ch = this.rng.weightedPick(nameChars, c => charWeights[c] || 1);
      return { char: ch, kind: 'name' };
    }

    const troopRate = this.recruitCount < CONSTANTS.EARLY_RECRUIT_COUNT
      ? CONSTANTS.EARLY_TROOP_RATE
      : CONSTANTS.LATE_TROOP_RATE;

    if (this.rng.next() < troopRate || nameChars.length === 0) {
      const troopType = this.rng.pick(TROOP_KEYS);
      return { char: CONSTANTS.TROOPS[troopType].glyph, kind: 'troop', troopType };
    }

    const ch = this.rng.weightedPick(nameChars, c => charWeights[c] || 1);
    return { char: ch, kind: 'name' };
  }

  recruit() {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false, reason: 'phase' };
    if (this.isBenchFull()) return { ok: false, reason: 'bench_full' };
    const cost = this.getRecruitCost();
    if (this.food < cost) return { ok: false, reason: 'no_food' };

    this.food -= cost;
    this.recruitCount++;
    if (this.kits.seekCharges > 0) this.kits.seekCharges--;

    const rolled = this.nextPreviewChar || this._rollNextChar();
    const tile = this._makeTile(
      rolled.char,
      rolled.kind,
      rolled.troopType || null,
      1,
      rolled.kind === 'troop'
    );
    const emptyIdx = this.bench.findIndex(s => s === null);
    this.bench[emptyIdx] = tile;

    this.nextPreviewChar = this._rollNextChar();
    this._emit('recruit', { tile, benchIdx: emptyIdx });
    this.saveProgress();
    return { ok: true, tile, benchIdx: emptyIdx };
  }

  giveStoryTile(char, kind = 'name', troopType = null) {
    const tile = this._makeTile(char, kind, troopType, 1, kind === 'troop');
    const emptyIdx = this.bench.findIndex(s => s === null);
    if (emptyIdx >= 0) {
      this.bench[emptyIdx] = tile;
      this._emit('story_gift_tile', { tile, slot: 'bench', index: emptyIdx });
    } else if (this.storyState) {
      this.storyState.tempTile = tile;
      this._emit('story_gift_tile', { tile, slot: 'temp' });
    }
    this.saveProgress();
    return tile;
  }

  sellTile(source) {
    let tile = null;
    if (source.type === 'bench') {
      tile = this.bench[source.index];
      if (!tile) return 0;
      this.bench[source.index] = null;
    } else if (source.type === 'board') {
      tile = this.board[source.row]?.[source.col];
      if (!tile) return 0;
      this.board[source.row][source.col] = null;
    }
    if (!tile) return 0;
    const lv = tile.hasLevel ? tile.level : 1;
    const price = CONSTANTS.SELL_BASE_PRICE * Math.pow(2, lv - 1);
    this.food += price;
    this.refreshFormations(true);
    this._emit('sell', { tile, price });
    this.saveProgress();
    return price;
  }

  // Auto-merge matching troop tiles across the entire field (board + bench, chain merges Lv1->Lv2->Lv3...)
  autoMergeAllTroops() {
    let merged = 0;
    let changed = true;
    while (changed) {
      changed = false;

      // 1. Board + Board
      const boardTroops = [];
      for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          const t = this.board[r]?.[c];
          if (t && t.kind === 'troop' && t.level < CONSTANTS.MAX_LEVEL && !this.getFormedAt(c, r)) {
            boardTroops.push({ c, r, t });
          }
        }
      }
      for (let i = 0; i < boardTroops.length && !changed; i++) {
        for (let j = i + 1; j < boardTroops.length; j++) {
          const a = boardTroops[i];
          const b = boardTroops[j];
          if (a.t.char === b.t.char && a.t.level === b.t.level) {
            const res = this.moveTile({ type: 'board', col: b.c, row: b.r }, { type: 'board', col: a.c, row: a.r });
            if (res.ok) { merged++; changed = true; break; }
          }
        }
      }
      if (changed) continue;

      // 2. Bench -> Board
      for (let bi = 0; bi < this.bench.length && !changed; bi++) {
        const bt = this.bench[bi];
        if (!bt || bt.kind !== 'troop' || bt.level >= CONSTANTS.MAX_LEVEL) continue;
        for (const a of boardTroops) {
          if (a.t.char === bt.char && a.t.level === bt.level) {
            const res = this.moveTile({ type: 'bench', index: bi }, { type: 'board', col: a.c, row: a.r });
            if (res.ok) { merged++; changed = true; break; }
          }
        }
      }
      if (changed) continue;

      // 3. Bench + Bench
      for (let i = 0; i < this.bench.length && !changed; i++) {
        const t1 = this.bench[i];
        if (!t1 || t1.kind !== 'troop' || t1.level >= CONSTANTS.MAX_LEVEL) continue;
        for (let j = i + 1; j < this.bench.length; j++) {
          const t2 = this.bench[j];
          if (t2 && t2.kind === 'troop' && t2.char === t1.char && t2.level === t1.level) {
            const res = this.moveTile({ type: 'bench', index: j }, { type: 'bench', index: i });
            if (res.ok) { merged++; changed = true; break; }
          }
        }
      }
    }
    return { merged };
  }

  autoMergeBenchTroops() {
    return this.autoMergeAllTroops();
  }

  // Wave-end Prep outlet: spend food during prep to reroll a bench tile or swap a troop type
  prepRerollBenchTile(benchIdx) {
    if (this.phase !== 'prep') return { ok: false, reason: 'phase' };
    const tile = this.bench[benchIdx];
    if (!tile) return { ok: false, reason: 'empty' };
    const cost = this.mode === 'training' ? 0 : CONSTANTS.PREP_REROLL_COST;
    if (this.food < cost) return { ok: false, reason: 'no_food' };
    this.food -= cost;
    const rolled = this._rollNextChar();
    this.bench[benchIdx] = this._makeTile(
      rolled.char,
      rolled.kind,
      rolled.troopType || null,
      1,
      rolled.kind === 'troop'
    );
    this._emit('prep_reroll', { benchIdx, cost });
    this.saveProgress();
    return { ok: true, tile: this.bench[benchIdx] };
  }

  prepSwapTroopTile(benchIdx) {
    if (this.phase !== 'prep') return { ok: false, reason: 'phase' };
    const tile = this.bench[benchIdx];
    if (!tile || tile.kind !== 'troop') return { ok: false, reason: 'not_troop' };
    const cost = this.mode === 'training' ? 0 : CONSTANTS.PREP_REROLL_COST;
    if (this.food < cost) return { ok: false, reason: 'no_food' };
    this.food -= cost;
    const others = TROOP_KEYS.filter(k => k !== tile.troopType);
    const nextType = this.rng.pick(others);
    this.bench[benchIdx] = this._makeTile(
      CONSTANTS.TROOPS[nextType].glyph,
      'troop',
      nextType,
      tile.level || 1,
      true
    );
    this._emit('prep_swap', { benchIdx, cost, troopType: nextType });
    this.saveProgress();
    return { ok: true, tile: this.bench[benchIdx] };
  }

  rerollKits() {
    if (this.phase !== 'kit' || !this.pendingKitChoices) return false;
    if (this.kitRerollsUsed >= CONSTANTS.KIT_REROLL_MAX) return false;
    const cost = this.mode === 'training' ? 0 : CONSTANTS.KIT_REROLL_COST;
    if (this.food < cost) return false;
    this.food -= cost;
    this.kitRerollsUsed++;
    const available = KITS.filter(k => !(k.id === 'pick' && this.isBenchFull()) && !(this.mode === 'story' && k.id === 'seek'));
    const pool = [...available];
    const picks = [];
    for (let i = 0; i < 3 && pool.length > 0; i++) {
      const idx = Math.floor(this.rng.next() * pool.length);
      picks.push(pool.splice(idx, 1)[0].id);
    }
    this.pendingKitChoices = picks;
    this._emit('kit_offer', { choices: picks });
    this.saveProgress();
    return true;
  }

  // ---------- Tile Placement, Swapping, Merging, Feeding ----------

  getFormedAt(col, row) {
    return this.formedGenerals.find(f => f.cells.some(([c, r]) => c === col && r === row)) || null;
  }

  /**
   * Move or interact tile from source ({type:'bench', index} or {type:'board', col, row})
   * to target ({type:'bench', index} or {type:'board', col, row}).
   */
  moveTile(source, target) {
    if (this.phase === 'ended' || this.phase === 'kit') return { ok: false };
    if (source.type === target.type) {
      if (source.type === 'bench' && source.index === target.index) return { ok: false };
      if (source.type === 'board' && source.col === target.col && source.row === target.row) return { ok: false };
    }

    const srcTile = source.type === 'temp'
      ? this.storyState?.tempTile
      : (source.type === 'bench' ? this.bench[source.index] : this.board[source.row]?.[source.col]);
    if (!srcTile) return { ok: false };

    if (target.type === 'board' && !this.canPlaceAt(target.col, target.row)) {
      return { ok: false, reason: canPlaceTile(this.map.grid, target.col, target.row) ? 'untilled' : 'blocked' };
    }

    const dstTile = target.type === 'bench' ? this.bench[target.index] : this.board[target.row]?.[target.col];

    // Case 1: Empty target -> move
    if (!dstTile) {
      if (source.type === 'temp') this.storyState.tempTile = null;
      else if (source.type === 'bench') this.bench[source.index] = null;
      else this.board[source.row][source.col] = null;

      if (target.type === 'bench') this.bench[target.index] = srcTile;
      else this.board[target.row][target.col] = srcTile;

      this.refreshFormations(true);
      this._emit('place', { target, tile: srcTile });
      this.saveProgress();
      return { ok: true, action: 'move' };
    }

    // Case 2: Target is on board and part of a formed general -> check feed (Section 2.7.4)
    if (target.type === 'board') {
      const targetGen = this.getFormedAt(target.col, target.row);
      if (targetGen) {
        const isSelfCell = source.type === 'board' && targetGen.cells.some(([c, r]) => c === source.col && r === source.row);
        const curLv = this._getGeneralLevel(targetGen.generalId, targetGen);
        if (!isSelfCell && canFeedTileToGeneral(srcTile, targetGen, curLv)) {
          // Consume srcTile & level up target general!
          if (source.type === 'bench') this.bench[source.index] = null;
          else this.board[source.row][source.col] = null;

          const newLv = computeFedLevel(curLv, srcTile.level);
          this._setGeneralLevel(targetGen.generalId, targetGen, newLv, newLv >= CONSTANTS.MAX_LEVEL);
          if (newLv >= CONSTANTS.MAX_LEVEL) {
            unlockAchievement(this.metaSave, 'max_tile');
          }
          this.refreshFormations(false);
          this._emit('feed', { generalId: targetGen.generalId, cells: targetGen.cells, newLv });
          this.saveProgress();
          return { ok: true, action: 'feed', newLv };
        }
      }
    }

    // Case 3: Merge two identical-char same-level tiles (troop or unformed name tile)
    // Note: if either tile is in a formed general, feeding already took priority if valid; otherwise don't merge away part of formed general unless both are unformed or same char merge
    const srcFormed = source.type === 'board' ? this.getFormedAt(source.col, source.row) : null;
    const dstFormed = target.type === 'board' ? this.getFormedAt(target.col, target.row) : null;

    if (!srcFormed && !dstFormed && canMergeTiles(srcTile, dstTile)) {
      const merged = mergeTiles(srcTile, dstTile, this.nextTileUid++);
      if (source.type === 'bench') this.bench[source.index] = null;
      else this.board[source.row][source.col] = null;

      if (target.type === 'bench') this.bench[target.index] = merged;
      else this.board[target.row][target.col] = merged;

      if (merged.level >= CONSTANTS.MAX_LEVEL) {
        unlockAchievement(this.metaSave, 'max_tile');
      }
      this.refreshFormations(true);
      this._emit('merge', { target, tile: merged });
      this.saveProgress();
      return { ok: true, action: 'merge', tile: merged };
    }

    // Case 4: Swap
    if (source.type === 'bench') this.bench[source.index] = dstTile;
    else this.board[source.row][source.col] = dstTile;

    if (target.type === 'bench') this.bench[target.index] = srcTile;
    else this.board[target.row][target.col] = srcTile;

    this.refreshFormations(true);
    this._emit('swap', { source, target });
    this.saveProgress();
    return { ok: true, action: 'swap' };
  }

  cycleOverlapAt(col, row) {
    const formed = this.getFormedAt(col, row);
    if (!formed || !formed.hasOverlapChoice) return false;
    const alts = formed.alternatives;
    const curIdx = alts.indexOf(formed.key);
    const nextKey = alts[(curIdx + 1) % alts.length];
    const sig = formed.cells.map(p => `${p[0]},${p[1]}`).join('|');
    this.overlapOverrides[sig] = nextKey;
    this.refreshFormations(true);
    this._emit('switch_spell', { col, row });
    this.saveProgress();
    return true;
  }

  _getGeneralLevel(generalId, formedItem = null) {
    if (formedItem) {
      let maxLv = 1;
      for (const [c, r] of formedItem.cells) {
        const t = this.board[r][c];
        if (t && t.level > maxLv) maxLv = t.level;
      }
      return maxLv;
    }
    return this.generalExp[generalId]?.level || 1;
  }

  _setGeneralLevel(generalId, formedItem, newLv, resetExp = false) {
    if (!this.generalExp[generalId]) this.generalExp[generalId] = { exp: 0, level: newLv };
    this.generalExp[generalId].level = newLv;
    if (resetExp || newLv >= CONSTANTS.MAX_LEVEL) {
      this.generalExp[generalId].exp = 0;
    }
    if (formedItem) {
      formedItem.level = newLv;
      for (const [c, r] of formedItem.cells) {
        const t = this.board[r][c];
        if (t) {
          t.level = newLv;
          t.hasLevel = true;
        }
      }
    }
  }

  refreshFormations(triggerEvents = true, forcedPrevBonds = null) {
    const prevMap = new Map(this.formedGenerals.map(f => [f.key, f]));
    const prevBondIds = forcedPrevBonds || this.activeBonds.map(b => b.bond.id);

    const { formed, switchableCells } = resolveFormations(this.board, this.formationGroups, this.overlapOverrides);
    this.switchableCells = switchableCells;

    const heritageKeys = evaluateHeritage(formed);

    for (const f of formed) {
      // Sync tile levels (Section 2.7.2)
      const lv = syncFormedTileLevels(this.board, f);
      f.level = lv;
      if (!this.generalExp[f.generalId]) {
        this.generalExp[f.generalId] = { exp: 0, level: lv };
      } else {
        this.generalExp[f.generalId].level = lv;
      }
      if (lv >= CONSTANTS.MAX_LEVEL) {
        this.generalExp[f.generalId].exp = 0;
      }
      f.heritage = heritageKeys.has(f.key);

      if (!this.unitStates[f.key]) {
        this.unitStates[f.key] = {
          ultCd: CONSTANTS.ULT_INITIAL_CD,
          atkTimer: 0,
          zhangfeiStacks: 0,
          zhangfeiIdle: 0,
          masamuneTarget: null,
          masamuneStacks: 0,
          guanpingHits: 0,
          firstHitEnemies: {},
          wavesSurvived: 0,
        };
      }

      if (triggerEvents && !prevMap.has(f.key)) {
        const gen = GENERAL_MAP[f.generalId];
        recordCodexGeneral(this.metaSave, f.generalId);
        if (unlockAchievement(this.metaSave, 'first_general')) {
          this.battleAchievements.push('first_general');
        }
        if (gen.glyphs.length >= 3 && unlockAchievement(this.metaSave, 'three_char')) {
          this.battleAchievements.push('three_char');
        }
        if (lv >= 5 && unlockAchievement(this.metaSave, 'max_tile')) {
          this.battleAchievements.push('max_tile');
        }
        this._emit('form_general', { formed: f });
      }
    }

    if (triggerEvents) {
      const newKeys = new Set(formed.map(f => f.key));
      for (const oldF of prevMap.values()) {
        if (!newKeys.has(oldF.key)) {
          this._emit('split_general', { formed: oldF });
        }
      }
    }

    this.formedGenerals = formed;

    // Evaluate Bonds
    const allowCrossEra = this.mapId === '07_ranse' || this.mode === 'endless';
    const nextBonds = evaluateBonds(this.formedGenerals, prevBondIds, allowCrossEra);
    const oldBondSet = new Set(prevBondIds);

    for (const b of nextBonds) {
      if (triggerEvents && !oldBondSet.has(b.bond.id)) {
        recordCodexBond(this.metaSave, b.bond.id);
        if (unlockAchievement(this.metaSave, 'first_bond')) {
          this.battleAchievements.push('first_bond');
        }
        if (this.metaSave.codexSeen.bonds.length >= 21 && unlockAchievement(this.metaSave, 'all_bonds')) {
          this.battleAchievements.push('all_bonds');
        }
        this._emit('bond_activate', { bond: b.bond, members: b.members });
      }
      // Once-per-battle HP bonds
      if (b.bond.oncePerBattleHp && !this.bondHpGranted[b.bond.id]) {
        this.bondHpGranted[b.bond.id] = true;
        this.maxHp += 1;
        this.hp += 1;
      }
    }

    this.activeBonds = nextBonds;
    this.bondHintChars = findBondHintChars(this.formedGenerals, allowCrossEra);
  }

  // ---------- Nagashino Fences ----------

  placeFence(col, row) {
    const canFence = this.map.gimmick === 'fence' || !!this.chapter?.mechanics?.fences;
    if (!canFence || this.gimmick.fencesRemaining <= 0) return false;
    const cellChar = this.map.grid[row]?.[col];
    if (cellChar !== '#') return false;
    if (this.gimmick.fences.some(f => f.c === col && f.r === row)) return false;

    let maxHp = 10 + 1.2 * this.wave;
    if (this.hasGeneralOnBoard('nagahide')) maxHp = Math.round(maxHp * 1.5);
    this.gimmick.fences.push({ c: col, r: row, hp: maxHp, maxHp });
    this.gimmick.fencesRemaining--;
    this._emit('place_fence', { col, row });
    this.saveProgress();
    return true;
  }

  // ---------- Wave Control & Spawning ----------

  startWaveEarly() {
    if (this.phase !== 'prep') return false;
    this._beginWave();
    this.saveProgress();
    return true;
  }

  _beginWave() {
    this.phase = 'wave';
    this.waveTime = 0;
    this.ieyasuUsedThisWave = false;
    this.ieyasuShieldCharges = 0;
    this.shingenMountainUsed = false;
    this.gimmick.kobayakawaSpawned = false;

    if (this.map.gimmick === 'mist') {
      this.gimmick.mistTimer = 10;
    }

    // Build spawn queue
    this.spawnQueue = [];
    let count = this.mode === 'endless'
      ? Math.min(CONSTANTS.ENDLESS_COUNT_CAP, Math.round(CONSTANTS.ENDLESS_COUNT_BASE + 1.5 * this.wave))
      : Math.round(CONSTANTS.WAVE_COUNT_BASE + CONSTANTS.WAVE_COUNT_PER_WAVE * this.wave);
    if (this.mode === 'story' && this.storyState) {
      count = Math.max(3, Math.round(count * (this.storyState.enemyCountMult || 1)));
    }

    let t = 0;
    const allowed = (this.mode === 'story' && this.chapter?.allowedEnemies?.length)
      ? this.chapter.allowedEnemies
      : this.map.allowedEnemies;
    const weights = {
      zoku: 6,
      shield: Math.min(3, 0.5 * this.wave),
      cav: Math.min(3, 0.45 * this.wave),
      ninja: Math.min(3, 0.45 * this.wave),
      crossbow: Math.min(3, 0.45 * this.wave),
    };

    for (let i = 0; i < count; i++) {
      let type = 'zoku';
      if (i >= 2) {
        type = this.rng.weightedPick(allowed, k => weights[k] || 1);
      }
      const routeIdx = i % this.routeDatas.length;
      this.spawnQueue.push({ time: t, type, routeIdx, role: 'normal' });
      if (this.mode === 'story' && this.storyState?.doubleTopSpawn && routeIdx === 0) {
        this.spawnQueue.push({ time: t + 0.35, type, routeIdx: 0, role: 'normal' });
      }
      t += CONSTANTS.SPAWN_BASE_INTERVAL * this.rng.range(CONSTANTS.SPAWN_JITTER_MIN, CONSTANTS.SPAWN_JITTER_MAX);
    }

    const totalWaveDuration = Math.max(1, t);

    // Elite on Wave 5 & 15 (or Endless multiples of 5 except 10); Campaign Wave 5 spawns named Wave-5 mini-boss
    const isEliteWave = this.mode === 'endless'
      ? (this.wave % 5 === 0 && this.wave % 10 !== 0)
      : (this.wave === 5 || this.wave === 15);
    if (isEliteWave) {
      if (this.mode === 'campaign' && this.wave === 5 && this.map.wave5BossId) {
        this.spawnQueue.push({
          time: totalWaveDuration * 0.45,
          type: 'midboss',
          bossId: this.map.wave5BossId,
          routeIdx: 0,
          role: 'midboss',
        });
      } else {
        let longestIdx = 0;
        for (let i = 1; i < this.routeDatas.length; i++) {
          if (this.routeDatas[i].totalLen > this.routeDatas[longestIdx].totalLen) longestIdx = i;
        }
        this.spawnQueue.push({ time: totalWaveDuration * 0.5, type: 'elite', routeIdx: longestIdx, role: 'elite' });
      }
    }

    // Sekigahara Wave 6: 6 Kobayakawa troops (campaign/endless only)
    if (this.mode !== 'story' && this.map.gimmick === 'mist' && this.wave === 6) {
      for (let k = 0; k < 6; k++) {
        this.spawnQueue.push({
          time: totalWaveDuration * 0.35 + k * 0.55,
          type: 'zoku',
          routeIdx: k % this.routeDatas.length,
          role: 'kobayakawa',
        });
      }
    }

    // Wave 10 & 20: Campaign / Endless Bosses
    if (this.mode !== 'story') {
      if (this.mode !== 'endless' && this.wave === CONSTANTS.MID_BOSS_WAVE && this.map.midBossId) {
        this.spawnQueue.push({
          time: totalWaveDuration * 0.45,
          type: 'midboss',
          bossId: this.map.midBossId,
          routeIdx: 0,
          role: 'midboss',
        });
      }

      const isBossWave = this.mode === 'endless' ? (this.wave % 10 === 0) : (this.wave === CONSTANTS.GRAND_BOSS_WAVE);
      if (isBossWave) {
        let bossId = this.map.bossId;
        if (this.mode === 'endless') {
          const cycle = Math.floor((this.wave / 10) - 1) % MAPS.length;
          bossId = MAPS[cycle].bossId;
        }
        const bossTime = totalWaveDuration * 0.45;
        this.spawnQueue.push({ time: bossTime, type: 'boss', bossId, routeIdx: 0, role: 'boss' });

        if (bossId === 'yuanshao') {
          this.spawnQueue.push({ time: bossTime + 0.1, type: 'elite', routeIdx: 0, role: 'guard', guardId: 'yanliang' });
          this.spawnQueue.push({ time: bossTime + 0.1, type: 'elite', routeIdx: Math.min(1, this.routeDatas.length - 1), role: 'guard', guardId: 'wenchou' });
        } else if (bossId === 'mitsunari') {
          this.spawnQueue.push({ time: bossTime + 0.1, type: 'elite', routeIdx: Math.min(1, this.routeDatas.length - 1), role: 'guard', guardId: 'sakon' });
        }
        if (this.mode === 'endless') {
          this.spawnQueue.push({ time: bossTime + 0.5, type: 'elite', routeIdx: 0, role: 'elite' });
        }
      }
    } else if (this.storyState && this.chapter) {
      if (this.storyState.siegeGate.active) {
        this.storyState.siegeGate.vulnerable = (this.wave % 5 === 0 || this.wave >= this.maxWaves);
      }
      if (this.storyState.sevenStarLamp.active && this.wave >= 21 && this.wave <= 27) {
        this.storyState.sevenStarLamp.litCount = Math.min(7, this.wave - 20);
      }
      if (this.storyState.escapePath.active && this.wave >= 21 && this.wave <= 28) {
        this.storyState.escapePath.segments = Math.min(8, this.wave - 20);
      }
      this._processStoryWaveEvents(totalWaveDuration);
    }

    this.spawnQueue.sort((a, b) => a.time - b.time);
    this._emit('wave_start', { wave: this.wave });
  }

  _spawnEnemy(entry) {
    const diff = CONSTANTS.DIFFICULTY[this.difficulty] || CONSTANTS.DIFFICULTY.normal;
    const waveScale = this.mode === 'story'
      ? Math.pow(CONSTANTS.STORY_WAVE_HP_GROWTH, this.wave - 1)
      : Math.pow(CONSTANTS.WAVE_HP_GROWTH || 1.14, this.wave - 1);
    const waveSpeedScale = 1 + Math.min(this.mode === 'endless' ? 0.60 : 0.35, (CONSTANTS.WAVE_SPEED_GROWTH || 0.015) * (this.wave - 1));
    const mapScale = (this.mode === 'story' && this.chapter)
      ? (1 + CONSTANTS.STORY_CHAPTER_HP_INC * (this.chapter.chapterNum - 1)) * (this.storyState?.enemyHpMult || 1)
      : 1 + 0.25 * this.map.index;

    let hp = 100;
    let speed = 1.0;
    let block = 0;
    let dodge = 0;
    let leakDmg = 1;
    let immuneKnockback = false;
    let immuneStun = false;
    let immuneRoot = false;
    let food = 2;
    let exp = 1;
    let shield = 0;
    let maxShield = 0;
    let bossForm = 0;
    let dmgRed = 0;
    let isStoryBoss = false;

    if (this.mode === 'story' && (entry.type === 'boss' || entry.type === 'midboss') && STORY_BOSSES[entry.bossId]) {
      const bSpec = STORY_BOSSES[entry.bossId];
      isStoryBoss = true;
      const baseZokuHp = CONSTANTS.ENEMIES.zoku.hp * waveScale * mapScale;
      const mult = entry.type === 'midboss'
        ? CONSTANTS.STORY_MIDBOSS_MULT
        : (bSpec.hpMult >= 60 ? CONSTANTS.STORY_FINAL_BOSS_MULT : CONSTANTS.STORY_BOSS_MULT);
      hp = Math.round(baseZokuHp * mult);
      speed = bSpec.speed * (this.storyState?.enemySpeedMult || 1);
      leakDmg = entry.type === 'boss' ? 3 : 2;
      immuneKnockback = true;
      food = entry.type === 'boss' ? 20 : 12;
      exp = entry.type === 'boss' ? CONSTANTS.KILL_EXP.boss : 12;
      this.bossIntroTimer = entry.type === 'boss' ? 1.5 : 1.1;
      this._emit(entry.type === 'boss' ? 'boss_spawn' : 'midboss_spawn', { bossId: entry.bossId, isStory: true });
    } else if (entry.type === 'boss') {
      const bSpec = BOSSES[entry.bossId];
      const bMap = MAP_DATA[bSpec.mapId];
      let baseHp = bSpec.hp;
      if (this.mode === 'endless') {
        baseHp *= Math.pow(1.25, Math.max(0, this.wave - 10)) * (1 + 0.25 * bMap.index);
      } else {
        // Boss table values are final wave base HPs scaled by difficulty
      }
      hp = Math.round(baseHp * diff.hpMult);
      if (this.kits.nextBossAmbush) {
        hp = Math.round(hp * 0.8);
        this.kits.nextBossAmbush = false;
      }
      speed = bSpec.speed * diff.speedMult;
      leakDmg = 3;
      immuneKnockback = true;
      immuneStun = !!bSpec.immuneStun;
      food = 20;
      exp = CONSTANTS.KILL_EXP.boss;
      if (bSpec.shieldRatio) {
        shield = Math.round(hp * bSpec.shieldRatio);
        maxShield = shield;
      }
      if (entry.bossId === 'lubu') {
        bossForm = 1;
        dmgRed = 0.30;
      }
      this.bossIntroTimer = 1.8;
      this._emit('boss_spawn', { bossId: entry.bossId });
    } else if (entry.type === 'midboss') {
      const mSpec = MID_BOSSES[entry.bossId];
      hp = Math.round(mSpec.hp * diff.hpMult);
      if (this.kits.nextBossAmbush) {
        hp = Math.round(hp * 0.8);
        this.kits.nextBossAmbush = false;
      }
      speed = mSpec.speed * diff.speedMult;
      block = mSpec.initBlock || 0;
      leakDmg = 2;
      immuneKnockback = true;
      immuneStun = !!mSpec.immuneStun;
      food = 12;
      exp = 12;
      if (mSpec.shieldRatio) {
        shield = Math.round(hp * mSpec.shieldRatio);
        maxShield = shield;
      }
      this.bossIntroTimer = 1.3;
      this._emit('midboss_spawn', { bossId: entry.bossId });
    } else if (entry.role === 'guard') {
      const bossHp = Math.round(BOSSES[this.map.bossId].hp * diff.hpMult);
      const ratio = entry.guardId === 'sakon' ? 0.4 : 0.3;
      hp = Math.round(bossHp * ratio);
      speed = CONSTANTS.ENEMIES.elite.speed * diff.speedMult;
      immuneKnockback = true;
      food = 6;
      exp = CONSTANTS.KILL_EXP.guard;
    } else {
      const tpl = CONSTANTS.ENEMIES[entry.type];
      hp = Math.round(tpl.hp * waveScale * mapScale * diff.hpMult);
      if (entry.hpMult) hp = Math.round(hp * entry.hpMult);
      if (entry.type === 'elite' && this.kits.nextBossAmbush) {
        hp = Math.round(hp * 0.8);
        this.kits.nextBossAmbush = false;
      }
      speed = tpl.speed * diff.speedMult * waveSpeedScale;
      block = tpl.block > 0 ? tpl.block + Math.floor((this.wave - 1) / 5) : 0;
      dodge = tpl.dodge;
      leakDmg = tpl.leakDmg;
      immuneKnockback = !!tpl.immuneKnockback;
      food = tpl.food;
      exp = entry.type === 'elite' ? CONSTANTS.KILL_EXP.elite : CONSTANTS.KILL_EXP.normal;
      if (entry.type === 'elite') {
        this._emit('elite_spawn', { mapId: this.mapId });
      }
    }

    const rData = this.routeDatas[entry.routeIdx] || this.routeDatas[0];
    const pos = sampleRoute(rData, 0);

    const enemy = {
      id: this.nextEnemyUid++,
      type: entry.type,
      role: entry.role || 'normal',
      bossId: entry.bossId || null,
      guardId: entry.guardId || null,
      routeIdx: entry.routeIdx,
      dist: entry.startDist || 0,
      x: pos.x,
      y: pos.y,
      hp,
      maxHp: hp,
      shield,
      maxShield,
      baseSpeed: speed,
      block,
      dodge,
      leakDmg,
      immuneKnockback,
      immuneStun,
      immuneRoot,
      food,
      exp,
      bossForm,
      dmgRed,
      isStoryBoss,
      bossPhaseIdx: 0,
      crossbowCd: 0,
      burnTimer: 0,
      burnDps: 0,
      stunTimer: 0,
      slowTimer: 0,
      slowAmount: 0,
      rootTimer: 0,
      vulnTimer: 0,
      vulnPct: 0,
      skillTimer: 0,
      skill2Timer: 0,
      defected: false,
      hitFlash: 0,
      caocaoFleeing: false,
      yoshimotoUnmounted: false,
    };

    if (this.kits.nextWaveFire) {
      enemy.burnTimer = 6;
      enemy.burnDps = enemy.maxHp * 0.04;
    }

    this.enemies.push(enemy);
    if (!this.metaSave.codexSeen.enemies.includes(entry.type) && entry.type !== 'boss') {
      this.metaSave.codexSeen.enemies.push(entry.type);
    }
    if (entry.bossId && !this.metaSave.codexSeen.bosses.includes(entry.bossId)) {
      this.metaSave.codexSeen.bosses.push(entry.bossId);
    }
  }

  // ---------- Fixed-Timestep Simulation ----------

  step(dt) {
    if (this.phase === 'ended' || this.phase === 'kit') return;

    if (this.bossIntroTimer > 0) {
      this.bossIntroTimer = Math.max(0, this.bossIntroTimer - dt);
      return;
    }
    if (this.storyState?.bossPauseTimer > 0) {
      this.storyState.bossPauseTimer = Math.max(0, this.storyState.bossPauseTimer - dt);
      return;
    }
    if (this.freezeTimer > 0) {
      this.freezeTimer = Math.max(0, this.freezeTimer - dt);
      // Only update visual projectiles during Huang Zhong freeze
      this._updateProjectiles(dt);
      return;
    }

    this.battleTime += dt;

    if (this.phase === 'prep') {
      if (this.mode !== 'training') {
        this.prepTimer -= dt;
        if (this.prepTimer <= 0) {
          this._beginWave();
          this.saveProgress();
        }
      }
      return;
    }

    // Wave phase
    this.waveTime += dt;

    // 1. Spawn enemies
    while (this.spawnQueue.length > 0 && this.spawnQueue[0].time <= this.waveTime) {
      const entry = this.spawnQueue.shift();
      this._spawnEnemy(entry);
    }
    if (this.spawnQueue.length === 0) {
      this.kits.nextWaveFire = false;
    }

    // 2. Map gimmicks & Story mode
    this._updateGimmicks(dt);
    if (this.mode === 'story' && this.storyState) {
      this._updateStoryMode(dt);
    }

    // 3. Timers (buffs, delayed skills, fire zones, walls)
    if (this.liubeiUltTimer > 0) {
      this.liubeiUltTimer = Math.max(0, this.liubeiUltTimer - dt);
      if (this.liubeiUltTimer === 0) this.liubeiUltAtkBonus = 0;
    }
    if (this.shingenBingfaTimer > 0) {
      this.shingenBingfaTimer = Math.max(0, this.shingenBingfaTimer - dt);
    }
    this._updateFireZones(dt);
    this._updateWalls(dt);
    this._updatePendingActions(dt);

    // 4. Units (Formed Generals & Troops)
    this._updateUnits(dt);

    // 5. Projectiles
    this._updateProjectiles(dt);

    // 6. Enemies & Bosses
    this._updateEnemies(dt);

    // Check wave clear
    if (this.phase === 'wave' && this.spawnQueue.length === 0 && this.enemies.length === 0 && this.pendingActions.length === 0) {
      this._onWaveClear();
    }
  }

  _processStoryWaveEvents(totalWaveDuration) {
    const ss = this.storyState;
    if (!ss || !this.chapter?.waveEvents) return;
    const events = this.chapter.waveEvents.filter(e => e.wave === this.wave);
    for (const ev of events) {
      if (ev.dialogueKey && !ss.triggeredDialogues.includes(ev.dialogueKey)) {
        ss.triggeredDialogues.push(ev.dialogueKey);
        this._emit('story_dialogue', { chapterId: this.chapterId, key: ev.dialogueKey, midWave: true });
      }
      switch (ev.type) {
        case 'taoyuan_gift': {
          const pool = ['liubei', 'guanyu', 'zhangfei'];
          const formedSet = new Set(this.formedGenerals.map(f => f.generalId));
          const missingGen = pool.find(id => !formedSet.has(id)) || 'liubei';
          for (const ch of GENERAL_MAP[missingGen].glyphs) this.giveStoryTile(ch, 'name');
          break;
        }
        case 'gift_general': {
          const gen = GENERAL_MAP[ev.generalId];
          if (gen && !ss.giftedGenerals.includes(ev.generalId)) {
            ss.giftedGenerals.push(ev.generalId);
            if (!ss.activePool.includes(ev.generalId)) ss.activePool.push(ev.generalId);
            for (const ch of gen.glyphs) this.giveStoryTile(ch, 'name');
          }
          break;
        }
        case 'spawn_midboss':
          this.spawnQueue.push({ time: totalWaveDuration * 0.45, type: 'midboss', bossId: ev.bossId, routeIdx: 0, role: 'midboss' });
          break;
        case 'spawn_boss':
          this.spawnQueue.push({ time: totalWaveDuration * 0.45, type: 'boss', bossId: ev.bossId, routeIdx: 0, role: 'boss' });
          break;
        case 'food_halve':
          ss.foodHalveWaves = ev.waves || 3;
          break;
        case 'food_delta': {
          const amt = ev.amount || 0;
          this.food += amt > 0 ? Math.max(5, Math.round(amt * 0.65)) : amt;
          break;
        }
        case 'food_prod_buff':
          ss.foodProdMult = 1 + (ev.mult || 0.5);
          break;
        case 'stun_all':
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              if (this.board[r][c]) this.gimmick.fogCells.push({ c, r, remaining: ev.duration || 2, isLightning: true });
            }
          }
          break;
        case 'stun_low_troops':
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              const t = this.board[r][c];
              if (t && t.kind === 'troop' && t.level <= 2) {
                this.gimmick.fogCells.push({ c, r, remaining: ev.duration || 3, isLightning: true });
              }
            }
          }
          break;
        case 'stun_enemies':
          for (const e of this.enemies) this._applyStun(e, ev.duration || 3);
          this.pendingActions.push({ timer: 1.5, fn: () => { for (const e of this.enemies) this._applyStun(e, ev.duration || 3); } });
          break;
        case 'double_top_spawn':
          ss.doubleTopSpawn = true;
          break;
        case 'buff_general_ult_half':
          ss.generalUltHalf[ev.generalId] = true;
          break;
        case 'buff_general':
          if (ev.atkBuff) ss.generalAtkBonus[ev.generalId] = (ss.generalAtkBonus[ev.generalId] || 0) + ev.atkBuff;
          if (ev.atkSpeedBuff) ss.generalAtkSpdBonus[ev.generalId] = (ss.generalAtkSpdBonus[ev.generalId] || 0) + ev.atkSpeedBuff;
          break;
        case 'all_atk_buff':
          ss.globalAtkMod += ev.amount || 0.2;
          break;
        case 'all_atkspd_buff':
          ss.globalAtkSpdMod += ev.amount || 0.3;
          ss.globalAtkSpdTimer = ev.duration || 15;
          break;
        case 'unlock_action':
          ss.specialAction = { id: ev.actionId, label: ev.label, cost: ev.cost || 0, used: false };
          this._emit('story_action_ready', ss.specialAction);
          break;
        case 'east_wind':
          ss.eastWindActive = true;
          for (const e of this.enemies) this._applyBurn(e, e.maxHp * 0.06, 6);
          break;
        case 'burn_all_enemies':
          if (!ss.rainExtinguish) {
            for (const e of this.enemies) this._applyBurn(e, e.maxHp * 0.08, 6);
          }
          break;
        case 'rain_extinguish':
          ss.rainExtinguish = true;
          for (const e of this.enemies) { e.burnTimer = 0; e.burnDps = 0; }
          break;
        case 'arrow_rain':
          ss.arrowRainActive = true;
          break;
        case 'remove_general_from_pool':
          if (ev.generalId && !ss.removedGenerals.includes(ev.generalId)) {
            ss.removedGenerals.push(ev.generalId);
          }
          if (ev.debuffAtk) {
            ss.globalAtkMod += ev.debuffAtk;
            ss.pangtongReboundWave = this.wave + (ev.debuffWaves || 2);
          }
          break;
        case 'night_darkness':
          ss.nightDarkness = true;
          ss.specialAction = {
            id: 'light_torch',
            label: { zh: `点亮火把(${ev.torchCost || 20}糧)`, ja: `松明点灯(${ev.torchCost || 20}糧)` },
            cost: ev.torchCost || 20,
            torchAtkSpdBuff: ev.torchAtkSpdBuff || 0,
            used: false,
          };
          this._emit('story_action_ready', ss.specialAction);
          break;
        case 'unlock_hill_cells':
          for (const [c, r] of (this.chapter.mechanics?.hillCells || [])) {
            this.reclaimedCells.add(`${c},${r}`);
            ss.hillCells.push(`${c},${r}`);
          }
          break;
        case 'hill_water_cut':
          ss.hillWaterCut = true;
          if (ev.midBossId) {
            this.spawnQueue.push({ time: totalWaveDuration * 0.45, type: 'midboss', bossId: ev.midBossId, routeIdx: 0, role: 'midboss' });
          }
          break;
        case 'morale_collapse': {
          const lowTroops = [];
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              const t = this.board[r][c];
              if (t && t.kind === 'troop' && t.level <= 2) lowTroops.push({ c, r });
            }
          }
          if (lowTroops.length > 0) {
            const p = this.rng.pick(lowTroops);
            this.board[p.r][p.c] = null;
            this.refreshFormations(true);
          }
          break;
        }
        case 'huangzhong_last_stand':
          ss.generalAtkBonus.huangzhong = (ss.generalAtkBonus.huangzhong || 0) + 0.5;
          ss.huangzhongExpireWave = ev.endWave || 12;
          break;
        case 'enable_camp_fire':
          ss.campFireActive = true;
          break;
        case 'enable_flood_back':
          ss.floodBackActive = true;
          break;
        case 'enable_temple_fire':
          ss.templeFireActive = true;
          break;
        case 'weiyan_lamp_check':
          if (this.hp >= this.maxHp) {
            ss.specialAction = { id: 'guard_lamp', label: { zh: '护灯(拦魏延)', ja: '七星灯守護' }, cost: 0, used: false };
            this._emit('story_action_ready', ss.specialAction);
          }
          break;
        case 'cannon_volley_unlock':
          ss.cannonVolley = true;
          if (ev.foodDelta) this.food += ev.foodDelta > 0 ? Math.max(5, Math.round(ev.foodDelta * 0.65)) : ev.foodDelta;
          break;
        case 'cannon_bow_duel_buff':
          ss.cannonBowDuel = true;
          break;
        case 'mud_rain':
          ss.globalAtkSpdMod += ev.atkSpdPenalty || -0.1;
          break;
        case 'enemy_count_up':
          ss.enemyCountMult += ev.mult || 0.2;
          break;
        case 'enemy_hp_debuff':
          ss.enemyHpMult = Math.max(0.5, ss.enemyHpMult - (ev.amount || 0.15));
          break;
        case 'enemy_hp_buff':
          ss.enemyHpMult += ev.amount || 0.1;
          break;
        case 'enemy_speed_buff':
          ss.enemySpeedMult += ev.mult || 0.25;
          break;
        case 'gourd_flank':
          if (ss.siegeGate.active) ss.siegeGate.gourdFlank = true;
          break;
        case 'azai_betrayal':
          ss.doubleTopSpawn = true;
          break;
        case 'nobunaga_retreat_rearguard':
          ss.removedGenerals.push('nobunaga');
          ss.generalAtkBonus.hideyoshi = (ss.generalAtkBonus.hideyoshi || 0) + 0.5;
          break;
        case 'ieyasu_flank':
          ss.enemyHpMult = Math.max(0.6, ss.enemyHpMult - 0.2);
          break;
        case 'stop_enemy_heal':
          ss.stopEnemyHeal = true;
          break;
        case 'ironclad_cells':
          ss.ironcladCells = (ev.cells || []).map(([c, r]) => `${c},${r}`);
          break;
        case 'narrow_pass_spear_buff':
          ss.narrowPassSpearBonus = ev.bonus || 0.5;
          break;
        case 'clear_one_lane':
          for (const e of this.enemies) {
            if (e.routeIdx === 0 && e.type !== 'boss' && e.type !== 'midboss') e.hp = 0;
          }
          break;
        case 'okehazama_storm':
          ss.generalAtkBonus.nobunaga = (ss.generalAtkBonus.nobunaga || 0) + 0.4;
          for (const e of this.enemies) { e.dodge = 0; }
          break;
        case 'toshiie_pardon':
          ss.toshiiePardoned = true;
          break;
        case 'ranmaru_last_stand':
          ss.generalAtkBonus.ranmaru = (ss.generalAtkBonus.ranmaru || 0) + 0.5;
          break;
      }
    }
  }

  triggerStoryAction() {
    const ss = this.storyState;
    if (!ss || !ss.specialAction || ss.specialAction.used) return false;
    const act = ss.specialAction;
    if (act.cost > 0 && this.food < act.cost) return false;
    if (act.cost > 0) this.food -= act.cost;
    act.used = true;

    if (act.id === 'lure_fire') {
      const mult = Math.max(0.4, (ss.lureCharge || 5) / 10);
      for (const e of [...this.enemies]) {
        if (!e.defected && e.hp > 0) {
          this._applyBurn(e, e.maxHp * 0.12 * mult, 6);
          this._applyDamage(e, e.maxHp * 0.25 * mult, { isUlt: true });
        }
      }
    } else if (act.id === 'empty_camp') {
      for (const e of this.enemies) this._applySlow(e, 0.5, 8);
      ss.globalAtkMod += 1.0;
      ss.globalAtkTimer = 8;
    } else if (act.id === 'empty_camp_paid') {
      for (const e of this.enemies) this._applyStun(e, 6);
    } else if (act.id === 'light_torch') {
      ss.nightDarkness = false;
      if (act.torchAtkSpdBuff) {
        ss.globalAtkSpdMod += act.torchAtkSpdBuff;
        ss.globalAtkSpdTimer = 20;
      }
    } else if (act.id === 'nobunaga_roar') {
      for (const e of this.enemies) {
        this._applyStun(e, 3);
        e.dmgRed = Math.min(0, e.dmgRed);
      }
    } else if (act.id === 'guard_lamp') {
      ss.sevenStarLamp.weiyanBlocked = true;
    }
    this._emit('story_action_used', { id: act.id });
    this.saveProgress();
    return true;
  }

  _updateStoryMode(dt) {
    const ss = this.storyState;
    if (!ss) return;

    if (ss.globalAtkTimer > 0) {
      ss.globalAtkTimer = Math.max(0, ss.globalAtkTimer - dt);
      if (ss.globalAtkTimer === 0) ss.globalAtkMod = 0;
    }
    if (ss.globalAtkSpdTimer > 0) {
      ss.globalAtkSpdTimer = Math.max(0, ss.globalAtkSpdTimer - dt);
      if (ss.globalAtkSpdTimer === 0) ss.globalAtkSpdMod = 0;
    }

    // Update 1.5s red telegraphs
    for (let i = ss.telegraphs.length - 1; i >= 0; i--) {
      const tg = ss.telegraphs[i];
      tg.remaining -= dt;
      if (tg.remaining <= 0) {
        this._executeBossSkill(tg);
        ss.telegraphs.splice(i, 1);
      }
    }

    // Escort convoy movement along route 0
    if (ss.convoy.active && !ss.convoy.arrived && this.routeDatas[0]) {
      const rData = this.routeDatas[0];
      if (ss.convoy.invulnTimer > 0) ss.convoy.invulnTimer = Math.max(0, ss.convoy.invulnTimer - dt);
      const convoySpeed = rData.totalLen / Math.max(60, this.maxWaves * 12);
      ss.convoy.dist = Math.min(rData.totalLen, ss.convoy.dist + convoySpeed * dt);
      const pos = sampleRoute(rData, ss.convoy.dist);
      ss.convoy.x = pos.x;
      ss.convoy.y = pos.y;
      if (ss.convoy.dist >= rData.totalLen) ss.convoy.arrived = true;

      if (ss.convoy.invulnTimer <= 0 && !ss.convoy.arrived) {
        for (const e of this.enemies) {
          if (e.defected || e.hp <= 0 || e.convoyHit) continue;
          if (dist(e.x, e.y, ss.convoy.x, ss.convoy.y) <= 0.48) {
            e.convoyHit = true;
            ss.convoy.invulnTimer = 2.0;
            this._knockback(e, 1.5);
            ss.convoy.hp = Math.max(0, ss.convoy.hp - 1);
            this.hp = ss.convoy.hp;
            this.tookDamage = true;
            this._emit('hq_damage', { hp: this.hp, maxHp: this.maxHp });
            if (this.hp <= 0) {
              this._finishBattle('lose');
              return;
            }
            break;
          }
        }
      }
    }

    // Periodic environmental hazards (arrow rain / camp fire / flood / temple fire)
    if (ss.arrowRainActive) {
      ss.arrowRainTimer += dt;
      if (ss.arrowRainTimer >= 6) {
        ss.arrowRainTimer -= 6;
        this._stunRandomOccupiedCells(2, 2);
      }
    }
    if (ss.campFireActive) {
      ss.campFireTimer += dt;
      if (ss.campFireTimer >= 8) {
        ss.campFireTimer -= 8;
        this._stunRandomOccupiedCells(1, 3);
      }
    }
    if (ss.floodBackActive) {
      ss.floodBackTimer += dt;
      if (ss.floodBackTimer >= 8) {
        ss.floodBackTimer -= 8;
        this._stunRandomOccupiedCells(1, 4);
      }
    }
    if (ss.templeFireActive) {
      ss.templeFireTimer += dt;
      if (ss.templeFireTimer >= 10) {
        ss.templeFireTimer -= 10;
        this._stunRandomOccupiedCells(1, 3);
      }
    }
  }

  _stunRandomOccupiedCells(count, duration) {
    const occ = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (this.board[r][c]) occ.push({ c, r });
      }
    }
    for (let i = 0; i < count && occ.length > 0; i++) {
      const idx = Math.floor(this.rng.next() * occ.length);
      const p = occ.splice(idx, 1)[0];
      this.gimmick.fogCells.push({ c: p.c, r: p.r, remaining: duration, isLightning: true });
    }
  }

  _damageSiegeGate(dmg) {
    const sg = this.storyState?.siegeGate;
    if (!sg || !sg.active || !sg.vulnerable || sg.destroyed) return;
    const mult = sg.gourdFlank ? 2 : 1;
    sg.hp = Math.max(0, sg.hp - dmg * mult);
    if (sg.hp <= 0) {
      sg.destroyed = true;
      this._emit('siege_gate_broken', {});
    }
  }

  _updateGimmicks(dt) {
    // Yellow Turban fog: every 16s cover 2 occupied cells for 6s
    if (this.map.gimmick === 'fog') {
      for (const fc of this.gimmick.fogCells) fc.remaining -= dt;
      this.gimmick.fogCells = this.gimmick.fogCells.filter(fc => fc.remaining > 0);
      this.gimmick.fogTimer += dt;
      if (this.gimmick.fogTimer >= 16) {
        this.gimmick.fogTimer -= 16;
        const occupied = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occupied.push({ c, r });
          }
        }
        for (let k = 0; k < 2 && occupied.length > 0; k++) {
          const idx = Math.floor(this.rng.next() * occupied.length);
          const pick = occupied.splice(idx, 1)[0];
          this.gimmick.fogCells.push({ c: pick.c, r: pick.r, remaining: 6 });
        }
        this._emit('fog', { cells: this.gimmick.fogCells });
      }
    }

    // Chibi SE wind: 30s cycle, last 8s active (22..30)
    if (this.map.gimmick === 'wind') {
      const prevWind = this._isWindActive();
      this.gimmick.windCycle = (this.gimmick.windCycle + dt) % 30;
      const nowWind = this._isWindActive();
      if (!prevWind && nowWind) this._emit('wind_start', {});
    }

    // Okehazama heavy rain: 30s cycle, first 15s active (0..15)
    if (this.map.gimmick === 'rain') {
      this.gimmick.rainCycle = (this.gimmick.rainCycle + dt) % 30;
    }

    // Sekigahara morning mist
    if (this.map.gimmick === 'mist' && this.gimmick.mistTimer > 0) {
      this.gimmick.mistTimer = Math.max(0, this.gimmick.mistTimer - dt);
    }

    // Boss lightning warnings
    for (let i = this.pendingLightning.length - 1; i >= 0; i--) {
      const pl = this.pendingLightning[i];
      pl.timer -= dt;
      if (pl.timer <= 0) {
        this.gimmick.fogCells.push({ c: pl.c, r: pl.r, remaining: pl.stunDur, isLightning: true });
        this._emit('lightning_hit', { c: pl.c, r: pl.r });
        this.pendingLightning.splice(i, 1);
      }
    }

    // Mitsunari global block shield warn
    if (this.pendingGlobalShield) {
      this.pendingGlobalShield.timer -= dt;
      if (this.pendingGlobalShield.timer <= 0) {
        for (const e of this.enemies) {
          if (!e.defected) e.block += 4;
        }
        this._emit('global_shield', {});
        this.pendingGlobalShield = null;
      }
    }

    // Katsuyori charge warn
    if (this.pendingCharge) {
      this.pendingCharge.timer -= dt;
      if (this.pendingCharge.timer <= 0) {
        const boss = this.enemies.find(e => e.id === this.pendingCharge.bossEnemyId);
        if (boss) boss.chargeTimer = 2.0;
        this.pendingCharge = null;
      }
    }
  }

  _isWindActive() {
    return this.map.gimmick === 'wind' && this.gimmick.windCycle >= 22;
  }

  _isRainActive() {
    return this.map.gimmick === 'rain' && this.gimmick.rainCycle < 15;
  }

  _isMistActive() {
    return this.map.gimmick === 'mist' && this.gimmick.mistTimer > 0;
  }

  _isCellDisabled(c, r, formedGeneral = null) {
    // Tadakatsu immune to lightning/fog/stun
    if (formedGeneral && formedGeneral.generalId === 'tadakatsu') return false;
    return this.gimmick.fogCells.some(fc => fc.c === c && fc.r === r && fc.remaining > 0);
  }

  // ---------- Shingen Wind/Forest/Fire/Mountain ----------

  _getShingenElements() {
    if (this.shingenBingfaTimer > 0) {
      return { wind: true, forest: true, fire: true, mountain: true };
    }
    const idx = (this.wave - 1) % 4;
    return {
      wind: idx === 0,
      forest: idx === 1,
      fire: idx === 2,
      mountain: idx === 3,
    };
  }

  // ---------- Unit Stat Computation ----------

  _getUnitStats(formed) {
    const gen = GENERAL_MAP[formed.generalId];
    const st = this.unitStates[formed.key] || {};
    const lv = formed.level || 1;
    const troopSpec = CONSTANTS.TROOPS[gen.troop];
    const weapon = getGeneralEquippedWeapon(this.metaSave, gen.id);
    const wStats = getWeaponStats(weapon, gen.id);
    const shingenEl = this.hasGeneralOnBoard('shingen') ? this._getShingenElements() : {};

    // Attack % additives
    let atkBonus = 0;
    atkBonus += wStats.atkPct;
    if (formed.heritage && !gen.isMain) atkBonus += CONSTANTS.HERITAGE_JUNIOR_ATK;

    // Liu Bei passive: adjacent other generals +15% (+exclusive aura)
    for (const other of this.formedGenerals) {
      if (other.generalId === 'liubei' && areGeneralsAdjacent(formed, other)) {
        const lbWeapon = getGeneralEquippedWeapon(this.metaSave, 'liubei');
        const lbStats = getWeaponStats(lbWeapon, 'liubei');
        atkBonus += 0.15 + (lbStats.extraAura || 0);
      }
    }
    if (gen.id === 'huangzhong') atkBonus += 0.03 * (st.wavesSurvived || 0);
    if (gen.id === 'simayi') atkBonus += 0.04 * (st.wavesSurvived || 0);
    if (gen.id === 'nobunaga') {
      atkBonus += Math.min(0.50, 0.01 * (st.kills || 0));
      if (this._isRainActive()) atkBonus += 0.30;
    }
    if (gen.id === 'shingen' && shingenEl.fire) atkBonus += 0.30;
    if (this.hasGeneralOnBoard('ieyasu') && this.tookDamage) atkBonus += 0.10;
    if (this.liubeiUltTimer > 0) atkBonus += this.liubeiUltAtkBonus;

    // Bonds
    if (this.hasBond('taoyuan')) atkBonus += 0.28;
    if (this.hasBond('three_unifiers')) atkBonus += 0.28;
    if (this.hasBond('young_lords') && !gen.isMain) atkBonus += 0.32;
    if (this.hasBond('demon_tiger') && gen.id === 'nobunaga') atkBonus += 0.50;

    const baseAtk = troopSpec.atk * CONSTANTS.GENERAL_POWER_BASE_MULT * (gen.power / 100) * Math.pow(CONSTANTS.GENERAL_ATK_PER_LEVEL, lv - 1);
    const atk = baseAtk * (1 + atkBonus);

    // Attack Speed % additives (solo capped at +60% above base; bonds break past cap)
    let soloSpdBonus = 0;
    soloSpdBonus += wStats.spd;
    soloSpdBonus += 0.15 * this.kits.drumStacks;
    if (this.liubeiUltTimer > 0) soloSpdBonus += 0.50;
    if (gen.id === 'zhangfei') soloSpdBonus += Math.min(0.50, 0.05 * (st.zhangfeiStacks || 0));
    if (gen.id === 'shingen' && shingenEl.wind) soloSpdBonus += 0.30;
    if (gen.id === 'nobuyuki' && this.tookDamage) soloSpdBonus += 0.30;
    if (gen.id === 'toyohisa' && this.hp === 1) soloSpdBonus += 1.00;

    let bondSpdBonus = 0;
    if (this.hasBond('taoyuan')) bondSpdBonus += 0.15;
    if (this.hasBond('three_unifiers')) bondSpdBonus += 0.15;
    if (this.hasBond('tiger_sons') && (gen.id === 'guanping' || gen.id === 'zhangbao')) bondSpdBonus += 0.28;
    if (this.hasBond('kawanakajima') && (gen.id === 'shingen' || gen.id === 'kenshin')) bondSpdBonus += 0.40;
    if (this.hasBond('demon_tiger') && gen.id === 'shingen') bondSpdBonus -= 0.15;
    if (this.hasBond('xin_banner')) bondSpdBonus += 0.22;

    const lvSpd = CONSTANTS.GENERAL_BASE_ATK_SPEED * (1 + CONSTANTS.GENERAL_ATK_SPEED_PER_LV * (lv - 1));
    const cappedSoloSpd = Math.min(
      CONSTANTS.GENERAL_BASE_ATK_SPEED * (1 + CONSTANTS.MAX_SINGLE_ATK_SPEED_BONUS),
      lvSpd * (1 + Math.max(CONSTANTS.MIN_ATTACK_SPEED_MOD, soloSpdBonus))
    );
    const interval = 1 / Math.max(0.15, cappedSoloSpd * (1 + bondSpdBonus));

    // Range
    let range = gen.range + wStats.range;
    if (gen.id === 'shingen' && shingenEl.forest) range += 1;
    if (gen.troop === 'bow' && this._isRainActive()) range -= 1;
    if (this._isMistActive()) range -= 1;
    range = Math.max(1, range);

    // Crit
    let crit = CONSTANTS.BASE_CRIT_CHANCE + wStats.crit;
    if (gen.id === 'kenshin') crit += 0.20;
    if (gen.id === 'kagekatsu') crit += 0.10;
    for (const other of this.formedGenerals) {
      if (other.generalId === 'kagetsuna' && areGeneralsAdjacent(formed, other)) crit += 0.10;
    }

    // Ult Max CD
    let ultMaxCd = gen.ultCd - (lv - 1) - (wStats.ultCdRed || 0);
    if (gen.isMain && formed.heritage) ultMaxCd -= CONSTANTS.HERITAGE_MAIN_CD_RED;
    if (this.hasBond('five_tigers') && ['guanyu', 'zhangfei', 'zhaoyun', 'huangzhong', 'machao'].includes(gen.id)) {
      ultMaxCd -= 2;
    }
    if (this.hasBond('wolong_zhonghu') && (gen.id === 'zhugeliang' || gen.id === 'simayi')) {
      ultMaxCd -= 3;
    }
    ultMaxCd = ultMaxCd * Math.pow(0.85, this.kits.galeStacks);
    if (this.hasBond('entrust') && this.hp === 1 && (gen.id === 'yukimura' || gen.id === 'masamune')) {
      ultMaxCd *= 0.5;
    }
    ultMaxCd = Math.max(CONSTANTS.ULT_MIN_CD, ultMaxCd);

    const hasFamed = !!(weapon && weapon.quality === 'famed' && weapon.templateId === gen.famedWeaponId);

    return {
      atk,
      interval,
      range,
      crit,
      ultMaxCd,
      hasFamed,
      weapon,
      exclusiveActive: wStats.exclusiveActive,
      burnMult: wStats.burnMult,
    };
  }

  _getTroopStats(tile, c, r) {
    const spec = CONSTANTS.TROOPS[tile.troopType];
    let atk = spec.atk * Math.pow(CONSTANTS.ATTACK_PER_LEVEL, tile.level - 1);
    let atkBonus = 0.25 * this.kits.whetstoneStacks;
    if (this.liubeiUltTimer > 0) atkBonus += this.liubeiUltAtkBonus;
    if (this.hasBond('taoyuan')) atkBonus += 0.20;
    if (this.hasBond('three_unifiers')) atkBonus += 0.20;
    if (this.hasGeneralOnBoard('ieyasu') && this.tookDamage) atkBonus += 0.10;
    atk *= (1 + atkBonus);

    let spdBonus = 0.15 * this.kits.drumStacks;
    if (this.liubeiUltTimer > 0) spdBonus += 0.50;
    if (this.hasBond('xin_banner')) spdBonus += 0.15;
    spdBonus = Math.max(CONSTANTS.MIN_ATTACK_SPEED_MOD, spdBonus);
    const interval = spec.interval / (1 + spdBonus);

    let range = spec.range;
    if (tile.troopType === 'bow' && this._isRainActive()) range -= 1;
    if (this._isMistActive()) range -= 1;
    range = Math.max(1, range);

    return { atk, interval, range, crit: CONSTANTS.BASE_CRIT_CHANCE, spec };
  }

  _distToUnit(unitCells, ex, ey) {
    let minD = Infinity;
    let closestCell = unitCells[0];
    for (const [c, r] of unitCells) {
      const d = dist(c + 0.5, r + 0.5, ex, ey);
      if (d < minD) {
        minD = d;
        closestCell = [c, r];
      }
    }
    return { dist: minD, cx: closestCell[0] + 0.5, cy: closestCell[1] + 0.5 };
  }

  _selectTarget(unitCells, range, preferredId = null) {
    const valid = [];
    for (const e of this.enemies) {
      if (e.defected || e.hp <= 0) continue;
      const dInfo = this._distToUnit(unitCells, e.x, e.y);
      if (dInfo.dist <= range) {
        valid.push({ enemy: e, dInfo });
      }
    }
    if (valid.length === 0) return null;
    if (preferredId) {
      const pref = valid.find(v => v.enemy.id === preferredId);
      if (pref) return pref;
    }
    // Furthest along the road (highest route progress ratio / remaining distance lowest)
    valid.sort((a, b) => {
      const rA = a.enemy.dist / (this.routeDatas[a.enemy.routeIdx]?.totalLen || 1);
      const rB = b.enemy.dist / (this.routeDatas[b.enemy.routeIdx]?.totalLen || 1);
      return rB - rA;
    });
    return valid[0];
  }

  _updateUnits(dt) {
    const formedCellSet = new Set();
    for (const f of this.formedGenerals) {
      for (const [c, r] of f.cells) formedCellSet.add(`${c},${r}`);
    }

    // 1. Update Formed Generals
    for (const f of this.formedGenerals) {
      const gen = GENERAL_MAP[f.generalId];
      const st = this.unitStates[f.key];
      const stats = this._getUnitStats(f);
      f.ultMaxCd = stats.ultMaxCd;
      f.hasFamed = stats.hasFamed;

      // Ult CD ticks even when stunned/fogged (Section 5.3)
      if (st.ultCd > 0) {
        st.ultCd = Math.max(0, st.ultCd - dt);
      }

      // Check auto-release ult
      const ultEnabled = gen.isMain || f.level >= CONSTANTS.MAX_LEVEL;
      if (ultEnabled && st.ultCd <= 0 && this.metaSave.settings.ultMode === 'auto') {
        const canReleaseNoEnemy = gen.id === 'liubei' || gen.id === 'ieyasu';
        const hasHostile = this.enemies.some(e => !e.defected && e.hp > 0);
        const ieyasuBlocked = gen.id === 'ieyasu' && this.ieyasuUsedThisWave;
        if (!ieyasuBlocked && (hasHostile || canReleaseNoEnemy)) {
          this.triggerUlt(f.key);
        }
      }

      // Check if any cell is disabled (fog / lightning)
      const disabled = f.cells.some(([c, r]) => this._isCellDisabled(c, r, f));
      if (disabled) continue;

      if (gen.id === 'zhangfei') {
        st.zhangfeiIdle += dt;
        if (st.zhangfeiIdle >= 2.0) st.zhangfeiStacks = 0;
      }

      if (st.atkAnimTimer > 0) {
        st.atkAnimTimer = Math.max(0, st.atkAnimTimer - dt);
      }

      st.atkTimer -= dt;
      if (st.atkTimer <= 0) {
        const pref = gen.id === 'masamune' ? st.masamuneTarget : null;
        const targetInfo = this._selectTarget(f.cells, stats.range, pref);
        if (targetInfo) {
          st.atkTimer = stats.interval;
          st.atkAnimDur = Math.min(0.32, stats.interval * 0.65);
          st.atkAnimTimer = st.atkAnimDur;
          st.atkAngle = Math.atan2(targetInfo.enemy.y - targetInfo.dInfo.cy, targetInfo.enemy.x - targetInfo.dInfo.cx);
          this._performGeneralAttack(f, stats, targetInfo.enemy, targetInfo.dInfo);
        } else if (this.map.gimmick === 'wuchao' && !this.gimmick.wuchaoBurnt) {
          // Attack Wuchao if in range and no enemies
          const [wc, wr] = this.map.wuchaoPos;
          const dInfo = this._distToUnit(f.cells, wc + 0.5, wr + 0.5);
          if (dInfo.dist <= stats.range) {
            st.atkTimer = stats.interval;
            st.atkAnimDur = Math.min(0.32, stats.interval * 0.65);
            st.atkAnimTimer = st.atkAnimDur;
            st.atkAngle = Math.atan2(wr + 0.5 - dInfo.cy, wc + 0.5 - dInfo.cx);
            this._attackWuchao(gen, stats.atk, dInfo);
          } else {
            st.atkTimer = 0;
          }
        } else if (this.storyState?.siegeGate?.active && this.storyState.siegeGate.vulnerable && !this.storyState.siegeGate.destroyed) {
          const sg = this.storyState.siegeGate;
          const dInfo = this._distToUnit(f.cells, sg.x, sg.y);
          if (dInfo.dist <= stats.range + 0.5) {
            st.atkTimer = stats.interval;
            st.atkAnimDur = Math.min(0.32, stats.interval * 0.65);
            st.atkAnimTimer = st.atkAnimDur;
            st.atkAngle = Math.atan2(sg.y - dInfo.cy, sg.x - dInfo.cx);
            this._damageSiegeGate(stats.atk);
          } else {
            st.atkTimer = 0;
          }
        } else {
          st.atkTimer = 0;
        }
      }
    }

    // 2. Update Standalone Troop Tiles
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (formedCellSet.has(`${c},${r}`)) continue;
        const tile = this.board[r][c];
        if (!tile || tile.kind !== 'troop') continue;
        const key = `${c},${r}`;
        if (this.troopAnimStates[key]?.timer > 0) {
          this.troopAnimStates[key].timer = Math.max(0, this.troopAnimStates[key].timer - dt);
        }
        if (this._isCellDisabled(c, r, null)) continue;

        let timer = (this.troopAtkTimers[key] || 0) - dt;
        if (timer <= 0) {
          const tStats = this._getTroopStats(tile, c, r);
          const targetInfo = this._selectTarget([[c, r]], tStats.range, null);
          if (targetInfo) {
            timer = tStats.interval;
            const animDur = Math.min(0.34, tStats.interval * 0.65);
            this.troopAnimStates[key] = {
              timer: animDur,
              dur: animDur,
              angle: Math.atan2(targetInfo.enemy.y - (r + 0.5), targetInfo.enemy.x - (c + 0.5)),
            };
            this._performTroopAttack(tile, c, r, tStats, targetInfo.enemy);
          } else if (this.map.gimmick === 'wuchao' && !this.gimmick.wuchaoBurnt) {
            const [wc, wr] = this.map.wuchaoPos;
            const d = dist(c + 0.5, r + 0.5, wc + 0.5, wr + 0.5);
            if (d <= tStats.range) {
              timer = tStats.interval;
              const animDur = Math.min(0.34, tStats.interval * 0.65);
              this.troopAnimStates[key] = {
                timer: animDur,
                dur: animDur,
                angle: Math.atan2(wr - r, wc - c),
              };
              this._attackWuchao({ troop: tile.troopType, id: null }, tStats.atk, { cx: c + 0.5, cy: r + 0.5 });
            } else {
              timer = 0;
            }
          } else if (this.storyState?.siegeGate?.active && this.storyState.siegeGate.vulnerable && !this.storyState.siegeGate.destroyed) {
            const sg = this.storyState.siegeGate;
            const d = dist(c + 0.5, r + 0.5, sg.x, sg.y);
            if (d <= tStats.range + 0.5) {
              timer = tStats.interval;
              const animDur = Math.min(0.34, tStats.interval * 0.65);
              this.troopAnimStates[key] = {
                timer: animDur, dur: animDur,
                angle: Math.atan2(sg.y - (r + 0.5), sg.x - (c + 0.5)),
              };
              this._damageSiegeGate(tStats.atk);
            } else {
              timer = 0;
            }
          } else {
            timer = 0;
          }
        }
        this.troopAtkTimers[key] = timer;
      }
    }
  }

  _attackWuchao(unitOrTroop, atk, dInfo) {
    let dmg = atk;
    if (unitOrTroop.troop === 'cannon' || unitOrTroop.id === 'zhouyu' || unitOrTroop.id === 'zhugezhan') {
      dmg *= 2;
    }
    this.gimmick.wuchaoHp = Math.max(0, this.gimmick.wuchaoHp - dmg);
    const [wc, wr] = this.map.wuchaoPos;
    this._emit('attack_wuchao', { fromX: dInfo.cx, fromY: dInfo.cy, x: wc + 0.5, y: wr + 0.5, dmg: Math.round(dmg) });
    if (this.gimmick.wuchaoHp <= 0 && !this.gimmick.wuchaoBurnt) {
      this.gimmick.wuchaoBurnt = true;
      this._emit('wuchao_burnt', {});
    }
  }

  _performTroopAttack(tile, c, r, stats, target) {
    const cx = c + 0.5;
    const cy = r + 0.5;
    const isCrit = this.rng.next() < stats.crit;
    const dmg = stats.atk * (isCrit ? CONSTANTS.CRIT_MULT : 1);

    if (tile.troopType === 'blade') {
      this._applyDamage(target, dmg, { isCrit, isNormal: true, sourceGeneralId: null });
      this._emit('atk_fx', { kind: 'blade', fromX: cx, fromY: cy, toX: target.x, toY: target.y, level: tile.level, isCrit });
    } else if (tile.troopType === 'spear') {
      const ang = Math.atan2(target.y - cy, target.x - cx);
      const ex = cx + Math.cos(ang) * stats.range;
      const ey = cy + Math.sin(ang) * stats.range;
      for (const e of [...this.enemies]) {
        if (e.defected || e.hp <= 0) continue;
        if (pointToSegmentDist(e.x, e.y, cx, cy, ex, ey) <= CONSTANTS.TROOPS.spear.lineHalfWidth) {
          this._applyDamage(e, dmg, { isCrit, isNormal: true, sourceGeneralId: null });
        }
      }
      this._emit('atk_fx', { kind: 'spear', fromX: cx, fromY: cy, toX: ex, toY: ey, level: tile.level, isCrit });
    } else if (tile.troopType === 'bow') {
      this.projectiles.push({
        kind: 'bow', x: cx, y: cy, targetId: target.id, toX: target.x, toY: target.y,
        speed: CONSTANTS.TROOPS.bow.projSpeed, dmg, isCrit, level: tile.level, sourceKey: null,
      });
    } else if (tile.troopType === 'cannon') {
      this.projectiles.push({
        kind: 'cannon', x: cx, y: cy, startX: cx, startY: cy, toX: target.x, toY: target.y,
        progress: 0, duration: 0.28, aoeRadius: 1.0, dmg, isCrit, level: tile.level, sourceKey: null,
      });
    }
  }

  _performGeneralAttack(formed, stats, target, dInfo) {
    const gen = GENERAL_MAP[formed.generalId];
    const st = this.unitStates[formed.key];
    const cx = dInfo.cx;
    const cy = dInfo.cy;

    // Update attack state stacks
    if (gen.id === 'zhangfei') {
      st.zhangfeiIdle = 0;
      st.zhangfeiStacks = Math.min(10, (st.zhangfeiStacks || 0) + 1);
    }
    if (gen.id === 'masamune') {
      if (st.masamuneTarget === target.id) {
        st.masamuneStacks = Math.min(8, (st.masamuneStacks || 0) + 1);
      } else {
        st.masamuneTarget = target.id;
        st.masamuneStacks = 0;
      }
    }
    if (gen.id === 'guanping') {
      st.guanpingHits = (st.guanpingHits || 0) + 1;
      if (st.guanpingHits >= 5) {
        st.guanpingHits = 0;
        const centerX = formed.cells.reduce((s, p) => s + p[0] + 0.5, 0) / formed.cells.length;
        const centerY = formed.cells.reduce((s, p) => s + p[1] + 0.5, 0) / formed.cells.length;
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && dist(centerX, centerY, e.x, e.y) <= 1.6) {
            this._applyDamage(e, stats.atk, { isNormal: true, sourceKey: formed.key, sourceGeneralId: gen.id });
          }
        }
        this._emit('junior_proc', { generalId: 'guanping', x: centerX, y: centerY });
      }
    }

    const isCrit = this.rng.next() < stats.crit;
    const critMult = isCrit ? CONSTANTS.CRIT_MULT : 1;
    const baseDmg = stats.atk * critMult;

    const computeTargetMult = (e) => {
      let m = 1.0;
      if (gen.id === 'guanyu' && e.type === 'boss') m *= 1.3;
      if (gen.id === 'zhaoyun' && this.hp === 1) m *= 2.0;
      if (gen.id === 'yukimura') {
        const rLen = this.routeDatas[e.routeIdx]?.totalLen || 1;
        m *= (1 + 0.6 * Math.min(1, e.dist / rLen));
      }
      if (gen.id === 'masamune' && st.masamuneTarget === e.id) {
        m *= (1 + 0.1 * (st.masamuneStacks || 0));
      }
      if (gen.id === 'huangxu' && dist(cx, cy, e.x, e.y) > 2.5) m *= 1.2;
      if (gen.id === 'madai' && (e.type === 'elite' || e.role === 'guard' || e.type === 'boss')) m *= 1.2;
      if (gen.id === 'huanggai' && e.burnTimer > 0) m *= 1.3;
      if (gen.id === 'kiyomasa' && e.type === 'cav') m *= 1.3;
      if (gen.id === 'naomasa' && !st.firstHitEnemies[e.id]) {
        st.firstHitEnemies[e.id] = true;
        m *= 2.0;
        this._emit('junior_proc', { generalId: 'naomasa', x: e.x, y: e.y });
      }
      if (this.hasBond('changban') && gen.id === 'zhaoyun' && e.stunTimer > 0) m *= 1.5;
      if (this.hasBond('wushen') && (gen.id === 'guanyu' || gen.id === 'kenshin') && e.type === 'boss') m *= 1.25;
      // 10 Story Generals Passives
      if (gen.id === 'weiyan') {
        const nearby = this.enemies.some(o => o.id !== e.id && !o.defected && o.hp > 0 && dist(e.x, e.y, o.x, o.y) <= 1.5);
        if (!nearby) m *= 1.3;
      }
      if (gen.id === 'jiangwei' && this.hasGeneralOnBoard('zhugeliang')) m *= 1.2;
      if (gen.id === 'pangtong') {
        const crowd = this.enemies.filter(o => !o.defected && o.hp > 0 && dist(e.x, e.y, o.x, o.y) <= 1.5).length;
        if (crowd >= 2) m *= 1.25;
      }
      if (gen.id === 'katsuie' && this.hp < this.maxHp) m *= 1.3;
      if ((gen.id === 'toshiie' || gen.id === 'zhangliao') && (e.type === 'boss' || e.type === 'midboss' || e.type === 'elite')) {
        m *= (gen.id === 'toshiie' ? 1.25 : 1.2);
      }
      if (gen.id === 'yoshitaka' && this.mapId === '03_sekiheki') m *= 1.25;
      if (gen.id === 'kazumasu' && e.hp < e.maxHp * 0.5) m *= 1.3;
      if (this.storyState) {
        if (this.storyState.globalAtkMod) m *= Math.max(0.2, 1 + this.storyState.globalAtkMod);
        if (this.storyState.generalAtkBonus[gen.id]) m *= (1 + this.storyState.generalAtkBonus[gen.id]);
        if (this.storyState.narrowPassSpearBonus && gen.troop === 'spear') m *= (1 + this.storyState.narrowPassSpearBonus);
        if (e.isStoryBoss && e.bossId && STORY_BOSSES[e.bossId]?.weakToGeneral?.id === gen.id) {
          m *= STORY_BOSSES[e.bossId].weakToGeneral.mult;
        }
      }
      return m;
    };

    const fxColor = gen.colors[0];

    if (gen.troop === 'blade') {
      const dmg = baseDmg * computeTargetMult(target);
      this._applyDamage(target, dmg, {
        isCrit, isNormal: true, sourceKey: formed.key, sourceGeneralId: gen.id,
        ignoreBlock: gen.id === 'machao',
      });
      this._emit('atk_fx', {
        kind: 'blade', fromX: cx, fromY: cy, toX: target.x, toY: target.y,
        level: formed.level, isCrit, color: fxColor, famed: stats.hasFamed,
      });
    } else if (gen.troop === 'spear') {
      const ang = Math.atan2(target.y - cy, target.x - cx);
      const ex = cx + Math.cos(ang) * stats.range;
      const ey = cy + Math.sin(ang) * stats.range;
      for (const e of [...this.enemies]) {
        if (e.defected || e.hp <= 0) continue;
        if (pointToSegmentDist(e.x, e.y, cx, cy, ex, ey) <= CONSTANTS.TROOPS.spear.lineHalfWidth) {
          const dmg = baseDmg * computeTargetMult(e);
          this._applyDamage(e, dmg, {
            isCrit, isNormal: true, sourceKey: formed.key, sourceGeneralId: gen.id,
            ignoreBlock: gen.id === 'machao',
          });
        }
      }
      this._emit('atk_fx', {
        kind: 'spear', fromX: cx, fromY: cy, toX: ex, toY: ey,
        level: formed.level, isCrit, color: fxColor, famed: stats.hasFamed,
      });
    } else if (gen.troop === 'bow') {
      const dmg = baseDmg * computeTargetMult(target);
      this.projectiles.push({
        kind: gen.exclusiveAtk || 'bow',
        x: cx, y: cy, targetId: target.id, toX: target.x, toY: target.y,
        speed: CONSTANTS.TROOPS.bow.projSpeed, dmg, isCrit, level: formed.level,
        sourceKey: formed.key, sourceGeneralId: gen.id, color: fxColor, famed: stats.hasFamed,
      });
    } else if (gen.troop === 'cannon') {
      const aoeRadius = gen.id === 'nobutada' ? 1.5 : 1.0;
      const isInstantGun = gen.exclusiveAtk === 'matchlock' || gen.exclusiveAtk === 'twin_pistols';
      if (isInstantGun) {
        this._resolveCannonSplash(target.x, target.y, target.id, aoeRadius, baseDmg, computeTargetMult, isCrit, formed, stats);
        this._emit('atk_fx', {
          kind: gen.exclusiveAtk, fromX: cx, fromY: cy, toX: target.x, toY: target.y,
          level: formed.level, isCrit, color: fxColor, famed: stats.hasFamed, aoeRadius,
        });
      } else {
        this.projectiles.push({
          kind: 'cannon', x: cx, y: cy, startX: cx, startY: cy, toX: target.x, toY: target.y,
          progress: 0, duration: 0.28, aoeRadius, dmg: baseDmg, targetId: target.id,
          isCrit, level: formed.level, sourceKey: formed.key, sourceGeneralId: gen.id,
          color: fxColor, famed: stats.hasFamed,
        });
      }
    }
  }

  _resolveCannonSplash(x, y, primaryId, radius, baseDmg, multFn, isCrit, formed, stats) {
    for (const e of [...this.enemies]) {
      if (e.defected || e.hp <= 0) continue;
      const d = dist(x, y, e.x, e.y);
      if (d <= radius) {
        const ratio = e.id === primaryId ? 1.0 : CONSTANTS.TROOPS.cannon.aoeSplashRatio;
        const mult = multFn ? multFn(e) : 1.0;
        this._applyDamage(e, baseDmg * ratio * mult, {
          isCrit, isNormal: true,
          sourceKey: formed?.key || null,
          sourceGeneralId: formed?.generalId || null,
        });
      }
    }
  }

  _updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (p.kind === 'cannon') {
        p.progress += dt / p.duration;
        p.x = p.startX + (p.toX - p.startX) * Math.min(1, p.progress);
        p.y = p.startY + (p.toY - p.startY) * Math.min(1, p.progress);
        if (p.progress >= 1) {
          this._resolveCannonSplash(p.toX, p.toY, p.targetId, p.aoeRadius, p.dmg, null, p.isCrit,
            p.sourceGeneralId ? { key: p.sourceKey, generalId: p.sourceGeneralId } : null, null);
          this._emit('atk_fx', {
            kind: 'cannon_hit', x: p.toX, y: p.toY, radius: p.aoeRadius,
            level: p.level, isCrit: p.isCrit, color: p.color, famed: p.famed,
          });
          this.projectiles.splice(i, 1);
        }
      } else {
        const target = this.enemies.find(e => e.id === p.targetId && e.hp > 0);
        if (target) {
          p.toX = target.x;
          p.toY = target.y;
        }
        const dx = p.toX - p.x;
        const dy = p.toY - p.y;
        const d = Math.hypot(dx, dy);
        const stepD = p.speed * dt;
        if (d <= stepD || d < 0.05) {
          if (target) {
            this._applyDamage(target, p.dmg, {
              isCrit: p.isCrit, isNormal: true,
              sourceKey: p.sourceKey, sourceGeneralId: p.sourceGeneralId,
            });
          }
          this._emit('atk_fx', {
            kind: `${p.kind}_hit`, x: p.toX, y: p.toY,
            level: p.level, isCrit: p.isCrit, color: p.color, famed: p.famed,
          });
          this.projectiles.splice(i, 1);
        } else {
          p.x += (dx / d) * stepD;
          p.y += (dy / d) * stepD;
        }
      }
    }
  }

  // ---------- Damage, Status Effects & Kill Handling ----------

  _applyDamage(enemy, rawDmg, opts = {}) {
    if (!enemy || enemy.hp <= 0 || enemy.defected) return 0;

    // Normal attack block & dodge checks
    if (opts.isNormal) {
      if (enemy.dodge > 0 && this.rng.next() < enemy.dodge) {
        this._emit('dmg_text', { enemyId: enemy.id, x: enemy.x, y: enemy.y, kind: 'dodge' });
        return 0;
      }
      if (enemy.block > 0 && !opts.ignoreBlock) {
        enemy.block--;
        this._emit('dmg_text', { enemyId: enemy.id, x: enemy.x, y: enemy.y, kind: 'block' });
        return 0;
      }
    }

    // Yuan Shao guard DR
    let dmg = rawDmg;
    if (enemy.bossId === 'yuanshao') {
      const guardAlive = this.enemies.some(g => g.role === 'guard' && g.hp > 0);
      if (guardAlive) dmg *= 0.40;
    }
    if (enemy.dmgRed > 0) dmg *= (1 - enemy.dmgRed);
    if (enemy.vulnTimer > 0) dmg *= (1 + enemy.vulnPct);

    // On-hit general passives (normal attacks)
    const srcId = opts.sourceGeneralId;
    if (opts.isNormal && srcId) {
      if (srcId === 'tadamasa') {
        enemy.block = 0;
        enemy.shield = 0;
        this._emit('junior_proc', { generalId: 'tadamasa', x: enemy.x, y: enemy.y });
      }
      if (srcId === 'zhouyu' || srcId === 'zhugezhan') {
        const burnMult = srcId === 'zhouyu'
          ? (getWeaponStats(getGeneralEquippedWeapon(this.metaSave, 'zhouyu'), 'zhouyu').burnMult || 0)
          : 0;
        this._applyBurn(enemy, dmg * 0.30 * (1 + burnMult), 3);
      }
      if (srcId === 'zhangbao' && this.rng.next() < 0.12) {
        this._applyStun(enemy, 1.0);
        this._emit('junior_proc', { generalId: 'zhangbao', x: enemy.x, y: enemy.y });
      }
      if (srcId === 'zhaoguang') {
        this._applySlow(enemy, 0.30, 1.5);
        this._emit('junior_proc', { generalId: 'zhaoguang', x: enemy.x, y: enemy.y });
      }
      if (srcId === 'masakage') {
        this._knockback(enemy, 0.25);
      }
    }

    // Absorb with shield first
    let remaining = dmg;
    if (enemy.shield > 0) {
      const absorbed = Math.min(enemy.shield, remaining);
      enemy.shield -= absorbed;
      remaining -= absorbed;
      if (enemy.shield <= 0 && enemy.bossId === 'yoshimoto' && !enemy.yoshimotoUnmounted) {
        enemy.yoshimotoUnmounted = true;
        enemy.baseSpeed = 1.0 * (CONSTANTS.DIFFICULTY[this.difficulty]?.speedMult || 1);
        this._emit('yoshimoto_dismount', { x: enemy.x, y: enemy.y });
      }
    }

    enemy.hp -= remaining;
    enemy.hitFlash = 0.08;

    // Pang Tong Iron Chain damage link
    if (enemy.chainTimer > 0 && !opts.fromChain && remaining > 0) {
      const share = remaining * 0.35;
      for (const other of [...this.enemies]) {
        if (other.id !== enemy.id && other.chainTimer > 0 && other.hp > 0 && !other.defected) {
          this._applyDamage(other, share, { fromChain: true, isDot: true });
        }
      }
    }

    this._emit('dmg_text', {
      enemyId: enemy.id, x: enemy.x, y: enemy.y,
      amount: Math.round(dmg),
      kind: opts.isUlt ? 'ult' : (opts.isCrit ? 'crit' : 'normal'),
    });

    // Boss special HP thresholds
    if (enemy.bossId === 'caocao' && !enemy.caocaoFleeing && enemy.hp > 0 && enemy.hp < enemy.maxHp * 0.30) {
      enemy.caocaoFleeing = true;
      enemy.baseSpeed *= 2;
      this._emit('caocao_flee', { x: enemy.x, y: enemy.y });
      if (!this.caocaoHuarongUsed && this.hasGeneralOnBoard('guanyu')) {
        this.caocaoHuarongUsed = true;
        this._applySlow(enemy, 0.50, 5.0);
        this._emit('huarong', { x: enemy.x, y: enemy.y });
      }
    }

    if (enemy.bossId === 'lubu' && enemy.hp > 0) {
      const ratio = enemy.hp / enemy.maxHp;
      let targetForm = 1;
      if (ratio <= 0.25) targetForm = 4;
      else if (ratio <= 0.50) targetForm = 3;
      else if (ratio <= 0.75) targetForm = 2;

      if (targetForm > enemy.bossForm) {
        enemy.bossForm = targetForm;
        const spec = BOSSES.lubu.forms[targetForm - 1];
        enemy.baseSpeed = spec.speed * (CONSTANTS.DIFFICULTY[this.difficulty]?.speedMult || 1);
        enemy.dmgRed = spec.dmgRed;
        enemy.immuneStun = spec.immuneStun;
        enemy.immuneRoot = spec.immuneRoot;
        enemy.stunTimer = 0; // clears stun on phase shift
        this._emit('lubu_form', { form: targetForm, x: enemy.x, y: enemy.y });
      }
    }

    if (enemy.bossId === 'baba' && !enemy.babaBuffUsed && enemy.hp > 0 && enemy.hp < enemy.maxHp * 0.40) {
      enemy.babaBuffUsed = true;
      enemy.dmgRed = 0.35;
      enemy.babaBuffTimer = 5.0;
    }

    if (enemy.hp <= 0) {
      this._onEnemyKilled(enemy, opts.sourceKey, opts.sourceGeneralId);
    }
    return dmg;
  }

  _applyBurn(enemy, dps, duration) {
    if (dps >= enemy.burnDps || enemy.burnTimer <= 0) {
      enemy.burnDps = dps;
      enemy.burnTimer = Math.max(enemy.burnTimer, duration);
    }
  }

  _applyStun(enemy, duration) {
    if (enemy.immuneStun) return;
    let d = duration;
    if (this.hasBond('guishen')) d += 1.0;
    if (enemy.type === 'boss' || enemy.type === 'midboss') d *= 0.5;
    enemy.stunTimer = Math.max(enemy.stunTimer, d);
  }

  _applySlow(enemy, amount, duration) {
    if (enemy.bossId === 'caimao' && enemy.shield > 0) return;
    if (amount >= enemy.slowAmount || enemy.slowTimer <= 0) {
      enemy.slowAmount = amount;
      enemy.slowTimer = Math.max(enemy.slowTimer, duration);
    }
  }

  _knockback(enemy, distAmount) {
    if (enemy.immuneKnockback) return;
    enemy.dist = Math.max(0, enemy.dist - distAmount);
    const pos = sampleRoute(this.routeDatas[enemy.routeIdx], enemy.dist);
    enemy.x = pos.x;
    enemy.y = pos.y;
  }

  _onEnemyKilled(enemy, sourceKey, sourceGeneralId) {
    if (enemy.countedDead) return;
    enemy.countedDead = true;

    // Food reward
    let foodGain = Math.round(enemy.food * (1 + CONSTANTS.KILL_FOOD_WAVE_SCALE * (Math.min(this.wave, 8) - 1)));
    if (this.map.gimmick === 'wuchao' && !this.gimmick.wuchaoBurnt) {
      foodGain = Math.floor(foodGain / 2);
    }
    if (sourceGeneralId === 'liufeng') {
      foodGain += 1;
      this._emit('junior_proc', { generalId: 'liufeng', x: enemy.x, y: enemy.y });
    }
    this.food += foodGain;

    // Nobunaga kill stacks & Yoshihiro fear
    if (sourceGeneralId && sourceKey && this.unitStates[sourceKey]) {
      this.unitStates[sourceKey].kills = (this.unitStates[sourceKey].kills || 0) + 1;
    }
    if (sourceGeneralId === 'yoshihiro') {
      for (const other of this.enemies) {
        if (other.id !== enemy.id && other.hp > 0 && !other.defected && dist(enemy.x, enemy.y, other.x, other.y) <= 1.2) {
          this._knockback(other, 0.5);
          this._applySlow(other, 0.40, 1.2);
        }
      }
    }

    // EXP reward for Generals (not standalone troops)
    if (sourceGeneralId) {
      const formed = this.formedGenerals.find(f => f.generalId === sourceGeneralId);
      if (formed && formed.level < CONSTANTS.MAX_LEVEL) {
        const expObj = this.generalExp[sourceGeneralId] || { exp: 0, level: formed.level };
        expObj.exp += enemy.exp;
        while (expObj.level < CONSTANTS.MAX_LEVEL) {
          const need = CONSTANTS.EXP_TO_NEXT[expObj.level - 1];
          if (expObj.exp >= need) {
            expObj.exp -= need;
            expObj.level++;
            this._setGeneralLevel(sourceGeneralId, formed, expObj.level, expObj.level >= CONSTANTS.MAX_LEVEL);
            if (expObj.level >= CONSTANTS.MAX_LEVEL) {
              unlockAchievement(this.metaSave, 'max_tile');
            }
            this._emit('exp_levelup', { generalId: sourceGeneralId, cells: formed.cells, newLv: expObj.level });
          } else {
            break;
          }
        }
        this.generalExp[sourceGeneralId] = expObj;
      }
    }

    // Elite & Mid-Boss guaranteed Fine weapon drop (not in training mode)
    if (((enemy.type === 'elite' && enemy.role === 'elite') || enemy.type === 'midboss') && this.mode !== 'training') {
      const tpl = this.rng.pick(FINE_WEAPONS);
      const affix = this.rng.pick(FINE_AFFIXES);
      const res = addWeaponToInventory(this.metaSave, { templateId: tpl.id, quality: 'fine', affix: affix.id });
      if (res.weapon) this.droppedWeapons.push(res.weapon);
      this._emit('drop_weapon', { weapon: res.weapon });
    }

    if (enemy.type === 'boss' || enemy.type === 'midboss') {
      const bSpec = STORY_BOSSES[enemy.bossId] || BOSSES[enemy.bossId] || MID_BOSSES[enemy.bossId];
      this._emit('boss_defeat', {
        bossId: enemy.bossId,
        isMidBoss: enemy.type === 'midboss',
        defeatAnim: bSpec?.defeatAnim || (enemy.type === 'boss' ? 'fall' : 'retreat'),
        x: enemy.x,
        y: enemy.y,
      });
    }

    this._emit('enemy_die', { x: enemy.x, y: enemy.y, type: enemy.type, color: this.map.enemyColor });
  }

  // ---------- Ultimates (18 Main + Weakened Junior) ----------

  triggerUlt(formedKey) {
    const formed = this.formedGenerals.find(f => f.key === formedKey);
    if (!formed) return false;
    const gen = GENERAL_MAP[formed.generalId];
    const st = this.unitStates[formed.key];
    if (!st || st.ultCd > 0) return false;
    if (!gen.isMain && formed.level < CONSTANTS.MAX_LEVEL) return false;
    if (gen.id === 'ieyasu' && this.ieyasuUsedThisWave) return false;

    const stats = this._getUnitStats(formed);
    st.ultCd = stats.ultMaxCd;

    const isWeak = !gen.isMain;
    const dmgScale = isWeak ? CONSTANTS.JUNIOR_ULT_SCALE : 1.0;
    const durScale = isWeak ? CONSTANTS.JUNIOR_ULT_SCALE : 1.0;
    const baseGenId = gen.isMain ? gen.id : gen.pairId;
    const famed = !isWeak && stats.hasFamed;

    if (unlockAchievement(this.metaSave, 'first_ult')) {
      this.battleAchievements.push('first_ult');
    }

    this._executeUltEffect(baseGenId, formed, stats.atk * dmgScale, durScale, famed, isWeak);

    // Cross-era bond Danqi (Zhao Yun & Yukimura)
    if (this.hasBond('danqi') && (gen.id === 'zhaoyun' || gen.id === 'yukimura') && !this._inDanqiChain) {
      const partnerId = gen.id === 'zhaoyun' ? 'yukimura' : 'zhaoyun';
      const partner = this.formedGenerals.find(f => f.generalId === partnerId);
      if (partner) {
        this.pendingActions.push({
          timer: 0.5,
          fn: () => {
            this._inDanqiChain = true;
            const pStats = this._getUnitStats(partner);
            this._executeUltEffect(partnerId, partner, pStats.atk * 0.5, 1.0, pStats.hasFamed, false);
            this._inDanqiChain = false;
          },
        });
      }
    }

    this.saveProgress();
    return true;
  }

  _findDensestPoint(radius) {
    if (this.enemies.length === 0) return { x: 3.5, y: 5.0, enemy: null };
    let best = this.enemies[0];
    let bestCount = -1;
    for (const e of this.enemies) {
      if (e.defected || e.hp <= 0) continue;
      let count = 0;
      for (const o of this.enemies) {
        if (!o.defected && o.hp > 0 && dist(e.x, e.y, o.x, o.y) <= radius) count++;
      }
      if (count > bestCount) {
        bestCount = count;
        best = e;
      }
    }
    return { x: best.x, y: best.y, enemy: best };
  }

  _executeUltEffect(ultId, formed, atk, durScale, famed, isWeak) {
    const cx = formed.cells.reduce((s, p) => s + p[0] + 0.5, 0) / formed.cells.length;
    const cy = formed.cells.reduce((s, p) => s + p[1] + 0.5, 0) / formed.cells.length;

    const ewMult = (this.hasBond('east_west') && (ultId === 'yukimura' || ultId === 'tadakatsu')) ? 1.3 : 1.0;

    this._emit('ult_cast', {
      ultId, generalId: formed.generalId, isWeak, famed, x: cx, y: cy,
      color: GENERAL_MAP[formed.generalId].colors[0],
    });

    switch (ultId) {
      case 'liubei': {
        const dur = (famed ? 9 : 6) * durScale;
        this.liubeiUltTimer = Math.max(this.liubeiUltTimer, dur);
        if (famed) this.liubeiUltAtkBonus = Math.max(this.liubeiUltAtkBonus, 0.20);
        this._emit('ult_fx', { ultId: 'liubei', fromX: cx, fromY: cy, famed });
        break;
      }
      case 'guanyu': {
        const radius = famed ? 4.4 : 2.2;
        const center = this._findDensestPoint(radius);
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && dist(center.x, center.y, e.x, e.y) <= radius) {
            this._applyDamage(e, atk * 8, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          }
        }
        this._emit('ult_fx', { ultId: 'guanyu', fromX: cx, fromY: cy, x: center.x, y: center.y, radius, famed });
        break;
      }
      case 'zhangfei': {
        const radius = 3.0;
        const center = this._findDensestPoint(radius);
        const stunDur = (2 + (famed ? 1 : 0)) * durScale;
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && dist(center.x, center.y, e.x, e.y) <= radius) {
            this._applyStun(e, stunDur);
            this._applyDamage(e, atk * 2, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          }
        }
        this._emit('ult_fx', { ultId: 'zhangfei', fromX: cx, fromY: cy, x: center.x, y: center.y, radius, famed, shake: true });
        break;
      }
      case 'zhaoyun': {
        const passes = famed ? 2 : 1;
        for (let p = 0; p < passes; p++) {
          this.pendingActions.push({
            timer: p * 0.45,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0) {
                  // Out and back = 2 hits along the route
                  this._applyDamage(e, atk * 3, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                  if (e.hp > 0) {
                    this._applyDamage(e, atk * 3, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                  }
                }
              }
              this._emit('ult_fx', { ultId: 'zhaoyun', fromX: cx, fromY: cy, routes: this.map.routes, famed });
            },
          });
        }
        break;
      }
      case 'huangzhong': {
        const alive = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => b.hp - a.hp);
        const targets = alive.slice(0, famed ? 2 : 1);
        this.freezeTimer = 0.5;
        for (const t of targets) {
          this._applyDamage(t, atk * 15, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'huangzhong', fromX: cx, fromY: cy, toX: t.x, toY: t.y, famed });
        }
        break;
      }
      case 'zhugeliang': {
        const dps = atk * 1.5 * (famed ? 1.3 : 1.0);
        const dur = (famed ? 6 : 4) * durScale;
        for (const e of this.enemies) {
          if (!e.defected && e.hp > 0) this._applyBurn(e, dps, dur);
        }
        this._emit('ult_fx', { ultId: 'zhugeliang', fromX: cx, fromY: cy, dur, famed });
        break;
      }
      case 'machao': {
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0) {
            this._applyDamage(e, atk * 6, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            if (famed && e.hp > 0) this._knockback(e, 1.0);
          }
        }
        this._emit('ult_fx', { ultId: 'machao', fromX: cx, fromY: cy, routes: this.map.routes, famed });
        break;
      }
      case 'zhouyu': {
        const center = this._findDensestPoint(2.5);
        const e = center.enemy;
        const routeIdx = e ? e.routeIdx : 0;
        const centerDist = e ? e.dist : (this.routeDatas[0].totalLen * 0.5);
        const halfLen = (famed ? 7 : 5) / 2;
        const dur = (famed ? 7 : 5) * durScale;
        const kurouji = this.hasBond('kurouji') ? 1.5 : 1.0;
        this.fireZones.push({ routeIdx, centerDist, halfLen, remaining: dur, dps: atk * 2 * kurouji });
        this._emit('ult_fx', { ultId: 'zhouyu', fromX: cx, fromY: cy, toX: center.x, toY: center.y, dur, famed });
        break;
      }
      case 'simayi': {
        const dur = (famed ? 4.5 : 3.0) * durScale;
        for (const e of this.enemies) {
          if (e.defected || e.hp <= 0 || e.immuneRoot) continue;
          e.rootTimer = Math.max(e.rootTimer, dur);
          if (famed) {
            e.vulnTimer = Math.max(e.vulnTimer, dur);
            e.vulnPct = Math.max(e.vulnPct, 0.20);
          }
        }
        this._emit('ult_fx', { ultId: 'simayi', fromX: cx, fromY: cy, dur, famed });
        break;
      }
      case 'nobunaga': {
        const rounds = famed ? 4 : 3;
        for (let r = 0; r < rounds; r++) {
          this.pendingActions.push({
            timer: r * 0.45,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0) {
                  this._applyDamage(e, atk * 3, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              }
              this._emit('ult_fx', { ultId: 'nobunaga', fromX: cx, fromY: cy, round: r, famed });
            },
          });
        }
        break;
      }
      case 'shingen': {
        const mult = famed ? 1.4 : 1.0;
        const kb = famed ? 1.8 : 1.2;
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0) {
            this._applyDamage(e, atk * 5 * mult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            if (e.hp > 0) this._knockback(e, kb);
          }
        }
        if (this.hasBond('bingfa')) {
          this.shingenBingfaTimer = 5.0;
        }
        this._emit('ult_fx', { ultId: 'shingen', fromX: cx, fromY: cy, famed });
        break;
      }
      case 'kenshin': {
        const slashes = famed ? 7 : 5;
        const slowAmt = famed ? 0.50 : 0.30;
        const center = this._findDensestPoint(2.5);
        for (let s = 0; s < slashes; s++) {
          this.pendingActions.push({
            timer: s * 0.4,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0 && dist(center.x, center.y, e.x, e.y) <= 2.5) {
                  this._applySlow(e, slowAmt, 2.0 * durScale);
                  this._applyDamage(e, atk * 2, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              }
              this._emit('ult_fx', { ultId: 'kenshin', fromX: cx, fromY: cy, x: center.x, y: center.y, radius: 2.5, famed });
            },
          });
        }
        break;
      }
      case 'yukimura': {
        const alive = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => {
          if (a.type === 'boss' && b.type !== 'boss') return -1;
          if (b.type === 'boss' && a.type !== 'boss') return 1;
          return b.maxHp - a.maxHp;
        });
        const targets = alive.slice(0, famed ? 2 : 1);
        for (const t of targets) {
          this._applyDamage(t, atk * 12 * ewMult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'yukimura', fromX: cx, fromY: cy, toX: t.x, toY: t.y, famed });
        }
        break;
      }
      case 'masamune': {
        const hops = famed ? 9 : 6;
        const alive = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => {
          const rA = a.dist / (this.routeDatas[a.routeIdx]?.totalLen || 1);
          const rB = b.dist / (this.routeDatas[b.routeIdx]?.totalLen || 1);
          return rB - rA;
        });
        if (alive.length > 0) {
          const hitSet = new Set();
          let cur = alive[0];
          let dmg = atk * 5;
          const chainPoints = [{ x: cx, y: cy }];
          for (let h = 0; h < hops && cur; h++) {
            hitSet.add(cur.id);
            chainPoints.push({ x: cur.x, y: cur.y });
            this._applyDamage(cur, dmg, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            dmg *= 0.9;
            // Jump to nearest unhit within 2.5
            let nextE = null;
            let bestD = 2.5;
            for (const cand of this.enemies) {
              if (!cand.defected && cand.hp > 0 && !hitSet.has(cand.id)) {
                const d = dist(cur.x, cur.y, cand.x, cand.y);
                if (d <= bestD) { bestD = d; nextE = cand; }
              }
            }
            cur = nextE;
          }
          this._emit('ult_fx', { ultId: 'masamune', fromX: cx, fromY: cy, points: chainPoints, famed });
        }
        break;
      }
      case 'tadakatsu': {
        // Pick row or col with most enemies
        let bestIsRow = true;
        let bestIdx = 0;
        let bestCnt = -1;
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          const cnt = this.enemies.filter(e => !e.defected && e.hp > 0 && Math.floor(e.y) === r).length;
          if (cnt > bestCnt) { bestCnt = cnt; bestIsRow = true; bestIdx = r; }
        }
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          const cnt = this.enemies.filter(e => !e.defected && e.hp > 0 && Math.floor(e.x) === c).length;
          if (cnt > bestCnt) { bestCnt = cnt; bestIsRow = false; bestIdx = c; }
        }
        const execThresh = famed ? 0.25 : 0.15;
        const guishenThresh = this.hasBond('guishen') ? 0.20 : 0;
        for (const e of [...this.enemies]) {
          if (e.defected || e.hp <= 0) continue;
          const match = bestIsRow ? (Math.floor(e.y) === bestIdx) : (Math.floor(e.x) === bestIdx);
          if (match) {
            this._applyDamage(e, atk * 6 * ewMult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            if (e.hp > 0 && e.type !== 'boss') {
              const ratio = e.hp / e.maxHp;
              const shouldExec = ratio < execThresh || (guishenThresh > 0 && e.stunTimer > 0 && ratio < guishenThresh);
              if (shouldExec) {
                this._applyDamage(e, e.hp + 9999, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
              }
            }
          }
        }
        this._emit('ult_fx', { ultId: 'tadakatsu', fromX: cx, fromY: cy, isRow: bestIsRow, index: bestIdx, famed });
        break;
      }
      case 'hideyoshi': {
        const dur = (famed ? 6 : 4) * durScale;
        const wallDps = famed ? atk : 0;
        for (let rIdx = 0; rIdx < this.routeDatas.length; rIdx++) {
          const onRoute = this.enemies.filter(e => !e.defected && e.hp > 0 && e.routeIdx === rIdx);
          let wallDist = this.routeDatas[rIdx].totalLen * 0.7;
          if (onRoute.length > 0) {
            onRoute.sort((a, b) => b.dist - a.dist);
            wallDist = Math.min(this.routeDatas[rIdx].totalLen - 0.3, onRoute[0].dist + 0.6);
          }
          this.walls.push({ routeIdx: rIdx, dist: wallDist, remaining: dur, dps: wallDps, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'hideyoshi', fromX: cx, fromY: cy, dur, famed });
        break;
      }
      case 'ieyasu': {
        this.ieyasuUsedThisWave = true;
        this.ieyasuShieldCharges = famed ? 2 : 1;
        this._emit('ult_fx', { ultId: 'ieyasu', fromX: cx, fromY: cy, charges: this.ieyasuShieldCharges, famed });
        break;
      }
      case 'yoshihiro': {
        const lead = this.enemies.filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist)[0];
        if (lead) {
          const rIdx = lead.routeIdx;
          const targetDist = lead.dist;
          for (const e of this.enemies) {
            if (!e.defected && e.hp > 0 && e.routeIdx === rIdx && Math.abs(e.dist - targetDist) <= 2.5) {
              e.dist = targetDist;
              const pos = sampleRoute(this.routeDatas[rIdx], e.dist);
              e.x = pos.x;
              e.y = pos.y;
            }
          }
          const mult = famed ? 2 : 1;
          const px = lead.x;
          const py = lead.y;
          this._emit('ult_fx', { ultId: 'yoshihiro', fromX: cx, fromY: cy, phase: 'pull', x: px, y: py, famed });
          this.pendingActions.push({
            timer: 0.6,
            fn: () => {
              for (const e of [...this.enemies]) {
                if (!e.defected && e.hp > 0 && dist(px, py, e.x, e.y) <= 2.5) {
                  this._applyDamage(e, atk * 6 * mult, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              }
              this._emit('ult_fx', { ultId: 'yoshihiro', fromX: cx, fromY: cy, phase: 'fire', x: px, y: py, famed });
            },
          });
        }
        break;
      }
      case 'weiyan': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => a.dist - b.dist).slice(0, 3);
        for (const e of targets) {
          this._applyDamage(e, atk * 8, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'weiyan', fromX: cx, fromY: cy, targets: targets.map(t => ({ x: t.x, y: t.y })) });
        break;
      }
      case 'jiangwei': {
        const target = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist)[0];
        if (target) {
          for (let k = 0; k < 9; k++) {
            this.pendingActions.push({
              timer: k * 0.08,
              fn: () => {
                if (target.hp > 0 && !target.defected) {
                  this._applyDamage(target, atk * (1.2 + k * 0.25), { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
                }
              },
            });
          }
          this._emit('ult_fx', { ultId: 'jiangwei', fromX: cx, fromY: cy, toX: target.x, toY: target.y });
        }
        break;
      }
      case 'pangtong': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist).slice(0, 5);
        for (const e of targets) {
          e.chainTimer = 6.0;
          this._applyDamage(e, atk * 4, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'pangtong', fromX: cx, fromY: cy, targets: targets.map(t => ({ x: t.x, y: t.y })) });
        break;
      }
      case 'katsuie': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0 && dist(cx, cy, e.x, e.y) <= 3.5);
        for (const e of targets) {
          this._knockback(e, 1.5);
          this._applyDamage(e, atk * 6, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'katsuie', fromX: cx, fromY: cy });
        break;
      }
      case 'toshiie': {
        const target = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.maxHp - a.maxHp)[0];
        if (target) {
          this._applyDamage(target, atk * 10, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'toshiie', fromX: cx, fromY: cy, toX: target.x, toY: target.y });
        }
        break;
      }
      case 'nagahide': {
        this.food += 30;
        this.gimmick.fogCells = [];
        this._emit('ult_fx', { ultId: 'nagahide', fromX: cx, fromY: cy });
        break;
      }
      case 'zhangliao': {
        const targets = [...this.enemies].filter(e => !e.defected && e.hp > 0 && dist(cx, cy, e.x, e.y) <= 3.5);
        for (const e of targets) {
          this._knockback(e, 1.2);
          this._applyDamage(e, atk * 6, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
        }
        this._emit('ult_fx', { ultId: 'zhangliao', fromX: cx, fromY: cy });
        break;
      }
      case 'yoshitaka': {
        const lead = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.dist - a.dist)[0];
        if (lead) {
          for (const e of [...this.enemies]) {
            if (!e.defected && e.hp > 0 && dist(lead.x, lead.y, e.x, e.y) <= 2.2) {
              this._applyDamage(e, atk * 7, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
            }
          }
          this._emit('ult_fx', { ultId: 'yoshitaka', fromX: cx, fromY: cy, x: lead.x, y: lead.y });
        }
        break;
      }
      case 'kazumasu': {
        const target = [...this.enemies].filter(e => !e.defected && e.hp > 0).sort((a, b) => b.hp - a.hp)[0];
        if (target) {
          this._applyDamage(target, atk * 12, { isUlt: true, sourceKey: formed.key, sourceGeneralId: formed.generalId });
          this._emit('ult_fx', { ultId: 'kazumasu', fromX: cx, fromY: cy, toX: target.x, toY: target.y });
        }
        break;
      }
    }
  }

  _updateFireZones(dt) {
    const windActive = this._isWindActive();
    for (let i = this.fireZones.length - 1; i >= 0; i--) {
      const fz = this.fireZones[i];
      fz.remaining -= dt;
      for (const e of [...this.enemies]) {
        if (!e.defected && e.hp > 0 && e.routeIdx === fz.routeIdx && Math.abs(e.dist - fz.centerDist) <= fz.halfLen) {
          const mult = windActive ? 2.0 : 1.0;
          this._applyDamage(e, fz.dps * mult * dt, { isUlt: true });
        }
      }
      if (fz.remaining <= 0) this.fireZones.splice(i, 1);
    }
  }

  _updateWalls(dt) {
    for (let i = this.walls.length - 1; i >= 0; i--) {
      const w = this.walls[i];
      w.remaining -= dt;
      if (w.dps > 0) {
        for (const e of [...this.enemies]) {
          if (!e.defected && e.hp > 0 && e.routeIdx === w.routeIdx && Math.abs(e.dist - w.dist) < 0.35) {
            this._applyDamage(e, w.dps * dt, { isUlt: true, sourceKey: w.sourceKey, sourceGeneralId: w.sourceGeneralId });
          }
        }
      }
      if (w.remaining <= 0) this.walls.splice(i, 1);
    }
  }

  _updatePendingActions(dt) {
    for (let i = this.pendingActions.length - 1; i >= 0; i--) {
      const act = this.pendingActions[i];
      act.timer -= dt;
      if (act.timer <= 0) {
        this.pendingActions.splice(i, 1);
        act.fn();
      }
    }
  }

  // ---------- Enemy Movement, Status Ticks & Boss Skills ----------

  _updateEnemies(dt) {
    const windActive = this._isWindActive();
    const diff = CONSTANTS.DIFFICULTY[this.difficulty] || CONSTANTS.DIFFICULTY.normal;
    const waveScale = Math.pow(CONSTANTS.WAVE_HP_GROWTH || 1.14, this.wave - 1);

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.hp <= 0) {
        this.enemies.splice(i, 1);
        continue;
      }

      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

      // Burn DoT
      if (e.burnTimer > 0) {
        e.burnTimer = Math.max(0, e.burnTimer - dt);
        const mult = windActive ? 2.0 : 1.0;
        this._applyDamage(e, e.burnDps * mult * dt, { isDot: true });
        if (e.hp <= 0) {
          this.enemies.splice(i, 1);
          continue;
        }
        // Chibi SE wind burn spread
        if (windActive) {
          for (const other of this.enemies) {
            if (other.id !== e.id && !other.defected && other.hp > 0 && other.burnTimer <= 0 && dist(e.x, e.y, other.x, other.y) <= 1.1) {
              this._applyBurn(other, e.burnDps * 0.80, 2.5);
            }
          }
        }
      }

      if (e.vulnTimer > 0) e.vulnTimer = Math.max(0, e.vulnTimer - dt);
      if (e.slowTimer > 0) {
        e.slowTimer = Math.max(0, e.slowTimer - dt);
        if (e.slowTimer === 0) e.slowAmount = 0;
      }
      if (e.stunTimer > 0) {
        e.stunTimer = Math.max(0, e.stunTimer - dt);
        continue;
      }
      if (e.rootTimer > 0) {
        e.rootTimer = Math.max(0, e.rootTimer - dt);
        continue;
      }

      if (e.chainTimer > 0) e.chainTimer = Math.max(0, e.chainTimer - dt);
      if (e.stealthTimer > 0) e.stealthTimer = Math.max(0, e.stealthTimer - dt);
      if (e.selfHaltTimer > 0) {
        e.selfHaltTimer = Math.max(0, e.selfHaltTimer - dt);
        continue;
      }

      // Crossbow enemy: stun adjacent player tile for 1s when passing
      if (e.type === 'crossbow') {
        e.crossbowCd = Math.max(0, (e.crossbowCd || 0) - dt);
        if (e.crossbowCd <= 0) {
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              if (this.board[r][c] && dist(e.x, e.y, c + 0.5, r + 0.5) <= 1.25) {
                this.gimmick.fogCells.push({ c, r, remaining: 1.0, isCrossbowStun: true });
                e.crossbowCd = 3.0;
                break;
              }
            }
            if (e.crossbowCd > 0) break;
          }
        }
      }

      // Boss & Mid-Boss active skills
      if (e.isStoryBoss) {
        this._updateStoryBoss(e, dt);
      } else if (e.type === 'boss' || e.type === 'midboss') {
        this._updateBossSkills(e, dt);
      }

      // Movement speed
      let spd = e.baseSpeed;
      if (e.babaBuffTimer > 0) {
        e.babaBuffTimer = Math.max(0, e.babaBuffTimer - dt);
        if (e.babaBuffTimer === 0) e.dmgRed = 0;
      }
      if (e.sprintTimer > 0) {
        e.sprintTimer = Math.max(0, e.sprintTimer - dt);
        spd *= 1.8;
      }
      if (e.chargeTimer > 0) {
        e.chargeTimer = Math.max(0, e.chargeTimer - dt);
        spd = 2.5 * diff.speedMult;
      }
      if (e.slowTimer > 0) spd *= (1 - e.slowAmount);
      if (this.gimmick.wuchaoBurnt && !e.defected) spd *= 0.85;

      const rData = this.routeDatas[e.routeIdx];

      // Kobayakawa defection at 45% route
      if (e.role === 'kobayakawa' && !e.defected && e.dist >= rData.totalLen * 0.45) {
        e.defected = true;
        this._emit('kobayakawa_defect', { x: e.x, y: e.y });
      }

      if (e.defected) {
        e.dist -= spd * 1.4 * dt;
        const pos = sampleRoute(rData, e.dist);
        e.x = pos.x;
        e.y = pos.y;
        // Ram hostile enemies
        const ramDmg = 160 * waveScale * diff.hpMult;
        for (const other of [...this.enemies]) {
          if (!other.defected && other.hp > 0 && dist(e.x, e.y, other.x, other.y) <= 0.65) {
            this._applyDamage(other, ramDmg, { isUlt: true });
          }
        }
        if (e.dist <= 0) {
          this.enemies.splice(i, 1);
        }
        continue;
      }

      // Check Hideyoshi walls & Nagashino fences
      const nextDist = e.dist + spd * dt;
      const blockedByWall = this.walls.some(w => w.routeIdx === e.routeIdx && e.dist <= w.dist && nextDist >= w.dist - 0.25);
      if (blockedByWall) continue;

      const nextPos = sampleRoute(rData, nextDist);
      const cellC = Math.floor(nextPos.x);
      const cellR = Math.floor(nextPos.y);
      const fence = this.gimmick.fences.find(f => f.c === cellC && f.r === cellR);
      if (fence) {
        if ((e.chargeTimer > 0 && e.bossId === 'katsuyori') || e.bossId === 'baba') {
          // Katsuyori & Baba smash fences
          this.gimmick.fences = this.gimmick.fences.filter(f => f !== fence);
          this._emit('fence_smash', { c: fence.c, r: fence.r });
        } else {
          const drain = (e.type === 'boss' || e.type === 'midboss') ? 8 : (e.type === 'elite' || e.role === 'guard' ? 5 : (e.type === 'cav' ? 2 : 1));
          fence.hp -= drain * dt;
          if (fence.hp <= 0) {
            this.gimmick.fences = this.gimmick.fences.filter(f => f !== fence);
            this._emit('fence_smash', { c: fence.c, r: fence.r });
          }
          continue;
        }
      }

      e.dist = nextDist;
      e.x = nextPos.x;
      e.y = nextPos.y;

      // Reached HQ (Z)
      if (e.dist >= rData.totalLen) {
        this._onEnemyLeak(e);
        this.enemies.splice(i, 1);
      }
    }
  }

  _updateBossSkills(boss, dt) {
    if (boss.bossId === 'zhangjiao') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 5) {
        boss.skillTimer -= 5;
        for (let k = 0; k < 4; k++) {
          this._spawnEnemy({ type: 'zoku', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.5, role: 'summon' });
        }
      }
      boss.skill2Timer += dt;
      if (boss.skill2Timer >= 6) {
        boss.skill2Timer -= 6;
        const occ = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occ.push({ c, r });
          }
        }
        if (occ.length > 0) {
          const pick = this.rng.pick(occ);
          this.pendingLightning.push({ c: pick.c, r: pick.r, timer: 1.2, stunDur: 5.0 });
          this._emit('lightning_warn', { c: pick.c, r: pick.r });
        }
      }
    } else if (boss.bossId === 'katsuyori') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 7 && !this.pendingCharge && !(boss.chargeTimer > 0)) {
        boss.skillTimer -= 7;
        this.pendingCharge = { bossEnemyId: boss.id, timer: 1.0 };
        this._emit('charge_warn', { bossId: boss.id, x: boss.x, y: boss.y });
      }
    } else if (boss.bossId === 'mitsunari') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 9 && !this.pendingGlobalShield) {
        boss.skillTimer -= 9;
        this.pendingGlobalShield = { timer: 1.0 };
        this._emit('global_shield_warn', {});
      }
      } else if (boss.bossId === 'zhangbao_boss') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 6) {
        boss.skillTimer -= 6;
        for (let k = 0; k < 2; k++) {
          this._spawnEnemy({ type: 'zoku', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.45, role: 'summon' });
        }
        const occ = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occ.push({ c, r });
          }
        }
        if (occ.length > 0) {
          const pick = this.rng.pick(occ);
          this.gimmick.fogCells.push({ c: pick.c, r: pick.r, remaining: 4 });
        }
      }
    } else if (boss.bossId === 'zhanghe') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 7) {
        boss.skillTimer -= 7;
        boss.sprintTimer = 1.5;
      }
    } else if (boss.bossId === 'asahina') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 8) {
        boss.skillTimer -= 8;
        boss.block += 5;
      }
    } else if (boss.bossId === 'otani') {
      boss.skillTimer += dt;
      if (boss.skillTimer >= 7) {
        boss.skillTimer -= 7;
        for (const other of this.enemies) {
          if (!other.defected && other.hp > 0 && dist(boss.x, boss.y, other.x, other.y) <= 2.5) {
            other.burnTimer = 0;
            other.burnDps = 0;
            other.block += 3;
          }
        }
      }
    } else if (MID_BOSSES[boss.bossId]?.isWave5) {
      const mSpec = MID_BOSSES[boss.bossId];
      boss.skillTimer += dt;
      const params = { type: 'zoku', count: 2, ratio: 0.15, dist: 1.5, duration: 1.8 };
      if (!boss.skillWarned && boss.skillTimer >= 6.5) {
        boss.skillWarned = true;
        const cells = this._pickTelegraphCells(mSpec.skill, params, boss);
        this._emit('boss_skill_warn', { bossId: boss.bossId, x: boss.x, y: boss.y, duration: 1.5, cells });
      }
      if (boss.skillTimer >= 8.0) {
        boss.skillTimer -= 8.0;
        boss.skillWarned = false;
        this._executeBossSkill({ bossEnemyId: boss.id, skill: mSpec.skill, params });
      }
    } else if (boss.bossId === 'lubu') {
      if (boss.bossForm >= 3) {
        boss.skillTimer += dt;
        if (boss.skillTimer >= 6) {
          boss.skillTimer -= 6;
          const occ = [];
          for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
            for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
              if (this.board[r][c]) occ.push({ c, r });
            }
          }
          for (let k = 0; k < 2 && occ.length > 0; k++) {
            const idx = Math.floor(this.rng.next() * occ.length);
            const pick = occ.splice(idx, 1)[0];
            this.pendingLightning.push({ c: pick.c, r: pick.r, timer: 1.0, stunDur: 3.0 });
          }
        }
      }
      if (boss.bossForm >= 4) {
        boss.skill2Timer += dt;
        if (boss.skill2Timer >= 5) {
          boss.skill2Timer -= 5;
          for (let k = 0; k < 4; k++) {
            this._spawnEnemy({ type: 'cav', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.6, role: 'summon' });
          }
        }
      }
    }
  }

  _updateStoryBoss(boss, dt) {
    const bSpec = STORY_BOSSES[boss.bossId];
    if (!bSpec || !this.storyState) return;
    if (bSpec.retreatAtHpPct && boss.hp <= boss.maxHp * bSpec.retreatAtHpPct) {
      boss.hp = 0;
      boss.countedDead = true;
      this.enemies = this.enemies.filter(e => e.id !== boss.id);
      this._emit('boss_retreat', { bossId: boss.bossId, x: boss.x, y: boss.y });
      return;
    }

    const hpRatio = boss.hp / Math.max(1, boss.maxHp);
    let nextIdx = boss.bossPhaseIdx || 0;
    for (let i = bSpec.phases.length - 1; i >= 0; i--) {
      if (hpRatio <= bSpec.phases[i].hpPct && i > nextIdx) {
        nextIdx = i;
        break;
      }
    }
    if (nextIdx !== (boss.bossPhaseIdx || 0)) {
      boss.bossPhaseIdx = nextIdx;
      boss.skillTimer = 0;
      this.storyState.bossPauseTimer = 1.0;
      const ph = bSpec.phases[nextIdx];
      this._emit('boss_phase_quote', { bossId: boss.bossId, lineKey: ph.lineKey || 'half' });
      if (ph.skill === 'dmg_reduction') {
        boss.dmgRed = ph.params?.dmgRed || 0.3;
        if (ph.params?.speedBonus) boss.baseSpeed *= (1 + ph.params.speedBonus);
      }
      return;
    }

    const phase = bSpec.phases[boss.bossPhaseIdx || 0];
    if (!phase) return;
    if (phase.skill === 'dmg_reduction') {
      if (phase.params?.bypassBond && this.hasBond(phase.params.bypassBond)) {
        boss.dmgRed = 0;
      } else {
        boss.dmgRed = phase.params?.dmgRed || 0;
      }
      return;
    }

    boss.skillTimer = (boss.skillTimer || 0) + dt;
    if (boss.skillTimer >= phase.cd) {
      boss.skillTimer = 0;
      const tg = {
        id: this.nextEnemyUid++,
        bossEnemyId: boss.id,
        bossId: boss.bossId,
        skill: phase.skill,
        params: phase.params || {},
        x: boss.x,
        y: boss.y,
        cells: this._pickTelegraphCells(phase.skill, phase.params, boss),
        remaining: phase.warnSec || 1.5,
        maxTime: phase.warnSec || 1.5,
      };
      this.storyState.telegraphs.push(tg);
      this._emit('telegraph_spawn', tg);
    }
  }

  _pickTelegraphCells(skill, params, boss) {
    const occ = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (this.board[r][c]) occ.push({ c, r, d: dist(boss.x, boss.y, c + 0.5, r + 0.5) });
      }
    }
    if (skill === 'stun_nearest' || skill === 'slow_aura') {
      return occ.sort((a, b) => a.d - b.d).slice(0, params?.count || 2).map(p => [p.c, p.r]);
    }
    if (skill === 'stun_aura') {
      return occ.filter(p => p.d <= (params?.radius || 2)).map(p => [p.c, p.r]);
    }
    if (skill === 'stun_random' || skill === 'ignite_tiles' || skill === 'pitfall_trap') {
      const cnt = params?.count || 2;
      const out = [];
      const copy = [...occ];
      for (let i = 0; i < cnt && copy.length > 0; i++) {
        const idx = Math.floor(this.rng.next() * copy.length);
        const p = copy.splice(idx, 1)[0];
        out.push([p.c, p.r]);
      }
      return out;
    }
    return [];
  }

  _executeBossSkill(tg) {
    const boss = this.enemies.find(e => e.id === tg.bossEnemyId && e.hp > 0);
    if (!boss) return;
    const p = tg.params || {};
    switch (tg.skill) {
      case 'summon': {
        const cnt = p.count || 3;
        for (let k = 0; k < cnt; k++) {
          this._spawnEnemy({ type: p.type || 'zoku', routeIdx: boss.routeIdx, startDist: Math.max(0, boss.dist - 0.3 * k), hpMult: 0.5, role: 'summon' });
        }
        break;
      }
      case 'stun_random':
      case 'stun_nearest':
      case 'stun_aura':
      case 'slow_aura':
      case 'pitfall_trap': {
        const dur = p.duration || 2.5;
        for (const [c, r] of (tg.cells || [])) {
          if (this.board[r]?.[c]) this.gimmick.fogCells.push({ c, r, remaining: dur, isLightning: true });
        }
        break;
      }
      case 'stun_strongest':
      case 'root_all': {
        const occ = [];
        for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
          for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
            if (this.board[r][c]) occ.push({ c, r });
          }
        }
        const take = tg.skill === 'root_all' ? occ : occ.slice(0, 1);
        for (const cell of take) {
          this.gimmick.fogCells.push({ c: cell.c, r: cell.r, remaining: p.duration || 2, isLightning: true });
        }
        break;
      }
      case 'dash_forward':
      case 'dash_stun': {
        const rData = this.routeDatas[boss.routeIdx];
        if (rData) {
          boss.dist = Math.min(rData.totalLen - 0.5, boss.dist + (p.dist || 2));
          const pos = sampleRoute(rData, boss.dist);
          boss.x = pos.x;
          boss.y = pos.y;
        }
        break;
      }
      case 'speed_burst':
        boss.sprintTimer = p.duration || 3;
        break;
      case 'speed_aura':
        for (const other of this.enemies) {
          if (!other.defected && dist(boss.x, boss.y, other.x, other.y) <= 2.5) {
            other.sprintTimer = p.duration || 3;
          }
        }
        break;
      case 'shield_self':
        boss.shield += Math.round(boss.maxHp * (p.ratio || 0.1));
        boss.maxShield = Math.max(boss.maxShield, boss.shield);
        break;
      case 'stealth':
        boss.stealthTimer = p.duration || 3;
        if (p.healPct && !this.storyState?.stopEnemyHeal) {
          boss.hp = Math.min(boss.maxHp, boss.hp + Math.round(boss.maxHp * p.healPct));
        }
        break;
      case 'heal_channel':
        boss.selfHaltTimer = p.duration || 3;
        if (!this.storyState?.stopEnemyHeal) {
          boss.hp = Math.min(boss.maxHp, boss.hp + Math.round(boss.maxHp * (p.healPct || 0.08)));
        }
        if (p.vulnBonus) {
          boss.vulnPct = p.vulnBonus;
          boss.vulnTimer = p.duration || 3;
        }
        break;
      case 'self_halt':
        boss.selfHaltTimer = p.duration || 4;
        break;
      case 'ignite_tiles':
        for (const [c, r] of (tg.cells || [])) {
          if (this.board[r]?.[c]) this.gimmick.fogCells.push({ c, r, remaining: 4, isLightning: true });
        }
        break;
      case 'switch_route':
        if (this.routeDatas.length > 1) {
          boss.routeIdx = (boss.routeIdx + 1) % this.routeDatas.length;
        }
        break;
      case 'knockback_self':
        if (!p.reqGeneral || this.hasGeneralOnBoard(p.reqGeneral)) {
          boss.dist = Math.max(0, boss.dist - (p.dist || 4));
        }
        break;
      case 'cleanse_speed':
        boss.slowTimer = 0;
        boss.stunTimer = 0;
        boss.burnTimer = 0;
        boss.baseSpeed *= (1 + (p.bonus || 0.2));
        break;
    }
  }

  _onEnemyLeak(enemy) {
    if (this.mode === 'training') {
      this._emit('leak_blocked', { reason: 'training' });
      return;
    }

    // Ieyasu shield blocks 1 (or 2 with famed)
    if (this.ieyasuShieldCharges > 0) {
      this.ieyasuShieldCharges--;
      this._emit('leak_blocked', { reason: 'ieyasu' });
      return;
    }

    // Shingen "Mountain" blocks first leak of wave
    if (this.hasGeneralOnBoard('shingen') && this._getShingenElements().mountain && !this.shingenMountainUsed) {
      this.shingenMountainUsed = true;
      this._emit('leak_blocked', { reason: 'shingen' });
      return;
    }

    let nextHp = this.hp - enemy.leakDmg;
    // Sacrifice rear bond: survive first lethal hit at 1 HP
    if (nextHp <= 0 && this.hasBond('sacrifice_rear') && !this.sacrificeUsed) {
      this.sacrificeUsed = true;
      nextHp = 1;
    }

    this.hp = Math.max(0, nextHp);
    this.tookDamage = true;
    this._emit('hq_damage', { hp: this.hp, maxHp: this.maxHp });

    if (this.hp <= 0) {
      this._finishBattle('lose');
    }
  }

  // ---------- Wave Clear, Kits, Settlement ----------

  _onWaveClear() {
    // End of wave food & general wave survival counts
    let waveFood = this.wave <= 6
      ? CONSTANTS.WAVE_END_FOOD_BASE + CONSTANTS.WAVE_END_FOOD_PER_WAVE * this.wave
      : (this.wave <= 9 ? 80 : 75);
    if (this.mode === 'story' && this.storyState) {
      waveFood = Math.round(waveFood * (this.storyState.foodProdMult || 1));
      if (this.storyState.foodHalveWaves > 0) {
        waveFood = Math.floor(waveFood / 2);
        this.storyState.foodHalveWaves--;
      }
      if (this.chapter?.mechanics?.foodDrainPerWave) {
        this.food = Math.max(0, this.food - this.chapter.mechanics.foodDrainPerWave);
      }
      if (this.storyState.pangtongReboundWave && this.wave === this.storyState.pangtongReboundWave) {
        this.storyState.globalAtkMod += 0.45;
      }
      if (this.storyState.huangzhongExpireWave && this.wave === this.storyState.huangzhongExpireWave) {
        this.storyState.generalAtkBonus.huangzhong = 0;
      }
    }
    this.food += waveFood;
    if (this.hasGeneralOnBoard('hideyoshi')) {
      const hyWeapon = getGeneralEquippedWeapon(this.metaSave, 'hideyoshi');
      const hyStats = getWeaponStats(hyWeapon, 'hideyoshi');
      this.food += CONSTANTS.HIDEYOSHI_WAVE_FOOD + (hyStats.waveFoodBonus || 0);
    }

    for (const f of this.formedGenerals) {
      if (this.unitStates[f.key]) {
        this.unitStates[f.key].wavesSurvived = (this.unitStates[f.key].wavesSurvived || 0) + 1;
      }
    }

    // Grant 1 free hoe every 3 waves if untilled land remains
    if (this.mode !== 'training' && this.wave % CONSTANTS.HOE_WAVE_INTERVAL === 0 && this.hasUntilledLand()) {
      this.hoes += 1;
      this._emit('hoe_reward', { wave: this.wave, hoes: this.hoes });
    }

    // Clear Nagashino fences
    if (this.map.gimmick === 'fence') {
      this.gimmick.fences = [];
      this.gimmick.fencesRemaining = this.map.maxFences;
    }
    this.fireZones = [];
    this.walls = [];
    this.pendingLightning = [];
    this.pendingGlobalShield = null;
    this.pendingCharge = null;
    this.gimmick.fogCells = [];

    // 30% iron weapon drop (campaign/endless)
    if (this.mode !== 'training' && this.rng.next() < CONSTANTS.WAVE_IRON_DROP_CHANCE) {
      const tpl = this.rng.pick(IRON_WEAPONS);
      const res = addWeaponToInventory(this.metaSave, { templateId: tpl.id, quality: 'iron' });
      if (res.weapon) this.droppedWeapons.push(res.weapon);
      this._emit('drop_weapon', { weapon: res.weapon });
    }

    // Endless boss fragment reward every 10 waves
    if (this.mode === 'endless' && this.wave % 10 === 0) {
      this._grantFragments(5);
    }

    // Training mode stays on selected wave and loops back to prep
    if (this.mode === 'training') {
      this.phase = 'prep';
      this.prepTimer = 9999;
      this._emit('wave_clear', { wave: this.wave });
      this.saveProgress();
      return;
    }

    // Campaign win check on wave 20
    if (this.mode === 'campaign' && this.wave >= CONSTANTS.MAX_WAVES) {
      this._finishBattle('win');
      return;
    }

    // Story mode win check on maxWaves
    if (this.mode === 'story' && this.wave >= this.maxWaves) {
      if (this.storyState?.siegeGate?.active && !this.storyState.siegeGate.destroyed) {
        this.storyState.siegeGate.hp = 0;
        this.storyState.siegeGate.destroyed = true;
      }
      this._finishBattle('win');
      return;
    }

    // Endless achievements check
    if (this.mode === 'endless') {
      const curBest = this.metaSave.endlessBest[this.mapId] || 0;
      if (this.wave > curBest) this.metaSave.endlessBest[this.mapId] = this.wave;
      if (this.wave >= 20 && unlockAchievement(this.metaSave, 'endless_20')) this.battleAchievements.push('endless_20');
      if (this.wave >= 40 && unlockAchievement(this.metaSave, 'endless_40')) this.battleAchievements.push('endless_40');
    }

    this.wave++;
    this._emit('wave_clear', { wave: this.wave - 1 });

    // Kit selection every 4 waves (after waves 4, 8, 12, 16)
    if ((this.wave - 1) % 4 === 0) {
      const available = KITS.filter(k => !(k.id === 'pick' && this.isBenchFull()) && !(this.mode === 'story' && k.id === 'seek'));
      const pool = [...available];
      const picks = [];
      for (let i = 0; i < 3 && pool.length > 0; i++) {
        const idx = Math.floor(this.rng.next() * pool.length);
        picks.push(pool.splice(idx, 1)[0].id);
      }
      this.pendingKitChoices = picks;
      this.phase = 'kit';
      this._emit('kit_offer', { choices: picks });
      this.saveProgress();
      return;
    }

    this.phase = 'prep';
    this.prepTimer = CONSTANTS.PREP_NEXT_WAVE;
    this.saveProgress();
  }

  selectKit(kitId) {
    if (this.phase !== 'kit' || !this.pendingKitChoices?.includes(kitId)) return false;

    if (kitId === 'pick') {
      if (this.isBenchFull()) return false;
      this.pickingCharModal = true;
      this._emit('kit_pick_char', {});
      this.saveProgress();
      return true;
    }

    this._applyKit(kitId);
    this.pendingKitChoices = null;
    this.phase = 'prep';
    this.prepTimer = CONSTANTS.PREP_NEXT_WAVE;
    this._emit('kit_chosen', { kitId });
    this.saveProgress();
    return true;
  }

  getFormationPickableChars() {
    const set = new Set();
    for (const gid of this.formationGroups) {
      const grp = GROUP_MAP[gid];
      if (grp) {
        GENERAL_MAP[grp.mainId].glyphs.forEach(c => set.add(c));
        GENERAL_MAP[grp.juniorId].glyphs.forEach(c => set.add(c));
      }
    }
    return Array.from(set);
  }

  confirmPickChar(char) {
    if (!this.pickingCharModal || this.isBenchFull()) return false;
    const emptyIdx = this.bench.findIndex(s => s === null);
    this.bench[emptyIdx] = this._makeTile(char, 'name', null, 1, false);
    this.pickingCharModal = false;
    this.pendingKitChoices = null;
    this.phase = 'prep';
    this.prepTimer = CONSTANTS.PREP_NEXT_WAVE;
    this._emit('kit_chosen', { kitId: 'pick', char });
    this.saveProgress();
    return true;
  }

  _applyKit(kitId) {
    switch (kitId) {
      case 'fire': this.kits.nextWaveFire = true; break;
      case 'discount': this.kits.discountStacks++; break;
      case 'food': this.food += 60; break;
      case 'drum': this.kits.drumStacks++; break;
      case 'wall': this.maxHp++; this.hp++; break;
      case 'seek': this.kits.seekCharges += 3; break;
      case 'whetstone': this.kits.whetstoneStacks++; break;
      case 'ambush': this.kits.nextBossAmbush = true; break;
      case 'gale': this.kits.galeStacks++; break;
    }
  }

  _grantFragments(amount) {
    const m = this.metaSave;
    let targetId = m.fragmentTarget;
    if (!targetId || m.ownedFamed.includes(targetId)) {
      // Pick unowned famed weapon from current map
      const unowned = (this.map.famedIds || []).filter(fid => !m.ownedFamed.includes(fid));
      if (unowned.length > 0) {
        targetId = this.rng.pick(unowned);
      } else {
        // Fallback: all famed from this map owned -> convert to iron
        const ironGain = amount;
        m.iron += ironGain;
        return { famedId: null, amount: 0, ironGain };
      }
    }
    m.fragments[targetId] = (m.fragments[targetId] || 0) + amount;
    return { famedId: targetId, amount, ironGain: 0 };
  }

  _finishBattle(result) {
    this.phase = 'ended';
    this.result = result;
    clearBattleSave();

    const summary = {
      result,
      stars: 0,
      droppedWeapons: this.droppedWeapons,
      fragments: null,
      unlockedGroups: [],
      unlockedSkin: null,
      firstClearFamedOptions: null,
      achievements: [...this.battleAchievements],
    };

    if (result === 'win' && this.mode === 'campaign') {
      // Star rating (Section 7.2)
      const lost = this.maxHp - this.hp;
      const stars = lost <= 0 ? 3 : (lost === 1 ? 2 : 1);
      summary.stars = stars;

      const prevProg = this.metaSave.mapProgress[this.mapId] || { cleared: false, bestDiff: null, bestStars: 0, firstClearFamedClaimed: false };
      const diffRank = { normal: 1, hard: 2, shura: 3 };
      const bestDiff = (!prevProg.bestDiff || diffRank[this.difficulty] > diffRank[prevProg.bestDiff])
        ? this.difficulty
        : prevProg.bestDiff;

      const isFirstClear = !prevProg.cleared;
      this.metaSave.mapProgress[this.mapId] = {
        cleared: true,
        bestDiff,
        bestStars: Math.max(prevProg.bestStars || 0, stars),
        firstClearFamedClaimed: prevProg.firstClearFamedClaimed || false,
      };

      // Unlock generals on first clear
      if (isFirstClear && this.map.unlockGroups) {
        for (const gid of this.map.unlockGroups) {
          if (!this.metaSave.unlockedGroups.includes(gid)) {
            this.metaSave.unlockedGroups.push(gid);
            summary.unlockedGroups.push(gid);
          }
        }
      }

      // First clear famed weapon 3-choose-1 (Maps 1..6)
      if (!this.metaSave.mapProgress[this.mapId].firstClearFamedClaimed && this.map.famedIds?.length) {
        const unowned = this.map.famedIds.filter(fid => !this.metaSave.ownedFamed.includes(fid));
        if (unowned.length > 0) {
          summary.firstClearFamedOptions = unowned;
        } else {
          this.metaSave.mapProgress[this.mapId].firstClearFamedClaimed = true;
        }
      }

      // Boss fragments: (5..8) * diffMult
      const fragBase = this.rng.int(CONSTANTS.MIN_FRAG_DROP, CONSTANTS.MAX_FRAG_DROP);
      const fragMult = CONSTANTS.DIFFICULTY[this.difficulty]?.fragMult || 1;
      summary.fragments = this._grantFragments(fragBase * fragMult);

      // Skin unlock on Hard or Shura
      if (this.difficulty === 'hard' || this.difficulty === 'shura') {
        const skinId = this.mapId.split('_')[1];
        if (skinId && !this.metaSave.unlockedSkins.includes(skinId)) {
          this.metaSave.unlockedSkins.push(skinId);
          summary.unlockedSkin = skinId;
          if (unlockAchievement(this.metaSave, 'first_skin')) summary.achievements.push('first_skin');
        }
      }

      // Achievements
      const clearAchMap = {
        '01_kokin': 'clear_01',
        '02_kanto': 'clear_02',
        '03_sekiheki': 'clear_03',
        '04_okehazama': 'clear_04',
        '05_nagashino': 'clear_05',
        '06_sekigahara': 'clear_06',
        '07_ranse': 'clear_07',
      };
      const cAch = clearAchMap[this.mapId];
      if (cAch && unlockAchievement(this.metaSave, cAch)) summary.achievements.push(cAch);
      if (this.difficulty === 'hard' && unlockAchievement(this.metaSave, 'clear_hard')) summary.achievements.push('clear_hard');
      if (this.difficulty === 'shura' && unlockAchievement(this.metaSave, 'clear_shura')) summary.achievements.push('clear_shura');
      if (stars === 3 && unlockAchievement(this.metaSave, 'no_damage_clear')) summary.achievements.push('no_damage_clear');

      const mainIds = ['01_kokin', '02_kanto', '03_sekiheki', '04_okehazama', '05_nagashino', '06_sekigahara'];
      if (mainIds.every(id => (this.metaSave.mapProgress[id]?.bestStars || 0) >= 3)) {
        if (unlockAchievement(this.metaSave, 'perfect_campaign')) summary.achievements.push('perfect_campaign');
      }
    } else if (result === 'win' && this.mode === 'story' && this.chapterId) {
      const lost = this.maxHp - this.hp;
      const stars = lost <= 0 ? 3 : (lost === 1 ? 2 : 1);
      summary.stars = stars;
      let isIfEnding = false;
      if (this.chapterId === 'shu_16' && this.storyState?.sevenStarLamp?.weiyanBlocked && this.hp >= this.maxHp) {
        isIfEnding = true;
      } else if (this.chapterId === 'oda_16' && (this.storyState?.escapePath?.segments || 0) >= 8 && this.hp >= this.maxHp) {
        isIfEnding = true;
      }
      summary.isIfEnding = isIfEnding;
      summary.storyClear = recordStoryClear(this.metaSave, this.chapterId, stars, isIfEnding);
    } else if (result === 'lose' && this.mode === 'endless') {
      const curBest = this.metaSave.endlessBest[this.mapId] || 0;
      if (this.wave > curBest) this.metaSave.endlessBest[this.mapId] = this.wave;
    }

    writeSave(this.metaSave);
    this._emit('battle_end', summary);
    return summary;
  }

  claimFirstClearFamed(famedId) {
    const prog = this.metaSave.mapProgress[this.mapId];
    if (!prog || prog.firstClearFamedClaimed) return false;
    prog.firstClearFamedClaimed = true;
    addWeaponToInventory(this.metaSave, { templateId: famedId, quality: 'famed' });
    writeSave(this.metaSave);
    return true;
  }
}


// === src/render/mapRenderer.js ===
function renderMapAndGrid(ctx, engine, layout, uiState) {
  const { cellSize, offsetX, offsetY, width, height } = layout;
  const map = engine.map;
  const time = engine.battleTime;
  const clearGrid = engine.metaSave.settings.grid === 'clear';

  // 1. Painted Sumi-e x Ukiyo-e battlefield backdrop (with fallback fill)
  ctx.save();
  ctx.fillStyle = map.groundColor || '#EFE4CC';
  ctx.fillRect(0, 0, width, height);

  const bgImg = getMapArt(map.id);
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    const imgRatio = bgImg.naturalWidth / bgImg.naturalHeight;
    const cvsRatio = width / height;
    let dw = width, dh = height, dx = 0, dy = 0;
    if (cvsRatio > imgRatio) {
      dh = width / imgRatio;
      dy = (height - dh) / 2;
    } else {
      dw = height * imgRatio;
      dx = (width - dw) / 2;
    }
    ctx.drawImage(bgImg, dx, dy, dw, dh);
    // Soft parchment glaze so tiles & ink lines pop cleanly
    ctx.fillStyle = 'rgba(239, 228, 204, 0.16)';
    ctx.fillRect(0, 0, width, height);
  }

  // 2. Cells (Water, Road, Obstacles, Wuchao, S, Z)
  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      const ch = map.grid[r][c];
      const x = offsetX + c * cellSize;
      const y = offsetY + r * cellSize;

      if (ch === '~') {
        // Chibi river waves
        ctx.fillStyle = 'rgba(36, 64, 110, 0.62)';
        ctx.fillRect(x, y, cellSize, cellSize);
        ctx.strokeStyle = 'rgba(244, 241, 232, 0.30)';
        ctx.lineWidth = 1.4;
        for (let w = 0; w < 3; w++) {
          const wy = y + 10 + w * 14;
          const shift = Math.sin(time * 1.8 + w + c) * 4;
          ctx.beginPath();
          ctx.arc(x + cellSize * 0.3 + shift, wy, 7, 0.1 * Math.PI, 0.9 * Math.PI);
          ctx.arc(x + cellSize * 0.7 + shift, wy, 7, 0.1 * Math.PI, 0.9 * Math.PI);
          ctx.stroke();
        }
      } else if (ch === '#' || ch === 'S' || ch === 'Z') {
        // Cool slate-stone flagstone highway (or dark timber pontoon deck on Chibi) for high contrast
        const isChibi = map.id === '03_sekiheki';
        ctx.save();
        ctx.fillStyle = isChibi ? 'rgba(72, 54, 38, 0.88)' : 'rgba(58, 63, 70, 0.86)';
        ctx.fillRect(x, y, cellSize, cellSize);

        // Staggered flagstone / wooden deck seams
        if (isChibi) {
          ctx.strokeStyle = 'rgba(20, 14, 10, 0.42)';
          ctx.lineWidth = 1.4;
          for (let k = 1; k <= 3; k++) {
            const py = y + (cellSize * k) / 4;
            ctx.beginPath();
            ctx.moveTo(x + 2, py);
            ctx.lineTo(x + cellSize - 2, py);
            ctx.stroke();
          }
        } else {
          ctx.strokeStyle = 'rgba(20, 22, 26, 0.34)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x, y + cellSize * 0.5);
          ctx.lineTo(x + cellSize, y + cellSize * 0.5);
          ctx.moveTo(x + cellSize * 0.5, y);
          ctx.lineTo(x + cellSize * 0.5, y + cellSize * 0.5);
          ctx.moveTo(x + cellSize * 0.25, y + cellSize * 0.5);
          ctx.lineTo(x + cellSize * 0.25, y + cellSize);
          ctx.moveTo(x + cellSize * 0.75, y + cellSize * 0.5);
          ctx.lineTo(x + cellSize * 0.75, y + cellSize);
          ctx.stroke();

          ctx.fillStyle = 'rgba(220, 224, 228, 0.16)';
          ctx.fillRect(x + 3, y + 3, cellSize * 0.4, 2.5);
          ctx.fillRect(x + cellSize * 0.35, y + cellSize * 0.5 + 3, cellSize * 0.32, 2.5);
        }

        // Crisp outer stone curbs along non-road neighbors so path silhouette pops cleanly
        const isRoadCell = (cc, rr) => {
          const v = map.grid[rr]?.[cc];
          return v === '#' || v === 'S' || v === 'Z';
        };
        const curbs = [
          { adj: !isRoadCell(c, r - 1), x1: x, y1: y + 1.2, x2: x + cellSize, y2: y + 1.2, ix: 0, iy: 2 },
          { adj: !isRoadCell(c, r + 1), x1: x, y1: y + cellSize - 1.2, x2: x + cellSize, y2: y + cellSize - 1.2, ix: 0, iy: -2 },
          { adj: !isRoadCell(c - 1, r), x1: x + 1.2, y1: y, x2: x + 1.2, y2: y + cellSize, ix: 2, iy: 0 },
          { adj: !isRoadCell(c + 1, r), x1: x + cellSize - 1.2, y1: y, x2: x + cellSize - 1.2, y2: y + cellSize, ix: -2, iy: 0 },
        ];
        for (const cb of curbs) {
          if (!cb.adj) continue;
          ctx.strokeStyle = '#181512';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cb.x1, cb.y1);
          ctx.lineTo(cb.x2, cb.y2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(235, 228, 212, 0.45)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cb.x1 + cb.ix, cb.y1 + cb.iy);
          ctx.lineTo(cb.x2 + cb.ix, cb.y2 + cb.iy);
          ctx.stroke();
        }
        ctx.restore();

        if (ch === 'S') _drawSpawnGate(ctx, x, y, cellSize, map.enemyColor);
        if (ch === 'Z') _drawHQ(ctx, x, y, cellSize, engine);
      } else if (ch === 'W') {
        // Guandu Wuchao granary
        _drawWuchao(ctx, x, y, cellSize, engine);
      } else if (ch === 'x') {
        // Decorative obstacle (rock/tree/cliff)
        _drawObstacle(ctx, x, y, cellSize, map, c, r);
      } else if (ch === '.') {
        if (engine.isCellReclaimed(c, r)) {
          // Reclaimed buildable cell: translucent warm glaze + crisp golden-ink L-brackets
          ctx.fillStyle = bgImg ? 'rgba(247, 239, 224, 0.22)' : 'rgba(247, 239, 224, 0.30)';
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

          const baseAlpha = clearGrid ? 0.90 : 0.78;
          ctx.strokeStyle = `rgba(201, 162, 39, ${baseAlpha})`;
          ctx.lineWidth = 1.6;
          ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);

          // Corner L-brackets in dark ink
          ctx.strokeStyle = `rgba(26, 23, 20, ${clearGrid ? 0.85 : 0.68})`;
          ctx.lineWidth = 2;
          const arm = Math.max(5, Math.round(cellSize * 0.16));
          const x0 = x + 2, y0 = y + 2, x1 = x + cellSize - 2, y1 = y + cellSize - 2;
          ctx.beginPath();
          ctx.moveTo(x0, y0 + arm); ctx.lineTo(x0, y0); ctx.lineTo(x0 + arm, y0);
          ctx.moveTo(x1 - arm, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + arm);
          ctx.moveTo(x0, y1 - arm); ctx.lineTo(x0, y1); ctx.lineTo(x0 + arm, y1);
          ctx.moveTo(x1 - arm, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1, y1 - arm);
          ctx.stroke();

          // Highlight valid placement cell when a bench tile is tap-selected
          if (uiState.selectedBenchIdx !== null && uiState.selectedBenchIdx !== undefined) {
            const selTile = engine.bench[uiState.selectedBenchIdx];
            if (selTile) {
              const dst = engine.board[r]?.[c];
              const formed = engine.getFormedAt(c, r);
              const isEmptyReclaimed = !dst;
              const canFeed = formed && selTile.kind === 'name' && GENERAL_MAP[formed.generalId]?.glyphs.includes(selTile.char);
              const canMerge = dst && !formed && dst.char === selTile.char && dst.level === selTile.level && dst.hasLevel && selTile.hasLevel && dst.level < CONSTANTS.MAX_LEVEL;
              if (isEmptyReclaimed || canFeed || canMerge) {
                const gp = 0.55 + 0.45 * Math.sin(time * 6.5);
                ctx.save();
                ctx.fillStyle = `rgba(231, 195, 90, ${0.22 * gp})`;
                ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
                ctx.strokeStyle = `rgba(231, 195, 90, ${0.95 * gp})`;
                ctx.lineWidth = 2.4;
                ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
                ctx.restore();
              }
            }
          }
        } else {
          // Untilled authentic farmland plot (grassy olive-earth, furrows, weeds & pebbles)
          ctx.save();
          ctx.fillStyle = 'rgba(104, 116, 70, 0.66)';
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

          // Earthen bund / ridge frame
          ctx.strokeStyle = '#4B5630';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 1.5, y + 1.5, cellSize - 3, cellSize - 3);
          ctx.strokeStyle = 'rgba(190, 200, 146, 0.40)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + 3, y + cellSize - 3);
          ctx.lineTo(x + 3, y + 3);
          ctx.lineTo(x + cellSize - 3, y + 3);
          ctx.stroke();

          // Horizontal soil furrows (垄沟)
          for (let f = 1; f <= 3; f++) {
            const fy = y + (cellSize * f) / 4;
            ctx.strokeStyle = 'rgba(84, 68, 42, 0.48)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(x + 5, fy);
            ctx.lineTo(x + cellSize - 5, fy);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(176, 168, 120, 0.35)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x + 5, fy + 1.8);
            ctx.lineTo(x + cellSize - 5, fy + 1.8);
            ctx.stroke();
          }

          // Wild rice stalks & weed tufts waiting to be cleared
          ctx.strokeStyle = '#4C6B34';
          ctx.lineWidth = 1.5;
          const gx1 = x + cellSize * 0.28, gy1 = y + cellSize * 0.76;
          ctx.beginPath();
          ctx.moveTo(gx1, gy1); ctx.lineTo(gx1 - 3, gy1 - 8);
          ctx.moveTo(gx1 + 2, gy1); ctx.lineTo(gx1 + 3, gy1 - 10);
          ctx.moveTo(gx1 + 4, gy1); ctx.lineTo(gx1 + 8, gy1 - 7);
          ctx.stroke();

          ctx.strokeStyle = '#6E8542';
          const gx2 = x + cellSize * 0.72, gy2 = y + cellSize * 0.34;
          ctx.beginPath();
          ctx.moveTo(gx2, gy2); ctx.lineTo(gx2 - 2, gy2 - 6);
          ctx.moveTo(gx2 + 2, gy2); ctx.lineTo(gx2 + 3, gy2 - 7);
          ctx.stroke();

          // Small field pebbles
          ctx.fillStyle = '#9E8F78';
          ctx.beginPath();
          ctx.ellipse(x + cellSize * 0.70, y + cellSize * 0.74, 3.2, 2, 0.2, 0, Math.PI * 2);
          ctx.ellipse(x + cellSize * 0.30, y + cellSize * 0.30, 2.2, 1.5, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Hoe target highlight
          if (uiState.placingHoe) {
            const hp = 0.6 + 0.4 * Math.sin(time * 7);
            ctx.save();
            ctx.strokeStyle = `rgba(231, 195, 90, ${hp})`;
            ctx.lineWidth = 2.4;
            ctx.setLineDash([4, 3]);
            ctx.strokeRect(x + 2.5, y + 2.5, cellSize - 5, cellSize - 5);
            ctx.fillStyle = `rgba(26, 20, 14, ${0.55 * hp})`;
            ctx.beginPath();
            ctx.arc(x + cellSize * 0.5, y + cellSize * 0.48, cellSize * 0.22, 0, Math.PI * 2);
            ctx.fill();
            // Vector hoe icon
            const hx = x + cellSize * 0.5;
            const hy = y + cellSize * 0.48;
            const hs = Math.max(10, cellSize * 0.26);
            ctx.strokeStyle = `rgba(255, 232, 140, ${0.95 * hp})`;
            ctx.fillStyle = `rgba(255, 232, 140, ${0.9 * hp})`;
            ctx.lineWidth = Math.max(1.6, hs * 0.16);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            // Handle
            ctx.beginPath();
            ctx.moveTo(hx - hs * 0.45, hy + hs * 0.45);
            ctx.lineTo(hx + hs * 0.35, hy - hs * 0.35);
            ctx.stroke();
            // Hoe blade
            ctx.beginPath();
            ctx.moveTo(hx + hs * 0.05, hy - hs * 0.5);
            ctx.lineTo(hx + hs * 0.55, hy);
            ctx.lineTo(hx + hs * 0.36, hy + hs * 0.12);
            ctx.lineTo(hx - hs * 0.05, hy - hs * 0.3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
        }
      }
    }
  }

  // 2.5 Flowing route direction chevrons (shows enemy march direction S -> Z)
  _drawRouteDirectionChevrons(ctx, map, offsetX, offsetY, cellSize, time);

  // 3. Nagashino fences & fence placement hints
  if (map.gimmick === 'fence') {
    if (uiState.placingFence) {
      for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          if (map.grid[r][c] === '#' && !engine.gimmick.fences.some(f => f.c === c && f.r === r)) {
            const x = offsetX + c * cellSize;
            const y = offsetY + r * cellSize;
            ctx.save();
            ctx.strokeStyle = '#C9A227';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 3]);
            ctx.strokeRect(x + 3, y + 3, cellSize - 6, cellSize - 6);
            ctx.restore();
          }
        }
      }
    }
    for (const fence of engine.gimmick.fences) {
      _drawFence(ctx, offsetX + fence.c * cellSize, offsetY + fence.r * cellSize, cellSize, fence);
    }
  }

  // 4. Dragging highlights (Section 8.8.2)
  if (uiState.dragState) {
    const pulse = 0.65 + 0.35 * Math.sin((time * Math.PI * 2) / 0.8);
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (!engine.canPlaceAt(c, r)) continue;
        const x = offsetX + c * cellSize;
        const y = offsetY + r * cellSize;
        ctx.strokeStyle = `rgba(201, 162, 39, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      }
    }
    // Highlight merge/feed targets
    if (uiState.dragMergeTargets) {
      for (const t of uiState.dragMergeTargets) {
        if (t.type !== 'board') continue;
        const x = offsetX + t.col * cellSize;
        const y = offsetY + t.row * cellSize;
        ctx.save();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#E7C35A';
        ctx.shadowBlur = 8;
        ctx.strokeRect(x + 1.5, y + 1.5, cellSize - 3, cellSize - 3);
        ctx.restore();
      }
    }
  }

  // 5. Range Circle for selected unit (Section 8.8.2)
  if (uiState.selectedUnit) {
    _drawSelectionRange(ctx, engine, layout, uiState.selectedUnit);
  }

  // 6. Ground effects: Zhou Yu fire zones, Hideyoshi walls, Katsuyori charge warn, Boss lightning warn
  for (const fz of engine.fireZones) {
    const rData = engine.routeDatas[fz.routeIdx];
    if (!rData) continue;
    const steps = 8;
    ctx.save();
    for (let i = -steps; i <= steps; i++) {
      const d = fz.centerDist + (i / steps) * fz.halfLen;
      if (d < 0 || d > rData.totalLen) continue;
      // sample along route
      let px = 0, py = 0;
      for (const s of rData.segs) {
        if (d <= s.startDist + s.len) {
          const t = s.len > 0 ? (d - s.startDist) / s.len : 0;
          px = s.x1 + (s.x2 - s.x1) * t;
          py = s.y1 + (s.y2 - s.y1) * t;
          break;
        }
      }
      const sx = offsetX + px * cellSize;
      const sy = offsetY + py * cellSize;
      const flick = Math.sin(time * 12 + i) * 3;
      ctx.fillStyle = 'rgba(232, 116, 42, 0.55)';
      ctx.beginPath();
      ctx.arc(sx, sy + flick, cellSize * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(241, 196, 90, 0.7)';
      ctx.beginPath();
      ctx.arc(sx, sy - 3 + flick, cellSize * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (const w of engine.walls) {
    const rData = engine.routeDatas[w.routeIdx];
    if (!rData) continue;
    let px = 0, py = 0, ang = 0;
    for (const s of rData.segs) {
      if (w.dist <= s.startDist + s.len) {
        const t = s.len > 0 ? (w.dist - s.startDist) / s.len : 0;
        px = s.x1 + (s.x2 - s.x1) * t;
        py = s.y1 + (s.y2 - s.y1) * t;
        ang = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
        break;
      }
    }
    ctx.save();
    ctx.translate(offsetX + px * cellSize, offsetY + py * cellSize);
    ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = '#C8BFAF';
    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 2;
    ctx.fillRect(-cellSize * 0.42, -8, cellSize * 0.84, 16);
    ctx.strokeRect(-cellSize * 0.42, -8, cellSize * 0.84, 16);
    ctx.fillStyle = '#2B2622';
    ctx.fillRect(-cellSize * 0.44, -10, cellSize * 0.88, 5);
    ctx.restore();
  }

  for (const pl of engine.pendingLightning) {
    const x = offsetX + pl.c * cellSize;
    const y = offsetY + pl.r * cellSize;
    const blink = 0.4 + 0.6 * Math.abs(Math.sin(time * 10));
    ctx.save();
    ctx.fillStyle = `rgba(224, 54, 44, ${0.25 * blink})`;
    ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
    ctx.strokeStyle = `rgba(224, 54, 44, ${0.85 * blink})`;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
    ctx.restore();
  }

  if (engine.pendingCharge) {
    const boss = engine.enemies.find(e => e.id === engine.pendingCharge.bossEnemyId);
    if (boss) {
      const bx = offsetX + boss.x * cellSize;
      const by = offsetY + boss.y * cellSize;
      ctx.save();
      ctx.fillStyle = 'rgba(224, 54, 44, 0.25)';
      ctx.strokeStyle = 'rgba(224, 54, 44, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, cellSize * 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Ieyasu HQ shield indicator
  if (engine.ieyasuShieldCharges > 0) {
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (map.grid[r][c] === 'Z') {
          const zx = offsetX + (c + 0.5) * cellSize;
          const zy = offsetY + (r + 0.5) * cellSize;
          ctx.save();
          ctx.strokeStyle = '#D8B04A';
          ctx.fillStyle = 'rgba(109, 190, 122, 0.25)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(zx, zy, cellSize * 0.48, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  ctx.restore();
}

function _drawSpawnGate(ctx, x, y, s, color) {
  ctx.save();
  const cx = x + s * 0.5;
  // Ground ink shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.28)';
  ctx.beginPath();
  ctx.ellipse(cx, y + s - 4, s * 0.44, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spiked wooden palisades flanking the gate
  ctx.fillStyle = '#4A321C';
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 1.4;
  for (const px of [x + 4, x + 8, x + s - 12, x + s - 8]) {
    ctx.beginPath();
    ctx.moveTo(px, y + s - 5);
    ctx.lineTo(px + 2, y + 12);
    ctx.lineTo(px + 4, y + s - 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Dark fortress gatehouse body & iron-studded double doors
  ctx.fillStyle = '#2B231D';
  ctx.fillRect(x + 9, y + 13, s - 18, s - 18);
  ctx.strokeRect(x + 9, y + 13, s - 18, s - 18);
  ctx.fillStyle = '#3D2418';
  ctx.fillRect(cx - 8, y + s * 0.42, 16, s * 0.46);
  ctx.strokeRect(cx - 8, y + s * 0.42, 16, s * 0.46);
  ctx.beginPath();
  ctx.moveTo(cx, y + s * 0.42);
  ctx.lineTo(cx, y + s * 0.88);
  ctx.stroke();

  // Horned upturned dark tiled watchtower roof
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 16);
  ctx.quadraticCurveTo(cx, y + 12, x + s - 2, y + 16);
  ctx.lineTo(x + s - 7, y + 7);
  ctx.lineTo(cx, y + 2);
  ctx.lineTo(x + 7, y + 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Twin flickering ember braziers
  for (const bx of [x + 7, x + s - 7]) {
    ctx.fillStyle = '#E8742A';
    ctx.beginPath();
    ctx.arc(bx, y + s - 8, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F1C45A';
    ctx.beginPath();
    ctx.arc(bx, y + s - 9, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crest badge
  ctx.fillStyle = '#EFE4CC';
  ctx.font = `bold ${Math.round(s * 0.28)}px "Yuji Syuku", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('敵', cx, y + s * 0.62);
  ctx.restore();
}

function _getHQEntryDirs(routes, zCol, zRow) {
  const dirs = new Set();
  for (const rt of routes || []) {
    if (!rt || rt.length < 2) continue;
    const [pc, pr] = rt[rt.length - 2];
    const [ec, er] = rt[rt.length - 1];
    if (ec !== zCol || er !== zRow) continue;
    const dx = ec - pc;
    const dy = er - pr;
    if (Math.abs(dx) >= Math.abs(dy)) {
      dirs.add(dx > 0 ? 'left' : 'right');
    } else {
      dirs.add(dy > 0 ? 'top' : 'bottom');
    }
  }
  return dirs;
}

function _drawRouteDirectionChevrons(ctx, map, offsetX, offsetY, cellSize, time) {
  if (!map.routes || !map.routes.length) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const spacing = 2.0;
  const phase = (time * 0.65) % spacing;

  for (const rt of map.routes) {
    if (!rt || rt.length < 2) continue;
    let total = 0;
    const segs = [];
    for (let i = 0; i < rt.length - 1; i++) {
      const [c1, r1] = rt[i];
      const [c2, r2] = rt[i + 1];
      const len = Math.hypot(c2 - c1, r2 - r1);
      if (len > 0) segs.push({ c1, r1, c2, r2, len, start: total });
      total += len;
    }
    for (let d = 0.6 + phase; d < total - 0.55; d += spacing) {
      const seg = segs.find(s => d >= s.start && d <= s.start + s.len);
      if (!seg) continue;
      const tPos = (d - seg.start) / seg.len;
      const gc = seg.c1 + (seg.c2 - seg.c1) * tPos;
      const gr = seg.r1 + (seg.r2 - seg.r1) * tPos;
      const px = offsetX + (gc + 0.5) * cellSize;
      const py = offsetY + (gr + 0.5) * cellSize;
      const ang = Math.atan2(seg.r2 - seg.r1, seg.c2 - seg.c1);
      const sz = Math.max(4.5, cellSize * 0.13);

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.strokeStyle = 'rgba(24, 21, 18, 0.72)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-sz * 0.55, -sz * 0.75);
      ctx.lineTo(sz * 0.55, 0);
      ctx.lineTo(-sz * 0.55, sz * 0.75);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(244, 232, 200, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

function _drawHQ(ctx, x, y, s, engine) {
  ctx.save();
  const cx = x + s * 0.5;
  const factionColor = engine.map.faction === 'sg' ? '#2F6F5E' : (engine.map.faction === 'sk' ? '#1F2A44' : '#8A1F1F');

  // Stone parapet walls on non-entry sides & stone entry steps on route entry side(s)
  let zCol = -1, zRow = -1;
  for (let r = 0; r < engine.map.grid.length; r++) {
    const c = engine.map.grid[r].indexOf('Z');
    if (c >= 0) { zCol = c; zRow = r; break; }
  }
  const entryDirs = _getHQEntryDirs(engine.map.routes, zCol, zRow);
  if (entryDirs.size > 0) {
    const sides = [
      { dir: 'top', x1: x + 1, y1: y + 2, x2: x + s - 1, y2: y + 2, nx: 0, ny: 1 },
      { dir: 'bottom', x1: x + 1, y1: y + s - 2, x2: x + s - 1, y2: y + s - 2, nx: 0, ny: -1 },
      { dir: 'left', x1: x + 2, y1: y + 1, x2: x + 2, y2: y + s - 1, nx: 1, ny: 0 },
      { dir: 'right', x1: x + s - 2, y1: y + 1, x2: x + s - 2, y2: y + s - 1, nx: -1, ny: 0 },
    ];
    for (const sd of sides) {
      if (entryDirs.has(sd.dir)) {
        // Stone entry steps / gate threshold on incoming route edge
        const mx = (sd.x1 + sd.x2) / 2;
        const my = (sd.y1 + sd.y2) / 2;
        ctx.fillStyle = '#D7CCB4';
        ctx.strokeStyle = '#2B2622';
        ctx.lineWidth = 1.4;
        for (let k = 0; k < 2; k++) {
          const off = k * 4;
          if (sd.dir === 'left' || sd.dir === 'right') {
            ctx.fillRect(mx + sd.nx * off - 2, my - s * 0.26, 4, s * 0.52);
            ctx.strokeRect(mx + sd.nx * off - 2, my - s * 0.26, 4, s * 0.52);
          } else {
            ctx.fillRect(mx - s * 0.26, my + sd.ny * off - 2, s * 0.52, 4);
            ctx.strokeRect(mx - s * 0.26, my + sd.ny * off - 2, s * 0.52, 4);
          }
        }
      } else {
        // Sturdy castle parapet wall sealing off non-entry edges
        ctx.strokeStyle = '#1E1A16';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(sd.x1, sd.y1);
        ctx.lineTo(sd.x2, sd.y2);
        ctx.stroke();
        ctx.strokeStyle = '#B8AF9B';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }

  // Ground shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.25)';
  ctx.beginPath();
  ctx.ellipse(cx, y + s - 4, s * 0.44, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stone platform base
  ctx.fillStyle = '#C8BFAF';
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 1.5;
  ctx.fillRect(x + 5, y + s - 10, s - 10, 6);
  ctx.strokeRect(x + 5, y + s - 10, s - 10, 6);

  // Pavilion pillars & Xuan parchment screen
  ctx.fillStyle = '#EFE4CC';
  ctx.fillRect(x + 8, y + 14, s - 16, s - 24);
  ctx.strokeRect(x + 8, y + 14, s - 16, s - 24);
  ctx.fillStyle = '#B3262A';
  ctx.fillRect(x + 8, y + 14, 3, s - 24);
  ctx.fillRect(x + s - 11, y + 14, 3, s - 24);

  // Silk war curtain drapery along top
  ctx.fillStyle = factionColor;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 14);
  ctx.lineTo(x + s - 8, y + 14);
  ctx.lineTo(x + s - 8, y + 23);
  ctx.quadraticCurveTo(x + s * 0.72, y + 19, cx, y + 23);
  ctx.quadraticCurveTo(x + s * 0.28, y + 19, x + 8, y + 23);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gilded curved commander pavilion roof with finial
  ctx.fillStyle = '#C9A227';
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 16);
  ctx.quadraticCurveTo(cx, y + 12, x + s - 2, y + 16);
  ctx.lineTo(x + s - 9, y + 6);
  ctx.lineTo(cx, y + 2);
  ctx.lineTo(x + 9, y + 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E7C35A';
  ctx.beginPath();
  ctx.arc(cx, y + 3, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Twin warm lanterns
  for (const lx of [x + 6, x + s - 6]) {
    ctx.fillStyle = '#E8742A';
    ctx.beginPath();
    ctx.arc(lx, y + 22, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vermilion historical target seal
  const isStory = engine.mode === 'story' && engine.chapter;
  const badge = (isStory && engine.chapter.protectBadge)
    ? engine.chapter.protectBadge
    : (isStory ? (engine.chapter.line === 'oda' ? '織' : '蜀') : (engine.map.protectBadge || '主'));
  ctx.fillStyle = '#B3262A';
  ctx.font = `bold ${Math.round(s * 0.34)}px "Yuji Syuku", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badge, cx, y + s * 0.56);

  // Compact historical nameplate at platform base
  const lang = engine.metaSave?.language || 'zh';
  const protectName = (isStory && engine.chapter.protectName)
    ? (engine.chapter.protectName[lang] || engine.chapter.protectName.zh)
    : t(lang, `maps.${engine.map.id}.protectName`);
  if (protectName) {
    ctx.font = `bold ${Math.max(8, Math.round(s * 0.19))}px "LXGW WenKai", sans-serif`;
    const padW = Math.min(s + 10, Math.max(s - 4, ctx.measureText(protectName).width + 8));
    const plateH = Math.max(11, Math.round(s * 0.24));
    const py = y + s - plateH + 2;
    ctx.fillStyle = 'rgba(26, 23, 20, 0.88)';
    ctx.fillRect(cx - padW / 2, py, padW, plateH);
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - padW / 2, py, padW, plateH);
    ctx.fillStyle = '#F7EFE0';
    ctx.textBaseline = 'middle';
    ctx.fillText(protectName, cx, py + plateH / 2 + 0.5);
  }
  ctx.restore();
}

function _drawWuchao(ctx, x, y, s, engine) {
  ctx.save();
  const burnt = engine.gimmick.wuchaoBurnt;
  ctx.fillStyle = burnt ? '#3A322D' : '#C49A5A';
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 2;
  ctx.fillRect(x + 6, y + 12, s - 12, s - 16);
  ctx.strokeRect(x + 6, y + 12, s - 12, s - 16);
  ctx.fillStyle = burnt ? '#1A1714' : '#7A4A22';
  ctx.beginPath();
  ctx.moveTo(x + 3, y + 14);
  ctx.lineTo(x + s * 0.5, y + 4);
  ctx.lineTo(x + s - 3, y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (!burnt) {
    const pct = Math.max(0, engine.gimmick.wuchaoHp / engine.map.wuchaoHp);
    ctx.fillStyle = 'rgba(26, 23, 20, 0.7)';
    ctx.fillRect(x + 6, y + s - 7, s - 12, 4);
    ctx.fillStyle = '#E8742A';
    ctx.fillRect(x + 6, y + s - 7, (s - 12) * pct, 4);
  } else {
    ctx.fillStyle = '#E8742A';
    ctx.font = `bold ${Math.round(s * 0.3)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('焚', x + s * 0.5, y + s * 0.65);
  }
  ctx.restore();
}

function _drawObstacle(ctx, x, y, s, map, c, r) {
  ctx.save();
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 1.6;
  const cx = x + s * 0.5;
  const variant = (c * 3 + r * 5) % 4;

  // Soft ink ground shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.16)';
  ctx.beginPath();
  ctx.ellipse(cx, y + s - 5, s * 0.36, s * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();

  if (variant === 0) {
    // Weathered Taihu scholar rock with ink shading & moss dots
    ctx.fillStyle = '#8C857B';
    ctx.beginPath();
    ctx.moveTo(x + 7, y + s - 6);
    ctx.quadraticCurveTo(x + 8, y + 14, x + 18, y + 10);
    ctx.quadraticCurveTo(cx + 4, y + 4, x + s - 11, y + 16);
    ctx.quadraticCurveTo(x + s - 6, y + s - 12, x + s - 7, y + s - 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner dry-brush shadow ridge & moss accents
    ctx.fillStyle = '#5E5850';
    ctx.beginPath();
    ctx.moveTo(cx, y + s - 6);
    ctx.lineTo(cx + 3, y + 14);
    ctx.lineTo(x + s - 9, y + s - 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#526E45';
    ctx.beginPath();
    ctx.arc(x + 15, y + s - 11, 2.5, 0, Math.PI * 2);
    ctx.arc(cx + 6, y + s - 9, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 1) {
    // Gnarled Japanese Black Pine / Ancient Tree with layered foliage pads
    ctx.strokeStyle = '#4A2F18';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 2, y + s - 6);
    ctx.quadraticCurveTo(cx + 5, y + s * 0.58, cx - 3, y + s * 0.36);
    ctx.stroke();

    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 1.5;
    const leafCol = map.id === '01_kokin' ? '#8B794B' : (map.id === '07_ranse' ? '#5A3A3A' : '#355E42');
    const leafHi = map.id === '01_kokin' ? '#A8945F' : (map.id === '07_ranse' ? '#7D4E4E' : '#4E7D5C');
    for (const [lx, ly, lr] of [[cx + 7, y + s * 0.44, s * 0.17], [cx - 8, y + s * 0.40, s * 0.18], [cx, y + s * 0.25, s * 0.22]]) {
      ctx.fillStyle = leafCol;
      ctx.beginPath();
      ctx.ellipse(lx, ly, lr * 1.15, lr * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = leafHi;
      ctx.beginPath();
      ctx.ellipse(lx - 2, ly - 2, lr * 0.65, lr * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 2) {
    // Segmented Ink Bamboo Grove (or Camp Palisade)
    ctx.strokeStyle = '#3B5E3A';
    ctx.lineWidth = 2.6;
    for (const [bx, lean] of [[cx - 7, -2], [cx, 1], [cx + 7, 3]]) {
      ctx.beginPath();
      ctx.moveTo(bx, y + s - 6);
      ctx.lineTo(bx + lean, y + 9);
      ctx.stroke();
      // Bamboo nodes & leaves
      ctx.fillStyle = '#4B7A4A';
      ctx.beginPath();
      ctx.ellipse(bx + lean - 4, y + 13, 4.5, 1.8, -0.4, 0, Math.PI * 2);
      ctx.ellipse(bx + lean + 4, y + 17, 4.5, 1.8, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Ruined Han Earthen Wall / Wooden Camp Watch-barrier
    ctx.fillStyle = '#A89472';
    ctx.fillRect(x + 8, y + s * 0.44, s - 16, s * 0.42);
    ctx.strokeRect(x + 8, y + s * 0.44, s - 16, s * 0.42);
    ctx.fillStyle = '#7A684C';
    ctx.fillRect(x + 11, y + s * 0.30, 8, s * 0.14);
    ctx.strokeRect(x + 11, y + s * 0.30, 8, s * 0.14);
    ctx.fillRect(x + s - 19, y + s * 0.34, 8, s * 0.10);
    ctx.strokeRect(x + s - 19, y + s * 0.34, 8, s * 0.10);
  }
  ctx.restore();
}

function _drawFence(ctx, x, y, s, fence) {
  ctx.save();
  ctx.strokeStyle = '#5A3A1A';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const ox = x + 10 + i * 12;
    ctx.beginPath();
    ctx.moveTo(ox - 5, y + s - 10);
    ctx.lineTo(ox + 6, y + 10);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x + 6, y + s * 0.5);
  ctx.lineTo(x + s - 6, y + s * 0.5);
  ctx.stroke();
  const pct = Math.max(0, fence.hp / fence.maxHp);
  ctx.fillStyle = '#1A1714';
  ctx.fillRect(x + 6, y + s - 6, s - 12, 3);
  ctx.fillStyle = '#6DBE7A';
  ctx.fillRect(x + 6, y + s - 6, (s - 12) * pct, 3);
  ctx.restore();
}

function _drawSelectionRange(ctx, engine, layout, sel) {
  const { cellSize, offsetX, offsetY } = layout;
  let cells = [];
  let range = 1.5;
  let color = '#2F6F5E';

  if (sel.kind === 'formed') {
    const formed = engine.formedGenerals.find(f => f.key === sel.key);
    if (!formed) return;
    cells = formed.cells;
    range = engine._getUnitStats(formed).range;
    const gen = GENERAL_MAP[formed.generalId];
    color = gen.faction === 'sg' ? '#2F6F5E' : '#1F2A44';
  } else if (sel.kind === 'troop') {
    const tile = engine.board[sel.row]?.[sel.col];
    if (!tile || tile.kind !== 'troop') return;
    cells = [[sel.col, sel.row]];
    range = engine._getTroopStats(tile, sel.col, sel.row).range;
    color = '#4A433C';
  } else {
    return;
  }

  const cx = cells.reduce((s, p) => s + p[0] + 0.5, 0) / cells.length;
  const cy = cells.reduce((s, p) => s + p[1] + 0.5, 0) / cells.length;
  const px = offsetX + cx * cellSize;
  const py = offsetY + cy * cellSize;
  const rPx = range * cellSize;

  ctx.save();
  ctx.fillStyle = color === '#2F6F5E'
    ? 'rgba(47, 111, 94, 0.15)'
    : (color === '#1F2A44' ? 'rgba(31, 42, 68, 0.15)' : 'rgba(74, 67, 60, 0.14)');
  ctx.beginPath();
  ctx.arc(px, py, rPx, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.restore();
}function renderWeatherForeground(ctx, engine, layout) {
  const { width, height, cellSize, offsetX, offsetY } = layout;
  const time = engine.battleTime;

  // Chibi SE Wind
  if (engine._isWindActive()) {
    ctx.save();
    ctx.fillStyle = 'rgba(232, 116, 42, 0.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(244, 241, 232, 0.55)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) {
      const prog = ((time * 1.6 + i * 0.23) % 1);
      const sx = width * (1.1 - prog * 1.3);
      const sy = height * (0.95 - prog * 0.8 + ((i % 4) - 1.5) * 0.22);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx - 48, sy - 28);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Okehazama Rain
  if (engine._isRainActive()) {
    ctx.save();
    ctx.fillStyle = 'rgba(26, 23, 20, 0.14)';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(142, 197, 232, 0.45)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 36; i++) {
      const rx = ((i * 53 + time * 180) % (width + 60)) - 30;
      const ry = ((i * 89 + time * 420) % (height + 40)) - 20;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 8, ry + 20);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Sekigahara Morning Mist
  if (engine._isMistActive()) {
    const alpha = Math.min(0.32, (engine.gimmick.mistTimer / 10) * 0.32);
    ctx.save();
    ctx.fillStyle = `rgba(230, 226, 214, ${alpha})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // Yellow Turban Fog & Lightning stun overlays on affected cells
  for (const fc of engine.gimmick.fogCells) {
    const x = offsetX + fc.c * cellSize;
    const y = offsetY + fc.r * cellSize;
    ctx.save();
    ctx.fillStyle = fc.isLightning ? 'rgba(43, 38, 34, 0.55)' : 'rgba(217, 177, 58, 0.40)';
    ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
    ctx.fillStyle = '#EFE4CC';
    ctx.font = `bold 12px "Yuji Syuku", serif`;
    ctx.textAlign = 'center';
    ctx.fillText(fc.isLightning ? `雷 ${Math.ceil(fc.remaining)}s` : `霧 ${Math.ceil(fc.remaining)}s`, x + cellSize * 0.5, y + cellSize * 0.24);
    ctx.restore();
  }

  // Story mode overlays: night darkness, highland/ironclad markers, 1.5s red telegraphs, siege gate, escort convoy
  const ss = engine.storyState;
  if (ss) {
    if (ss.nightDarkness) {
      ctx.save();
      ctx.fillStyle = 'rgba(18, 16, 24, 0.34)';
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    for (const key of (ss.highlandCells || [])) {
      const [c, r] = key.split(',').map(Number);
      const x = offsetX + c * cellSize;
      const y = offsetY + r * cellSize;
      ctx.save();
      ctx.strokeStyle = 'rgba(201, 162, 39, 0.75)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      ctx.fillStyle = '#C9A227';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('高', x + 8, y + 12);
      ctx.restore();
    }

    for (const key of (ss.ironcladCells || [])) {
      const [c, r] = key.split(',').map(Number);
      const x = offsetX + c * cellSize;
      const y = offsetY + r * cellSize;
      ctx.save();
      ctx.strokeStyle = 'rgba(110, 145, 180, 0.85)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      ctx.fillStyle = '#4A6FA5';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('鉄', x + 8, y + 12);
      ctx.restore();
    }

    for (const tg of (ss.telegraphs || [])) {
      const pulse = 0.45 + 0.35 * Math.sin(time * 14);
      ctx.save();
      if (tg.cells && tg.cells.length > 0) {
        for (const [c, r] of tg.cells) {
          const x = offsetX + c * cellSize;
          const y = offsetY + r * cellSize;
          ctx.fillStyle = `rgba(210, 38, 42, ${pulse * 0.55})`;
          ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
          ctx.strokeStyle = `rgba(235, 45, 45, ${0.7 + pulse * 0.3})`;
          ctx.lineWidth = 2.5;
          ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
        }
      } else {
        const px = offsetX + tg.x * cellSize;
        const py = offsetY + tg.y * cellSize;
        ctx.strokeStyle = `rgba(235, 45, 45, ${0.7 + pulse * 0.3})`;
        ctx.fillStyle = `rgba(210, 38, 42, ${pulse * 0.3})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, cellSize * 0.95, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    if (ss.siegeGate?.active && !ss.siegeGate.destroyed) {
      const sg = ss.siegeGate;
      const gx = offsetX + sg.x * cellSize;
      const gy = offsetY + sg.y * cellSize;
      ctx.save();
      ctx.fillStyle = sg.vulnerable ? '#B3262A' : '#4A433D';
      ctx.strokeStyle = sg.vulnerable ? '#F2C94C' : '#1A1714';
      ctx.lineWidth = 2.5;
      ctx.fillRect(gx - cellSize * 0.38, gy - cellSize * 0.38, cellSize * 0.76, cellSize * 0.52);
      ctx.strokeRect(gx - cellSize * 0.38, gy - cellSize * 0.38, cellSize * 0.76, cellSize * 0.52);
      ctx.fillStyle = '#F7EFE0';
      ctx.font = `bold ${Math.round(cellSize * 0.3)}px "Yuji Syuku", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('城', gx, gy - cellSize * 0.12);
      const pct = Math.max(0, sg.hp / Math.max(1, sg.maxHp));
      ctx.fillStyle = '#1A1714';
      ctx.fillRect(gx - 18, gy + 10, 36, 5);
      ctx.fillStyle = sg.vulnerable ? '#E8742A' : '#8A7E72';
      ctx.fillRect(gx - 18, gy + 10, 36 * pct, 5);
      ctx.restore();
    }

    if (ss.convoy?.active) {
      const cv = ss.convoy;
      const cx = offsetX + cv.x * cellSize;
      const cy = offsetY + cv.y * cellSize;
      ctx.save();
      ctx.fillStyle = '#C9A227';
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, cellSize * 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1A1714';
      ctx.font = `bold ${Math.round(cellSize * 0.28)}px "Yuji Syuku", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('車', cx, cy);
      ctx.restore();
    }
  }
}


// === src/render/tileRenderer.js ===

const TROOP_BG = {
  blade: '#E9D9C4',
  spear: '#DCE2DA',
  bow: '#E4DEC8',
  cannon: '#E9D2C4',
};

const LEVEL_KANJI = ['1', '2', '3', '4', '5'];

function getTileFactionColor(tile) {
  if (tile.kind !== 'name') return null;
  for (const g of Object.values(GENERAL_MAP)) {
    if (g.glyphs.includes(tile.char)) {
      return g.faction === 'sg' ? '#2F6F5E' : '#1F2A44';
    }
  }
  return null;
}function drawSingleTile(ctx, tile, x, y, size, opts = {}) {
  if (!tile) return;
  const skin = TILE_SKIN_MAP[opts.skinId || 'default'] || TILE_SKIN_MAP.default;
  const pad = opts.pad ?? 3;
  const tx = x + pad;
  const ty = y + pad;
  const ts = size - pad * 2;
  const rad = 6;
  const isLv5 = tile.hasLevel && tile.level >= 5;

  ctx.save();

  // Glow if bond missing 1 member
  if (opts.bondGlow) {
    const pulse = 0.55 + 0.45 * Math.sin((opts.time || 0) * Math.PI * 2 / 1.2);
    ctx.shadowColor = `rgba(201, 162, 39, ${pulse})`;
    ctx.shadowBlur = 10;
  }

  // Thick paper shadow bottom 4px
  ctx.fillStyle = '#D8C7A0';
  roundRectPath(ctx, tx, ty + 2, ts, ts, rad);
  ctx.fill();

  // Tile body
  let bg = skin.bg;
  if (opts.skinId === 'default' && tile.kind === 'troop') {
    bg = TROOP_BG[tile.troopType] || skin.bg;
  }
  ctx.fillStyle = bg;
  roundRectPath(ctx, tx, ty, ts, ts - 2, rad);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Skin subtle motif
  if (skin.motif === 'flame') {
    ctx.fillStyle = 'rgba(232, 116, 42, 0.18)';
    ctx.fillRect(tx + 2, ty + ts - 8, ts - 4, 5);
  } else if (skin.motif === 'wave') {
    ctx.strokeStyle = 'rgba(31, 63, 106, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(tx + ts * 0.5, ty + ts - 4, 10, Math.PI, 0);
    ctx.stroke();
  }

  // Border (2px ink or Lv5 gold)
  ctx.strokeStyle = isLv5 ? '#C9A227' : skin.border;
  ctx.lineWidth = isLv5 ? 2.4 : 2;
  roundRectPath(ctx, tx, ty, ts, ts - 2, rad);
  ctx.stroke();

  // Inner faction trim for name tiles
  if (tile.kind === 'name' && !isLv5) {
    const fCol = getTileFactionColor(tile);
    if (fCol) {
      ctx.strokeStyle = fCol;
      ctx.lineWidth = 1;
      roundRectPath(ctx, tx + 2.5, ty + 2.5, ts - 5, ts - 7, 4);
      ctx.stroke();
    }
  }

  // Disabled (fog/lightning) dim
  if (opts.disabled) {
    ctx.fillStyle = 'rgba(140, 130, 121, 0.55)';
    roundRectPath(ctx, tx, ty, ts, ts - 2, rad);
    ctx.fill();
  }

  // Kanji character (Yuji Syuku, 68% height) with pictographic attack animations for 刀, 槍, 弓, 砲
  const cx = tx + ts * 0.5;
  const cy = ty + ts * 0.49;
  const anim = opts.atkAnim;
  ctx.save();
  ctx.translate(cx, cy);

  if (anim && tile.kind === 'troop') {
    const p = Math.max(0, Math.min(1, anim.progress));
    const ang = anim.angle || 0;
    const dx = Math.cos(ang);
    const dy = Math.sin(ang);

    if (anim.type === 'bow') {
      // Pictographic bow: draw back string & bend the '弓' glyph elastically, then snap forward
      const pull = p < 0.65 ? (p / 0.65) : Math.max(0, 1 - (p - 0.65) / 0.35);
      ctx.rotate(ang);
      ctx.scale(1 - pull * 0.24, 1 + pull * 0.26);
      // Taut bowstring & arrow notch
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-2, -ts * 0.28);
      ctx.lineTo(-2 - pull * 9, 0);
      ctx.lineTo(-2, ts * 0.28);
      ctx.stroke();
      // Arrow shaft
      ctx.strokeStyle = '#B3262A';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-2 - pull * 9, 0);
      ctx.lineTo(ts * 0.36 - pull * 6, 0);
      ctx.stroke();
      ctx.rotate(-ang);
    } else if (anim.type === 'blade') {
      // Pictographic blade: wind back and slash sharply toward target
      const lunge = Math.sin(p * Math.PI) * 5;
      const swing = p < 0.3 ? (-0.55 * (p / 0.3)) : (-0.55 + 1.35 * ((p - 0.3) / 0.7));
      ctx.translate(dx * lunge, dy * lunge);
      ctx.rotate(swing * (dx >= 0 ? 1 : -1));
      if (p >= 0.28 && p <= 0.85) {
        ctx.strokeStyle = 'rgba(179, 38, 42, 0.75)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, ts * 0.36, ang - 0.7, ang + 0.7);
        ctx.stroke();
      }
    } else if (anim.type === 'spear') {
      // Pictographic spear: coil briefly then pierce forward along angle
      const thrust = p < 0.22 ? (-3 * (p / 0.22)) : (Math.sin(((p - 0.22) / 0.78) * Math.PI) * 9);
      ctx.translate(dx * thrust, dy * thrust);
      ctx.rotate(ang);
      ctx.scale(1 + Math.max(0, thrust) * 0.035, 1 - Math.max(0, thrust) * 0.015);
      ctx.rotate(-ang);
      if (p > 0.22 && p < 0.75) {
        ctx.strokeStyle = 'rgba(26, 23, 20, 0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(dx * 4, dy * 4);
        ctx.lineTo(dx * (ts * 0.45), dy * (ts * 0.45));
        ctx.stroke();
      }
    } else if (anim.type === 'cannon') {
      // Pictographic cannon: swell & orange muzzle flash, then recoil backward with smoke
      const recoil = p < 0.25 ? (p / 0.25) : Math.max(0, 1 - (p - 0.25) / 0.75);
      ctx.translate(-dx * recoil * 6, -dy * recoil * 6);
      const puff = 1 + recoil * 0.18;
      ctx.scale(puff, puff);
      if (p < 0.4) {
        ctx.fillStyle = `rgba(232, 116, 42, ${0.85 * (1 - p / 0.4)})`;
        ctx.beginPath();
        ctx.arc(dx * (ts * 0.34), dy * (ts * 0.34), 6 * (1 - p), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.fillStyle = isLv5 ? '#8A6A10' : skin.text;
  ctx.font = `bold ${Math.round(ts * 0.62)}px "Yuji Syuku", "LXGW WenKai", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tile.char, 0, 0);
  ctx.restore();

  // Top-left mini troop badge for troop tiles
  if (tile.kind === 'troop') {
    if (tile.troopType === 'spear') {
      const sz = Math.max(9, Math.round(ts * 0.22));
      const bx = tx + 3;
      const by = ty + 3;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#3E2E1E';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, by + sz);
      ctx.lineTo(bx + sz * 0.72, by + sz * 0.28);
      ctx.stroke();

      // Crimson tassel below spearhead collar
      ctx.strokeStyle = '#B3262A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bx + sz * 0.68, by + sz * 0.32);
      ctx.lineTo(bx + sz * 0.56, by + sz * 0.58);
      ctx.moveTo(bx + sz * 0.68, by + sz * 0.32);
      ctx.lineTo(bx + sz * 0.84, by + sz * 0.46);
      ctx.stroke();

      // Pointed steel spearhead
      ctx.fillStyle = '#3A4654';
      ctx.beginPath();
      ctx.moveTo(bx + sz, by);
      ctx.lineTo(bx + sz * 0.62, by + sz * 0.20);
      ctx.lineTo(bx + sz * 0.72, by + sz * 0.28);
      ctx.lineTo(bx + sz * 0.80, by + sz * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      const bx = tx + 3;
      const by = ty + 3;
      const sz = Math.max(7, Math.round(ts * 0.19));
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (tile.troopType === 'blade') {
        // Ink katana / dao blade
        ctx.strokeStyle = '#5A4A3E';
        ctx.lineWidth = Math.max(1.3, sz * 0.17);
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.1, by + sz * 0.9);
        ctx.lineTo(bx + sz * 0.9, by + sz * 0.1);
        ctx.stroke();
        ctx.strokeStyle = '#B3262A';
        ctx.lineWidth = Math.max(1.2, sz * 0.16);
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.2, by + sz * 0.55);
        ctx.lineTo(bx + sz * 0.45, by + sz * 0.8);
        ctx.stroke();
      } else if (tile.troopType === 'bow') {
        // Ink bow arc + arrow
        ctx.strokeStyle = '#5A3A24';
        ctx.lineWidth = Math.max(1.3, sz * 0.16);
        ctx.beginPath();
        ctx.arc(bx + sz * 0.25, by + sz * 0.5, sz * 0.48, -Math.PI * 0.42, Math.PI * 0.42);
        ctx.stroke();
        ctx.strokeStyle = '#3A322C';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.36, by + sz * 0.04);
        ctx.lineTo(bx + sz * 0.36, by + sz * 0.96);
        ctx.moveTo(bx + sz * 0.1, by + sz * 0.5);
        ctx.lineTo(bx + sz * 0.95, by + sz * 0.5);
        ctx.stroke();
      } else {
        // Dark ink cannonball + spark
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.arc(bx + sz * 0.42, by + sz * 0.62, sz * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B3262A';
        ctx.lineWidth = Math.max(1.2, sz * 0.15);
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.62, by + sz * 0.38);
        ctx.lineTo(bx + sz * 0.88, by + sz * 0.12);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Top-center switchable overlap mark
  if (opts.switchable) {
    ctx.fillStyle = '#B3262A';
    ctx.font = `bold ${Math.max(9, Math.round(ts * 0.22))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('⇄', tx + ts * 0.5, ty + 1);
  }

  // Bottom-right vermilion level seal (skip when part of a formed general frame)
  if (tile.hasLevel && !opts.hideLevelSeal) {
    const sealR = Math.max(6, Math.round(ts * 0.16));
    const sx = tx + ts - sealR - 2;
    const sy = ty + ts - sealR - 3;
    ctx.fillStyle = isLv5 ? '#C9A227' : '#B3262A';
    ctx.fillRect(sx - sealR, sy - sealR, sealR * 2, sealR * 2);
    ctx.fillStyle = '#EFE4CC';
    ctx.font = `bold ${Math.round(sealR * 1.45)}px "LXGW WenKai", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(LEVEL_KANJI[Math.min(4, tile.level - 1)], sx, sy + 0.5);
  }

  ctx.restore();
}function renderFormedGeneralFrames(ctx, engine, layout) {
  const { cellSize, offsetX, offsetY } = layout;

  for (const formed of engine.formedGenerals) {
    const gen = GENERAL_MAP[formed.generalId];
    const st = engine.unitStates[formed.key];
    if (!gen || !st) continue;

    let minC = 99, maxC = -1, minR = 99, maxR = -1;
    for (const [c, r] of formed.cells) {
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
    }

    const fx = offsetX + minC * cellSize + 1.5;
    const fy = offsetY + minR * cellSize + 1.5;
    const fw = (maxC - minC + 1) * cellSize - 3;
    const fh = (maxR - minR + 1) * cellSize - 3;
    const factionColor = gen.faction === 'sg' ? '#2F6F5E' : '#1F2A44';

    ctx.save();

    // Continuous 3px ink frame in faction color
    ctx.strokeStyle = factionColor;
    ctx.lineWidth = 3;
    roundRectPath(ctx, fx, fy, fw, fh, 7);
    ctx.stroke();

    // EXP bar above frame (3px height)
    const expObj = engine.generalExp[gen.id] || { exp: 0, level: formed.level };
    const isMax = formed.level >= CONSTANTS.MAX_LEVEL;
    if (isMax) {
      ctx.fillStyle = '#E7C35A';
      ctx.fillRect(fx, fy - 4, fw, 2.5);
      ctx.fillStyle = '#C9A227';
      ctx.font = 'bold 9px "Yuji Syuku", serif';
      ctx.textAlign = 'right';
      ctx.fillText('極', fx + fw, fy - 5);
    } else {
      const need = CONSTANTS.EXP_TO_NEXT[formed.level - 1] || 12;
      const pct = Math.min(1, expObj.exp / need);
      ctx.fillStyle = 'rgba(74, 67, 60, 0.30)';
      ctx.fillRect(fx, fy - 4, fw, 3);
      ctx.fillStyle = '#E7C35A';
      ctx.fillRect(fx, fy - 4, fw * pct, 3);
    }

    // Top-left Ult CD ring (only if main or Lv5 junior)
    if (gen.isMain || isMax) {
      const maxCd = formed.ultMaxCd || gen.ultCd;
      const ready = st.ultCd <= 0;
      const progress = ready ? 1 : Math.max(0, 1 - st.ultCd / maxCd);
      const rx = fx + 9;
      const ry = fy + 9;
      ctx.beginPath();
      ctx.arc(rx, ry, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(239, 228, 204, 0.9)';
      ctx.fill();
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.arc(rx, ry, 5.5, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = ready ? '#E7C35A' : factionColor;
      ctx.fill();
    }

    // Top-right Famed weapon badge
    if (formed.hasFamed) {
      ctx.fillStyle = '#7A3AA0';
      ctx.beginPath();
      ctx.arc(fx + fw - 8, fy + 8, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E7C35A';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#EFE4CC';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('名', fx + fw - 8, fy + 8.5);
    }

    // Bottom-right large vermilion general level seal
    ctx.fillStyle = isMax ? '#C9A227' : '#B3262A';
    ctx.fillRect(fx + fw - 15, fy + fh - 15, 15, 15);
    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 1;
    ctx.strokeRect(fx + fw - 15, fy + fh - 15, 15, 15);
    ctx.fillStyle = '#EFE4CC';
    ctx.font = 'bold 11px "LXGW WenKai", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(formed.level), fx + fw - 7.5, fy + fh - 7);

    // Heritage indicator
    if (formed.heritage) {
      ctx.fillStyle = '#C9A227';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('★', fx + 3, fy + fh - 4);
    }

    ctx.restore();
  }
}function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}


// === src/render/fxRenderer.js ===

function _getBossInfo(bossId, lang) {
  const sb = STORY_BOSSES[bossId];
  const rawName = sb?.name?.[lang] || sb?.name?.zh || t(lang, `bosses.${bossId}.name`);
  const rawTitle = sb?.title?.[lang] || sb?.title?.zh || t(lang, `bosses.${bossId}.title`);
  const rawQuote = sb?.lines?.intro?.[lang] || sb?.lines?.intro?.zh || t(lang, `bosses.${bossId}.quote`);
  return {
    name: (rawName && !String(rawName).startsWith('bosses.')) ? rawName : (lang === 'ja' ? '敵将' : '敌将'),
    title: (rawTitle && !String(rawTitle).startsWith('bosses.')) ? rawTitle : '',
    quote: (rawQuote && !String(rawQuote).startsWith('bosses.')) ? rawQuote : '',
  };
}class FXManager {
  constructor() {
    this.effects = [];
    this.damageTexts = []; // { x, y, text, color, scale, life, maxLife }
    this.banners = []; // { text, sub, color, life, maxLife, kind }
    this.shakeTime = 0;
    this.shakeAmp = 0;
    this.darkenTime = 0;
    this.darkenMax = 0;
    this.bossIntro = null; // { bossId, timer, maxTimer }
    this.dmgBatchMap = new Map(); // enemyId -> { amount, x, y, kind, timer }
  }

  getIntensityScale(vfxSetting) {
    if (vfxSetting === 'low') return 0.25;
    if (vfxSetting === 'med') return 0.60;
    return 1.0;
  }

  handleEvent(type, payload, engine) {
    const vfx = engine.metaSave.settings.vfx;
    const scale = this.getIntensityScale(vfx);
    const lang = engine.metaSave.language;

    if (type === 'atk_fx') {
      this.effects.push({ ...payload, life: 0, maxLife: payload.kind === 'cannon_hit' ? 0.40 : 0.20 });
    } else if (type === 'dmg_text') {
      if (payload.kind === 'block' || payload.kind === 'dodge') {
        this.damageTexts.push({
          x: payload.x, y: payload.y - 0.3,
          text: payload.kind === 'block' ? '挡' : '閃',
          color: payload.kind === 'block' ? '#F4F1E8' : '#8C8279',
          scale: 0.9, life: 0, maxLife: 0.55,
        });
      } else {
        // Merge damage numbers on same enemy within 0.1s (Section 8.11.1)
        const existing = this.dmgBatchMap.get(payload.enemyId);
        if (existing) {
          existing.amount += payload.amount;
          existing.x = payload.x;
          existing.y = payload.y;
          if (payload.kind === 'ult') existing.kind = 'ult';
          else if (payload.kind === 'crit' && existing.kind === 'normal') existing.kind = 'crit';
        } else {
          this.dmgBatchMap.set(payload.enemyId, {
            amount: payload.amount, x: payload.x, y: payload.y,
            kind: payload.kind, timer: 0.1,
          });
        }
      }
    } else if (type === 'form_general') {
      const gen = GENERAL_MAP[payload.formed.generalId];
      this.effects.push({ kind: 'form_circle', cells: payload.formed.cells, color: '#1A1714', life: 0, maxLife: 0.5 });
      this.banners.push({
        kind: 'calligraphy',
        text: gen.glyphs.join(''),
        color: '#1A1714',
        goldBorder: true,
        life: 0,
        maxLife: vfx === 'low' ? 0.5 : 0.85,
      });
    } else if (type === 'exp_levelup' || type === 'feed') {
      this.effects.push({ kind: 'levelup', cells: payload.cells, life: 0, maxLife: 0.6 });
      const cx = payload.cells.reduce((s, p) => s + p[0] + 0.5, 0) / payload.cells.length;
      const cy = payload.cells.reduce((s, p) => s + p[1], 0) / payload.cells.length;
      this.damageTexts.push({ x: cx, y: cy, text: `升 Lv.${payload.newLv}`, color: '#E7C35A', scale: 1.25, life: 0, maxLife: 0.7 });
    } else if (type === 'ult_cast') {
      const ultName = t(lang, `generals.${payload.generalId}.ultName`);
      if (!payload.isWeak) {
        this.banners.push({
          kind: 'ult',
          text: ultName,
          sub: payload.famed ? (lang === 'ja' ? '✦ 名器解放 ✦' : '✦ 名器解放 ✦') : null,
          famed: !!payload.famed,
          color: payload.color || '#B3262A',
          life: 0,
          maxLife: vfx === 'low' ? 0.55 : (payload.famed ? 1.25 : 0.95),
        });
      }
      if (payload.ultId === 'liubei') {
        const count = Math.round((payload.famed ? 110 : 75) * scale);
        this.effects.push({ kind: 'petals', count, famed: !!payload.famed, life: 0, maxLife: 1.1 });
      } else if (payload.ultId === 'simayi') {
        if (vfx !== 'low') {
          this.darkenTime = 2.0;
          this.darkenMax = 2.0;
        }
        this.effects.push({ kind: 'wolf_eyes', famed: !!payload.famed, life: 0, maxLife: 1.2 });
      } else if (payload.ultId === 'zhugeliang') {
        this.effects.push({ kind: 'east_wind', count: Math.round((payload.famed ? 36 : 24) * scale), famed: !!payload.famed, life: 0, maxLife: 1.1 });
      }
    } else if (type === 'ult_fx') {
      if (payload.shake && engine.metaSave.settings.shake) {
        this.shakeTime = 0.3;
        this.shakeAmp = payload.famed ? 8 : 6;
      }
      this.effects.push({
        kind: `ult_${payload.ultId}`,
        ...payload,
        life: 0,
        maxLife: payload.famed ? 1.05 : 0.85,
      });
    } else if (type === 'enemy_die') {
      const count = Math.max(2, Math.round(8 * scale));
      this.effects.push({ kind: 'ink_splat', x: payload.x, y: payload.y, count, life: 0, maxLife: 0.45 });
    } else if (type === 'boss_spawn' || type === 'midboss_spawn') {
      const isMid = type === 'midboss_spawn';
      const info = _getBossInfo(payload.bossId, lang);
      const bName = info.name;
      const bTitle = info.title;
      const sub = lang === 'ja'
        ? (isMid ? '【中ボス襲来】' : '【大ボス襲来】')
        : (isMid ? '【小BOSS来袭】' : '【大BOSS来袭】');
      const dur = isMid ? 1.2 : (vfx === 'low' ? 1.2 : 1.5);
      if (engine.metaSave.settings.shake && vfx !== 'low') {
        this.shakeTime = 0.22;
        this.shakeAmp = isMid ? 3.5 : 5;
      }
      const head = bTitle ? `${bTitle} ${bName}` : bName;
      this.bossIntro = {
        bossId: payload.bossId,
        isMidBoss: isMid,
        sub: info.quote ? `${sub} · 「${info.quote}」` : sub,
        text: lang === 'ja' ? `${head} 襲来！` : `${head} 来袭！`,
        timer: dur,
        maxTimer: dur,
      };
    } else if (type === 'boss_defeat') {
      const { name: bName } = _getBossInfo(payload.bossId, lang);
      const suffix = payload.defeatAnim === 'retreat'
        ? (lang === 'ja' ? '敗走！' : '败走！')
        : (lang === 'ja' ? '撃破！' : '阵斩！');
      this.effects.push({ kind: 'ink_splat', x: payload.x, y: payload.y, count: 16, life: 0, maxLife: 0.7 });
      this.banners.push({
        kind: 'calligraphy',
        text: `${bName} ${suffix}`,
        color: '#8A1F1F',
        goldBorder: true,
        life: 0,
        maxLife: 1.0,
      });
    } else if (type === 'boss_phase_quote') {
      const { name: bName } = _getBossInfo(payload.bossId, lang);
      this.banners.push({
        kind: 'calligraphy',
        text: `${bName} · ${lang === 'ja' ? '本気' : '怒涛阶段'}`,
        color: '#B3262A',
        goldBorder: true,
        life: 0,
        maxLife: 0.95,
      });
    } else if (type === 'hq_damage') {
      if (engine.metaSave.settings.shake) {
        this.shakeTime = 0.3;
        this.shakeAmp = 5;
      }
    } else if (type === 'bond_activate') {
      const bName = t(lang, `bonds.${payload.bond.id}.name`);
      const bEff = t(lang, `bonds.${payload.bond.id}.effect`);
      const prefix = lang === 'ja' ? '絆発動' : '羁绊发动';
      const points = (payload.members || [])
        .filter(m => m.cells && m.cells.length > 0)
        .map(m => ({
          x: m.cells.reduce((s, p) => s + p[0] + 0.5, 0) / m.cells.length,
          y: m.cells.reduce((s, p) => s + p[1] + 0.5, 0) / m.cells.length,
        }));
      this.effects.push({ kind: 'bond_burst', points, life: 0, maxLife: 1.35 });
      if (engine.metaSave.settings.shake && vfx !== 'low') {
        this.shakeTime = 0.22;
        this.shakeAmp = 4;
      }
      this.banners.push({
        kind: 'bond_banner',
        text: `✦ ${prefix} · ${bName} ✦`,
        sub: bEff,
        color: '#E7C35A',
        life: 0,
        maxLife: vfx === 'low' ? 1.0 : 1.65,
      });
    } else if (type === 'wuchao_burnt') {
      this.banners.push({ kind: 'bond', text: t(lang, 'battle.wuchaoBurnt'), color: '#E8742A', life: 0, maxLife: 1.2 });
    } else if (type === 'huarong') {
      this.banners.push({ kind: 'calligraphy', text: '華容道', color: '#2F7D5B', goldBorder: true, life: 0, maxLife: 0.9 });
    } else if (type === 'lubu_form') {
      const labels = ['', '方天画戟', '赤兎', '無双', '鬼神'];
      this.banners.push({ kind: 'calligraphy', text: labels[payload.form] || '呂布', color: '#8A1F1F', goldBorder: true, life: 0, maxLife: 0.9 });
    } else if (type === 'till_land') {
      this.effects.push({ kind: 'till_farmer', col: payload.col, row: payload.row, life: 0, maxLife: 1.05 });
    } else if (type === 'hoe_reward') {
      this.banners.push({ kind: 'bond', text: t(lang, 'battle.hoeWaveReward'), color: '#E7C35A', life: 0, maxLife: 1.3 });
    }
  }

  update(dt) {
    if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
    if (this.darkenTime > 0) this.darkenTime = Math.max(0, this.darkenTime - dt);
    if (this.bossIntro) {
      this.bossIntro.timer -= dt;
      if (this.bossIntro.timer <= 0) this.bossIntro = null;
    }

    // Flush batched damage numbers
    for (const [eid, b] of this.dmgBatchMap.entries()) {
      b.timer -= dt;
      if (b.timer <= 0) {
        this.damageTexts.push({
          x: b.x + (Math.random() - 0.5) * 0.2,
          y: b.y - 0.35,
          text: b.kind === 'crit' ? `${b.amount}!` : String(b.amount),
          color: b.kind === 'ult' ? '#E7C35A' : (b.kind === 'crit' ? '#B3262A' : '#1A1714'),
          scale: b.kind === 'ult' ? 1.25 : (b.kind === 'crit' ? 1.15 : 0.92),
          life: 0,
          maxLife: 0.6,
        });
        this.dmgBatchMap.delete(eid);
      }
    }

    for (let i = this.effects.length - 1; i >= 0; i--) {
      this.effects[i].life += dt;
      if (this.effects[i].life >= this.effects[i].maxLife) this.effects.splice(i, 1);
    }
    for (let i = this.damageTexts.length - 1; i >= 0; i--) {
      this.damageTexts[i].life += dt;
      if (this.damageTexts[i].life >= this.damageTexts[i].maxLife) this.damageTexts.splice(i, 1);
    }
    for (let i = this.banners.length - 1; i >= 0; i--) {
      this.banners[i].life += dt;
      if (this.banners[i].life >= this.banners[i].maxLife) this.banners.splice(i, 1);
    }
  }

  getShakeOffset() {
    if (this.shakeTime <= 0) return { dx: 0, dy: 0 };
    return {
      dx: (Math.random() - 0.5) * 2 * this.shakeAmp,
      dy: (Math.random() - 0.5) * 2 * this.shakeAmp,
    };
  }

  renderBondLines(ctx, engine, layout) {
    const { cellSize, offsetX, offsetY } = layout;
    if (!engine.activeBonds.length) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(201, 162, 39, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    for (const b of engine.activeBonds) {
      const centers = [];
      for (const mId of b.members) {
        const f = engine.formedGenerals.find(x => x.generalId === mId);
        if (f) {
          const cx = f.cells.reduce((s, p) => s + p[0] + 0.5, 0) / f.cells.length;
          const cy = f.cells.reduce((s, p) => s + p[1] + 0.5, 0) / f.cells.length;
          centers.push({ x: offsetX + cx * cellSize, y: offsetY + cy * cellSize });
        }
      }
      for (let i = 0; i < centers.length - 1; i++) {
        ctx.beginPath();
        ctx.moveTo(centers[i].x, centers[i].y);
        ctx.lineTo(centers[i + 1].x, centers[i + 1].y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  renderProjectilesAndEffects(ctx, engine, layout) {
    const { cellSize, offsetX, offsetY, width, height } = layout;

    // 1. Projectiles
    for (const p of engine.projectiles) {
      const px = offsetX + p.x * cellSize;
      const py = offsetY + p.y * cellSize;
      ctx.save();
      if (p.famed) {
        ctx.strokeStyle = '#7A3AA0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px - 6, py);
        ctx.lineTo(px, py);
        ctx.stroke();
      }
      if (p.kind === 'cannon') {
        const arc = Math.sin(p.progress * Math.PI) * 18;
        ctx.fillStyle = '#1A1714';
        ctx.beginPath();
        ctx.arc(px, py - arc, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'wind_blade') {
        ctx.strokeStyle = '#F4F1E8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, 7, -0.8, 0.8);
        ctx.stroke();
      } else if (p.kind === 'fire_feather') {
        ctx.fillStyle = '#E8742A';
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'dark_blade') {
        ctx.strokeStyle = '#7A3AA0';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, 7, -0.8, 0.8);
        ctx.stroke();
      } else {
        ctx.strokeStyle = p.color || '#1A1714';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px - 5, py);
        ctx.lineTo(px + 5, py);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Effects
    for (const fx of this.effects) {
      const tNorm = fx.life / fx.maxLife;
      const alpha = 1 - tNorm;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);

      if (fx.kind === 'blade') {
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.strokeStyle = fx.isCrit ? '#B3262A' : (fx.color || '#1A1714');
        ctx.lineWidth = (2.5 + (fx.level || 1) * 0.5) * (fx.isCrit ? 1.3 : 1);
        ctx.beginPath();
        ctx.arc(x2, y2, 18, ang - 0.9, ang + 0.9);
        ctx.stroke();
      } else if (fx.kind === 'spear' || fx.kind === 'matchlock' || fx.kind === 'twin_pistols') {
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = fx.famed ? '#7A3AA0' : (fx.kind === 'twin_pistols' ? '#4FA3FF' : (fx.color || '#1A1714'));
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      } else if (fx.kind === 'cannon_hit') {
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 1) * cellSize * (0.4 + 0.6 * tNorm);
        ctx.fillStyle = tNorm < 0.3 ? 'rgba(232, 116, 42, 0.5)' : 'rgba(26, 23, 20, 0.25)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ink_splat') {
        const cx = offsetX + fx.x * cellSize;
        const cy = offsetY + fx.y * cellSize;
        ctx.fillStyle = '#1A1714';
        for (let k = 0; k < fx.count; k++) {
          const a = (k / fx.count) * Math.PI * 2;
          const d = 18 * tNorm;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2.5 * (1 - tNorm * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'form_circle') {
        const minC = Math.min(...fx.cells.map(p => p[0]));
        const maxC = Math.max(...fx.cells.map(p => p[0]));
        const minR = Math.min(...fx.cells.map(p => p[1]));
        const maxR = Math.max(...fx.cells.map(p => p[1]));
        const cx = offsetX + ((minC + maxC + 1) / 2) * cellSize;
        const cy = offsetY + ((minR + maxR + 1) / 2) * cellSize;
        ctx.strokeStyle = '#1A1714';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, ((maxC - minC + 1) * cellSize) * 0.6, ((maxR - minR + 1) * cellSize) * 0.6, 0, 0, Math.PI * 2 * Math.min(1, tNorm * 2));
        ctx.stroke();
      } else if (fx.kind === 'till_farmer') {
        // Animated Straw-Hat Farmer (斗笠老农) swinging iron hoe onto the reclaimed farmland
        const cx = offsetX + (fx.col + 0.5) * cellSize;
        const cy = offsetY + (fx.row + 0.5) * cellSize;
        const swingCycle = (tNorm * 2.5) % 1;
        const chop = swingCycle < 0.5
          ? (-0.9 + 1.75 * (swingCycle / 0.5))
          : (0.85 - 1.75 * ((swingCycle - 0.5) / 0.5));
        const strike = swingCycle >= 0.40 && swingCycle <= 0.65;

        // Golden harvest ring pulse
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.28 + 0.45 * tNorm), 0, Math.PI * 2);
        ctx.stroke();

        // Soil clods flying on hoe impact
        if (strike || tNorm > 0.2) {
          ctx.fillStyle = '#7A5A36';
          for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2 + swingCycle * 2;
            const d = cellSize * (0.12 + 0.42 * swingCycle);
            const jump = Math.sin(swingCycle * Math.PI) * 10;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * d, cy + Math.sin(ang) * d - jump, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Farmer chibi sprite
        const s = cellSize / 52;
        ctx.save();
        ctx.translate(cx - 4 * s, cy + 2 * s);
        ctx.scale(s, s);
        ctx.strokeStyle = '#1A1714';
        ctx.lineWidth = 1.6;
        // Indigo hemp tunic body
        ctx.fillStyle = '#3B5368';
        ctx.fillRect(-5, -2, 10, 11);
        ctx.strokeRect(-5, -2, 10, 11);
        // Head
        ctx.fillStyle = '#E8C9A0';
        ctx.beginPath();
        ctx.arc(0, -6, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Woven straw hat (斗笠)
        ctx.fillStyle = '#D8B86A';
        ctx.beginPath();
        ctx.moveTo(-10, -7);
        ctx.lineTo(0, -15);
        ctx.lineTo(10, -7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Swinging hoe in hand
        ctx.translate(4, 1);
        ctx.rotate(chop);
        ctx.strokeStyle = '#6A4424';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(14, -4);
        ctx.stroke();
        // Iron hoe blade
        ctx.fillStyle = '#4A433C';
        ctx.strokeStyle = '#1A1714';
        ctx.lineWidth = 1.4;
        ctx.fillRect(12, -4, 3.5, 8);
        ctx.strokeRect(12, -4, 3.5, 8);
        ctx.restore();
      } else if (fx.kind === 'east_wind') {
        const isFamed = !!fx.famed;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#6FD1A8';
        ctx.lineWidth = isFamed ? 2.6 : 1.8;
        for (let k = 0; k < fx.count; k++) {
          const sx = ((k * 89 + tNorm * 420) % width);
          const sy = ((k * 53 + Math.sin(tNorm * 8 + k) * 18) % height);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(sx + 16, sy - 6, sx + 28, sy);
          ctx.stroke();
        }
      } else if (fx.kind === 'levelup') {
        const cx = offsetX + (fx.cells.reduce((s, p) => s + p[0] + 0.5, 0) / fx.cells.length) * cellSize;
        const cy = offsetY + (fx.cells.reduce((s, p) => s + p[1] + 0.5, 0) / fx.cells.length) * cellSize;
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.5 + tNorm * 0.8), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'bond_burst' && fx.points?.length > 0) {
        // Golden connecting energy beams between bond members
        if (fx.points.length >= 2) {
          ctx.lineCap = 'round';
          for (let i = 0; i < fx.points.length; i++) {
            for (let j = i + 1; j < fx.points.length; j++) {
              const p1 = fx.points[i];
              const p2 = fx.points[j];
              const x1 = offsetX + p1.x * cellSize;
              const y1 = offsetY + p1.y * cellSize;
              const x2 = offsetX + p2.x * cellSize;
              const y2 = offsetY + p2.y * cellSize;
              ctx.strokeStyle = 'rgba(231, 195, 90, 0.55)';
              ctx.lineWidth = 7 * (1 - tNorm * 0.5);
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
              ctx.stroke();
              ctx.strokeStyle = '#FFF6D6';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
              ctx.stroke();
            }
          }
        }
        // Expanding double shockwave rings + radial sparks around each member
        for (const pt of fx.points) {
          const px = offsetX + pt.x * cellSize;
          const py = offsetY + pt.y * cellSize;
          ctx.strokeStyle = '#E7C35A';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.arc(px, py, cellSize * (0.4 + 1.4 * tNorm), 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#FFF4C2';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(px, py, cellSize * (0.2 + 0.9 * tNorm), 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#FFE27A';
          for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2 + tNorm * 1.6;
            const rad = cellSize * (0.35 + 1.15 * tNorm);
            ctx.beginPath();
            ctx.arc(px + Math.cos(ang) * rad, py + Math.sin(ang) * rad, 3 * (1 - tNorm * 0.4), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (fx.kind === 'petals') {
        ctx.fillStyle = '#F2A7B8';
        for (let k = 0; k < fx.count; k++) {
          const px = ((k * 71 + tNorm * 320) % width);
          const py = ((k * 43 + tNorm * 220) % height);
          ctx.beginPath();
          ctx.ellipse(px, py, 4, 2, k, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_liubei') {
        const isFamed = !!fx.famed;
        const fMult = isFamed ? 1.35 : 1.0;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        const r = cellSize * (1.2 + 2.2 * tNorm) * fMult;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 4 : 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        // Dual Swords X-slash
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tNorm * (isFamed ? Math.PI * 1.4 : 0.6));
        ctx.strokeStyle = isFamed ? '#FFE27A' : '#FFF4D2';
        ctx.lineWidth = isFamed ? 4.5 : 3.2;
        const len = cellSize * 0.95 * fMult;
        ctx.beginPath();
        ctx.moveTo(-len, -len); ctx.lineTo(len, len);
        ctx.moveTo(len, -len); ctx.lineTo(-len, len);
        ctx.stroke();
        ctx.restore();
      } else if (fx.kind === 'ult_guanyu') {
        const isFamed = !!fx.famed;
        const fMult = isFamed ? 1.25 : 1.0;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 2.2) * cellSize * fMult;
        // Giant crescent Guandao sweep
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#2F7D5B';
        ctx.lineWidth = isFamed ? 12 : 8;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.45 + 0.55 * tNorm), -2.2 + tNorm * 1.6, 0.4 + tNorm * 1.6);
        ctx.stroke();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.35 + 0.55 * tNorm), -2.0 + tNorm * 1.6, 0.2 + tNorm * 1.6);
        ctx.stroke();
      } else if (fx.kind === 'ult_zhangfei') {
        const isFamed = !!fx.famed;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 3) * cellSize * (isFamed ? 1.2 : 1.0);
        // Shockwave rings + zigzag serpent spear strike
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#B3262A';
        ctx.lineWidth = isFamed ? 5 : 3.5;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.25 + 0.75 * tNorm), 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = isFamed ? '#FFE27A' : '#1A1714';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x - 16, y - r * 0.6);
        ctx.lineTo(x + 12, y - r * 0.2);
        ctx.lineTo(x - 10, y + r * 0.15);
        ctx.lineTo(x + 4, y + r * 0.5);
        ctx.stroke();
      } else if (fx.kind === 'ult_zhaoyun' || fx.kind === 'ult_machao') {
        const isFamed = !!fx.famed;
        const isZy = fx.kind === 'ult_zhaoyun';
        ctx.strokeStyle = isFamed ? '#C07BFF' : (isZy ? '#E9F2FA' : '#FFE27A');
        ctx.lineWidth = isFamed ? 6 : 4;
        ctx.lineCap = 'round';
        for (const rPts of (fx.routes || [])) {
          if (rPts.length < 2) continue;
          ctx.beginPath();
          ctx.moveTo(offsetX + (rPts[0][0] + 0.5) * cellSize, offsetY + (rPts[0][1] + 0.5) * cellSize);
          for (let i = 1; i < rPts.length; i++) {
            ctx.lineTo(offsetX + (rPts[i][0] + 0.5) * cellSize, offsetY + (rPts[i][1] + 0.5) * cellSize);
          }
          ctx.stroke();
        }
        // Streaking silver-gold spearheads along mid-route
        const pt = fx.routes?.[0]?.[Math.min(fx.routes[0].length - 1, Math.floor(tNorm * fx.routes[0].length))];
        if (pt) {
          ctx.fillStyle = isFamed ? '#FFE27A' : '#FFFFFF';
          ctx.beginPath();
          ctx.arc(offsetX + (pt[0] + 0.5) * cellSize, offsetY + (pt[1] + 0.5) * cellSize, isFamed ? 9 : 6, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_huangzhong') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 7 : 4.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6D6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.fillStyle = isFamed ? '#FFE27A' : '#E8742A';
        ctx.beginPath();
        ctx.arc(x2, y2, (12 + 12 * tNorm) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_zhugeliang') {
        const isFamed = !!fx.famed;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // White Feather Fan sweeping gusts & Bagua ring
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#6FD1A8';
        ctx.lineWidth = isFamed ? 4 : 2.8;
        const r = cellSize * (1.0 + 3.2 * tNorm) * (isFamed ? 1.3 : 1);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        if (isFamed) {
          ctx.strokeStyle = '#FFE27A';
          ctx.strokeRect(cx - r * 0.5, cy - r * 0.5, r, r);
        }
      } else if (fx.kind === 'ult_zhouyu') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        // 5 vibrating Guqin musical fire strings to target
        for (let s = -2; s <= 2; s++) {
          ctx.strokeStyle = (isFamed && s % 2 === 0) ? '#C07BFF' : '#E8742A';
          ctx.lineWidth = isFamed ? 2.4 : 1.6;
          ctx.beginPath();
          ctx.moveTo(x1, y1 + s * 3);
          const wave = Math.sin(tNorm * Math.PI * 6 + s) * 14;
          ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 + wave + s * 4, x2, y2 + s * 3);
          ctx.stroke();
        }
        ctx.fillStyle = isFamed ? 'rgba(192, 123, 255, 0.35)' : 'rgba(232, 116, 42, 0.38)';
        ctx.beginPath();
        ctx.arc(x2, y2, cellSize * (0.8 + 1.4 * tNorm) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_simayi') {
        const isFamed = !!fx.famed;
        const cx = width * 0.5;
        const cy = height * 0.45;
        // Black Feather Fan dark eclipse seal + radiating purple shadow chains
        ctx.strokeStyle = isFamed ? '#FFE27A' : '#7A3AA0';
        ctx.lineWidth = isFamed ? 4 : 2.8;
        for (let k = 0; k < 8; k++) {
          const ang = (k / 8) * Math.PI * 2 + tNorm * 0.8;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(ang) * width * 0.55, cy + Math.sin(ang) * height * 0.45);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (1.2 + tNorm * 2.2) * (isFamed ? 1.25 : 1), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'ult_nobunaga') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const y1 = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // 3-stage matchlock musket volley tracers across battlefield
        for (let k = 0; k < 7; k++) {
          const tx = offsetX + ((k + 0.5) / 7) * 7 * cellSize;
          const ty = offsetY + (((k * 3 + (fx.round || 0) * 2) % 9) + 0.5) * cellSize;
          ctx.strokeStyle = isFamed ? '#C07BFF' : '#E8742A';
          ctx.lineWidth = isFamed ? 4.2 : 2.6;
          ctx.beginPath();
          ctx.moveTo(x1, y1); ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.fillStyle = isFamed ? '#FFE27A' : '#FFAD5A';
          ctx.beginPath();
          ctx.arc(tx, ty, 7 * (1 - tNorm * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_shingen') {
        const isFamed = !!fx.famed;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // Gunbai war fan shockwave sweeping upward across enemy lines
        const sweepY = offsetY + (9 - tNorm * 9) * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#B3262A';
        ctx.lineWidth = isFamed ? 8 : 5;
        ctx.beginPath();
        ctx.moveTo(offsetX, sweepY);
        ctx.lineTo(offsetX + 7 * cellSize, sweepY);
        ctx.stroke();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.8 + tNorm * 2.5) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'ult_kenshin') {
        const isFamed = !!fx.famed;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 2.5) * cellSize * (isFamed ? 1.25 : 1);
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#8EC5E8';
        ctx.lineWidth = isFamed ? 4.5 : 3.2;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.4 + 0.6 * tNorm), 0, Math.PI * 2);
        ctx.stroke();
        // Spinning katana star-slashes
        const rays = isFamed ? 7 : 4;
        for (let k = 0; k < rays; k++) {
          const a = (k / rays) * Math.PI + tNorm * 2.5;
          ctx.strokeStyle = k % 2 === 0 ? '#FFFFFF' : (isFamed ? '#FFE27A' : '#8EC5E8');
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(a) * r * 0.7, y - Math.sin(a) * r * 0.7);
          ctx.lineTo(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_yukimura') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#C22A22';
        ctx.lineWidth = isFamed ? 7 : 4.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.stroke();
        // Cross-spear (十文字枪) flare at target
        ctx.strokeStyle = '#FFE27A';
        ctx.lineWidth = 3;
        const arm = 16 * (isFamed ? 1.35 : 1);
        ctx.beginPath();
        ctx.moveTo(x2 - arm, y2 - arm); ctx.lineTo(x2 + arm, y2 + arm);
        ctx.moveTo(x2 + arm, y2 - arm); ctx.lineTo(x2 - arm, y2 + arm);
        ctx.stroke();
      } else if (fx.kind === 'ult_masamune' && fx.points?.length > 1) {
        const isFamed = !!fx.famed;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#4FA3FF';
        ctx.lineWidth = isFamed ? 5 : 3.2;
        ctx.beginPath();
        ctx.moveTo(offsetX + fx.points[0].x * cellSize, offsetY + fx.points[0].y * cellSize);
        for (let i = 1; i < fx.points.length; i++) {
          ctx.lineTo(offsetX + fx.points[i].x * cellSize, offsetY + fx.points[i].y * cellSize);
        }
        ctx.stroke();
        ctx.strokeStyle = '#FFF6D6';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else if (fx.kind === 'ult_tadakatsu') {
        const isFamed = !!fx.famed;
        ctx.fillStyle = isFamed ? 'rgba(192, 123, 255, 0.35)' : 'rgba(201, 162, 39, 0.35)';
        if (fx.isRow) {
          const ry = offsetY + (fx.index + 0.5) * cellSize;
          ctx.fillRect(offsetX, offsetY + fx.index * cellSize, 7 * cellSize, cellSize);
          ctx.strokeStyle = '#FFE27A';
          ctx.lineWidth = isFamed ? 6 : 4;
          ctx.beginPath();
          ctx.moveTo(offsetX, ry); ctx.lineTo(offsetX + 7 * cellSize, ry);
          ctx.stroke();
        } else {
          const rx = offsetX + (fx.index + 0.5) * cellSize;
          ctx.fillRect(offsetX + fx.index * cellSize, offsetY, cellSize, 10 * cellSize);
          ctx.strokeStyle = '#FFE27A';
          ctx.lineWidth = isFamed ? 6 : 4;
          ctx.beginPath();
          ctx.moveTo(rx, offsetY); ctx.lineTo(rx, offsetY + 10 * cellSize);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_hideyoshi') {
        const isFamed = !!fx.famed;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // Golden Sunburst & One-Night Castle rising shockwave
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 4 : 3;
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * cellSize * (1.2 + tNorm), cy + Math.sin(a) * cellSize * (1.2 + tNorm));
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_ieyasu') {
        const isFamed = !!fx.famed;
        // Tokugawa Aoi sacred barrier dome over HQ & board
        const cx = width * 0.5;
        const cy = offsetY + 9 * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 5 : 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (1.5 + tNorm * 2.5) * (isFamed ? 1.25 : 1), Math.PI, 0);
        ctx.stroke();
      } else if (fx.kind === 'ult_yoshihiro') {
        const isFamed = !!fx.famed;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        if (fx.phase === 'pull') {
          ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(x, y, cellSize * 2.4 * (1 - tNorm * 0.7), 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = isFamed ? 'rgba(192, 123, 255, 0.42)' : 'rgba(232, 116, 42, 0.45)';
          ctx.beginPath();
          ctx.arc(x, y, cellSize * (0.8 + 1.8 * tNorm) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_weiyan') {
        for (const pt of (fx.targets || [])) {
          const x = offsetX + pt.x * cellSize;
          const y = offsetY + pt.y * cellSize;
          ctx.strokeStyle = '#6E3B3B';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(x - 18, y - 18);
          ctx.lineTo(x + 18, y + 18);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_jiangwei') {
        const fxX = offsetX + fx.fromX * cellSize;
        const fxY = offsetY + fx.fromY * cellSize;
        const tx = offsetX + fx.toX * cellSize;
        const ty = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = '#3E9B8E';
        ctx.lineWidth = 3;
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.moveTo(fxX + k * 6, fxY + k * 6);
          ctx.lineTo(tx + k * 8, ty + k * 8);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_pangtong') {
        const pts = fx.targets || [];
        ctx.strokeStyle = '#2B2622';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < pts.length - 1; i++) {
          ctx.beginPath();
          ctx.moveTo(offsetX + pts[i].x * cellSize, offsetY + pts[i].y * cellSize);
          ctx.lineTo(offsetX + pts[i + 1].x * cellSize, offsetY + pts[i + 1].y * cellSize);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_katsuie' || fx.kind === 'ult_zhangliao') {
        const cx = offsetX + fx.fromX * cellSize;
        const cy = offsetY + fx.fromY * cellSize;
        ctx.strokeStyle = fx.kind === 'ult_katsuie' ? '#B3262A' : '#3B6EA5';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (1.0 + tNorm * 2.2), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'ult_toshiie') {
        const fxX = offsetX + fx.fromX * cellSize;
        const fxY = offsetY + fx.fromY * cellSize;
        const tx = offsetX + fx.toX * cellSize;
        const ty = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = '#C23A2B';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(fxX, fxY);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      } else if (fx.kind === 'ult_nagahide') {
        const cx = offsetX + fx.fromX * cellSize;
        const cy = offsetY + fx.fromY * cellSize;
        ctx.fillStyle = 'rgba(201, 162, 39, 0.45)';
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.6 + tNorm * 1.4), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_yoshitaka') {
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        ctx.fillStyle = 'rgba(59, 110, 165, 0.42)';
        ctx.beginPath();
        ctx.arc(x, y, cellSize * (0.8 + tNorm * 1.8), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_kazumasu') {
        const fxX = offsetX + fx.fromX * cellSize;
        const fxY = offsetY + fx.fromY * cellSize;
        const tx = offsetX + fx.toX * cellSize;
        const ty = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = '#E8742A';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(fxX, fxY);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      } else if (fx.kind === 'wolf_eyes') {
        ctx.fillStyle = '#E7C35A';
        ctx.beginPath();
        ctx.ellipse(width * 0.42, height * 0.25, 14, 5, -0.2, 0, Math.PI * 2);
        ctx.ellipse(width * 0.58, height * 0.25, 14, 5, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // 3. Damage Texts
    for (const d of this.damageTexts) {
      const tNorm = d.life / d.maxLife;
      const px = offsetX + d.x * cellSize;
      const py = offsetY + d.y * cellSize - tNorm * 22;
      ctx.save();
      ctx.globalAlpha = 1 - tNorm;
      ctx.font = `bold ${Math.round(13 * d.scale)}px "LXGW WenKai", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#EFE4CC';
      ctx.strokeText(d.text, px, py);
      ctx.fillStyle = d.color;
      ctx.fillText(d.text, px, py);
      ctx.restore();
    }

    // 4. Sima Yi screen darken
    if (this.darkenTime > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(26, 23, 20, 0.38)';
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // 5. Low HP red vignette pulse
    if (engine.hp === 1 && engine.mode !== 'training') {
      const pulse = 0.12 + 0.12 * Math.sin(engine.battleTime * 5);
      ctx.save();
      ctx.strokeStyle = `rgba(179, 38, 42, ${pulse})`;
      ctx.lineWidth = 14;
      ctx.strokeRect(0, 0, width, height);
      ctx.restore();
    }

    // 6. Calligraphy & Bond Banners (<= 1s)
    for (const b of this.banners) {
      const tNorm = b.life / b.maxLife;
      const alpha = tNorm < 0.15 ? tNorm / 0.15 : (tNorm > 0.78 ? (1 - tNorm) / 0.22 : 1);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      if (b.kind === 'bond_banner') {
        const bw = width * 0.84;
        const bh = 60;
        const bx = (width - bw) * 0.5;
        const by = height * 0.22;
        const glow = ctx.createRadialGradient(width * 0.5, by + bh * 0.5, 10, width * 0.5, by + bh * 0.5, bw * 0.6);
        glow.addColorStop(0, 'rgba(231, 195, 90, 0.35)');
        glow.addColorStop(1, 'rgba(231, 195, 90, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, by - 24, width, bh + 48);

        ctx.fillStyle = 'rgba(26, 20, 15, 0.92)';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = '#C9A227';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(bx, by, bw, bh);
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 3, by + 3, bw - 6, bh - 6);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F7D76A';
        ctx.font = 'bold 19px "Yuji Syuku", serif';
        ctx.fillText(b.text, width * 0.5, by + 22);
        if (b.sub) {
          ctx.fillStyle = '#F7EFE0';
          ctx.font = '12px "LXGW WenKai", sans-serif';
          ctx.fillText(b.sub, width * 0.5, by + 44);
        }
      } else if (b.kind === 'calligraphy' || b.kind === 'ult') {
        if (b.famed) {
          ctx.fillStyle = 'rgba(50, 22, 71, 0.92)';
          ctx.fillRect(width * 0.14, height * 0.17, width * 0.72, 56);
          ctx.strokeStyle = '#E7C35A';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(width * 0.14, height * 0.17, width * 0.72, 56);
          ctx.strokeStyle = '#C07BFF';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(width * 0.14 + 3, height * 0.17 + 3, width * 0.72 - 6, 50);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#FFE27A';
          ctx.font = 'bold 24px "Yuji Syuku", serif';
          ctx.fillText(b.text, width * 0.5, height * 0.17 + 22);
          ctx.fillStyle = '#E5B8FF';
          ctx.font = 'bold 11px "LXGW WenKai", sans-serif';
          ctx.fillText(b.sub || '✦ 名器解放 ✦', width * 0.5, height * 0.17 + 43);
        } else {
          ctx.fillStyle = 'rgba(239, 228, 204, 0.85)';
          ctx.strokeStyle = '#C9A227';
          ctx.lineWidth = 2;
          ctx.fillRect(width * 0.18, height * 0.18, width * 0.64, 46);
          ctx.strokeRect(width * 0.18, height * 0.18, width * 0.64, 46);
          ctx.font = `bold 26px "Yuji Syuku", serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = b.color;
          ctx.fillText(b.text, width * 0.5, height * 0.18 + 23);
        }
      } else {
        ctx.fillStyle = 'rgba(43, 38, 34, 0.9)';
        ctx.fillRect(width * 0.12, height * 0.10, width * 0.76, 30);
        ctx.strokeStyle = '#C9A227';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(width * 0.12, height * 0.10, width * 0.76, 30);
        ctx.fillStyle = '#E7C35A';
        ctx.font = 'bold 14px "LXGW WenKai", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.text, width * 0.5, height * 0.10 + 15);
      }
      ctx.restore();
    }

    // 7. Non-blocking Animated Center Boss Warning Ribbon + Shockwaves
    if (this.bossIntro) {
      const bi = this.bossIntro;
      const p = Math.max(0, Math.min(1, 1 - bi.timer / bi.maxTimer));
      const alpha = p < 0.14 ? p / 0.14 : (p > 0.78 ? (1 - p) / 0.22 : 1);
      const pop = p < 0.16 ? (1.28 - 0.28 * (p / 0.16)) : 1.0;
      const cx = width * 0.5;
      const cy = height * 0.46;
      const bh = 68;

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);

      // Expanding crimson/gold shockwave rings
      ctx.strokeStyle = bi.isMidBoss ? 'rgba(231, 195, 90, 0.75)' : 'rgba(214, 59, 47, 0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, 30 + p * width * 0.42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 226, 122, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 14 + p * width * 0.28, 0, Math.PI * 2);
      ctx.stroke();

      // Tapered center ink-crimson gradient ribbon (does NOT cover full screen)
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, 'rgba(26, 18, 14, 0)');
      grad.addColorStop(0.16, 'rgba(26, 18, 14, 0.88)');
      grad.addColorStop(0.84, 'rgba(26, 18, 14, 0.88)');
      grad.addColorStop(1, 'rgba(26, 18, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, cy - bh * 0.5, width, bh);

      // Top & bottom glowing warning borders
      const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
      lineGrad.addColorStop(0, 'rgba(201, 162, 39, 0)');
      lineGrad.addColorStop(0.2, bi.isMidBoss ? '#C9A227' : '#D63B2F');
      lineGrad.addColorStop(0.5, '#FFE27A');
      lineGrad.addColorStop(0.8, bi.isMidBoss ? '#C9A227' : '#D63B2F');
      lineGrad.addColorStop(1, 'rgba(201, 162, 39, 0)');
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, cy - bh * 0.5); ctx.lineTo(width, cy - bh * 0.5);
      ctx.moveTo(0, cy + bh * 0.5); ctx.lineTo(width, cy + bh * 0.5);
      ctx.stroke();

      // Animated horizontal speed streaks
      for (let k = 0; k < 6; k++) {
        const dir = k % 2 === 0 ? 1 : -1;
        const sx = ((k * 0.23 + p * 1.4 * dir + 2) % 1) * width;
        const sy = cy - bh * 0.36 + (k / 5) * bh * 0.72;
        ctx.strokeStyle = k % 2 === 0 ? 'rgba(231, 195, 90, 0.42)' : 'rgba(214, 59, 47, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx - 24, sy);
        ctx.lineTo(sx + 24, sy);
        ctx.stroke();
      }

      // Pop-in Warning Text
      ctx.translate(cx, cy);
      ctx.scale(pop, pop);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillStyle = bi.isMidBoss ? '#FFE27A' : '#FF7666';
      ctx.font = 'bold 12px "LXGW WenKai", sans-serif';
      ctx.fillText(bi.sub, 0, -16);

      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#1A1714';
      ctx.font = 'bold 22px "Yuji Syuku", serif';
      ctx.strokeText(bi.text, 0, 10);
      ctx.fillStyle = '#FFE27A';
      ctx.fillText(bi.text, 0, 10);

      ctx.restore();
    }
  }
}


// === src/ui/battleView.js ===
function mountBattleView(container, app, { engineSnapshot = null, battleConfig = null }) {
  const save = app.save;
  const lang = save.language;
  const fx = new FXManager();

  let engine;
  let bgmTheme = 'sg';
  const onEngineEvent = (type, payload) => {
    fx.handleEvent(type, payload, engine);
    if (type === 'recruit' || type === 'place') audio.playSfx('place');
    else if (type === 'merge' || type === 'exp_levelup' || type === 'feed') audio.playSfx('merge');
    else if (type === 'form_general') audio.playSfx('form');
    else if (type === 'bond_activate') audio.playSfx('bond');
    else if (type === 'sell') audio.playSfx('sell');
    else if (type === 'till_land') audio.playSfx('till');
    else if (type === 'hoe_reward') audio.playSfx('merge');
    else if (type === 'ult_cast') audio.playSfx('ult');
    else if (type === 'boss_spawn') {
      audio.playSfx('boss');
      audio.playBgm(resolveBattleBgmTheme(engine, { bossActive: true }));
      if (payload.isStory && save.settings.bossIntro !== false) {
        _showStoryBossIntro(payload.bossId);
      }
    } else if (type === 'midboss_spawn') {
      audio.playSfx('boss');
      if (payload.isStory && save.settings.bossIntro !== false) {
        _showStoryBossIntro(payload.bossId);
      }
    } else if (type === 'story_dialogue') {
      _showStoryDialogue(payload.key, { midWave: !!payload.midWave });
    } else if (type === 'boss_phase_quote') {
      const bSpec = STORY_BOSSES[payload.bossId];
      const line = bSpec?.lines?.[payload.lineKey];
      if (line) app.toast(`${bSpec.name[lang] || bSpec.name.zh}：${line[lang] || line.zh}`);
    } else if (type === 'wave_start') {
      audio.playSfx('wave_start');
      audio.playBgm(resolveBattleBgmTheme(engine, { bossActive: false }));
    }
    else if (type === 'hq_damage') audio.playSfx('hq_damage');
    else if (type === 'enemy_die') audio.playSfx('enemy_die');
    else if (type === 'atk_fx') {
      if (payload.isCrit) audio.playSfx('crit');
      else if (payload.kind === 'blade') audio.playSfx('blade');
      else if (payload.kind === 'spear') audio.playSfx('spear');
      else if (payload.kind?.includes('bow') || payload.kind?.includes('wind') || payload.kind?.includes('fire') || payload.kind?.includes('dark')) audio.playSfx('bow');
      else if (payload.kind?.includes('cannon') || payload.kind === 'matchlock' || payload.kind === 'twin_pistols') audio.playSfx('cannon');
    } else if (type === 'kit_offer') _openKitModal();
    else if (type === 'kit_pick_char') _openPickCharModal();
    else if (type === 'battle_end') {
      audio.playSfx(payload.result === 'win' ? 'win' : 'lose');
      if (engine.mode === 'story' && engine.chapterId) {
        const endKey = payload.result === 'win'
          ? (payload.isIfEnding && STORY_DIALOGUES[engine.chapterId]?.win_if ? 'win_if' : 'win')
          : 'lose';
        _showStoryDialogue(endKey, {
          midWave: false,
          forceShow: true,
          onDone: () => _openSettlementModal(payload),
        });
      } else {
        _openSettlementModal(payload);
      }
    }
  };

  if (engineSnapshot) {
    engine = BattleEngine.deserialize(engineSnapshot, save, onEngineEvent);
  } else {
    engine = new BattleEngine({ ...battleConfig, metaSave: save, onEvent: onEngineEvent });
    engine.saveProgress();
  }

  // BGM selection
  audio.playBgm(resolveBattleBgmTheme(engine));

  let speedMult = 1;
  let paused = false;
  let destroyed = false;
  let rafId = 0;
  let lastTime = performance.now();
  let accum = 0;
  let autoSaveTimer = 0;
  let autoRecruit = false;
  let autoRecruitTimer = 0;
  let autoMerge = false;

  const uiState = {
    dragState: null, // { source, tile, clientX, clientY, isTouch, startX, startY, active }
    dragMergeTargets: [],
    selectedUnit: null, // { kind:'formed', key } | { kind:'troop'|'name', col, row }
    selectedBenchIdx: null,
    selectedBondId: null,
    placingFence: false,
    placingHoe: false,
  };

  container.innerHTML = `
    <div class="battle-root">
      <div class="battle-topbar">
        <div class="top-left">
          <div class="hp-seals" id="hud-hp"></div>
          <div class="food-pill">糧 <strong id="hud-food">0</strong></div>
        </div>
        <div class="top-mid">
          <div class="map-title-sm">${engine.mode === 'story' && engine.chapter ? (engine.chapter.title[lang] || engine.chapter.title.zh) : t(lang, `maps.${engine.mapId}.name`)}</div>
          <div class="wave-label" id="hud-wave"></div>
        </div>
        <div class="top-right">
          <button class="hud-icon-btn hud-auto-merge-btn" id="btn-auto-merge" title="${t(lang, 'battle.autoMerge')}">${t(lang, 'battle.autoMergeShort')}</button>
          <button class="hud-icon-btn" id="btn-speed">×1</button>
          <button class="hud-icon-btn" id="btn-pause">${icon('pause')}</button>
        </div>
      </div>

      <div class="battle-stage-wrap" id="stage-wrap">
        <canvas id="battle-canvas"></canvas>
        <div id="drag-ghost" class="drag-ghost hidden"><canvas width="56" height="56"></canvas></div>
        <div class="bonds-float-strip" id="hud-bonds"></div>
        <div class="ults-float-strip" id="hud-ults"></div>
        <div class="story-obj-pill hidden" id="hud-story-obj"></div>
        <div id="bond-popover-slot"></div>
        <div id="story-dialogue-slot"></div>
        <div id="story-boss-intro-slot"></div>
      </div>

      <div class="battle-bottombar">
        <div class="bench-row" id="hud-bench"></div>
        <div class="bottom-actions">
          <div id="temp-tile-wrap" class="temp-tile-wrap hidden">
            <small>${t(lang, 'story.tempTileLabel')}</small>
            <canvas id="temp-tile-cv" width="38" height="38"></canvas>
          </div>
          <div id="preview-wrap" class="preview-wrap hidden">
            <small>${t(lang, 'battle.nextTile')}</small>
            <canvas id="preview-tile-cv" width="34" height="34"></canvas>
          </div>
          <button class="btn-primary recruit-btn" id="btn-recruit">
            <span>${t(lang, 'battle.recruit')}</span>
            <small id="hud-recruit-cost">10</small>
          </button>
          <button class="btn-secondary auto-recruit-btn" id="btn-auto-recruit">${t(lang, 'battle.autoRecruit')}</button>
          <button class="btn-secondary hoe-btn" id="btn-hoe"></button>
          <button class="btn-secondary prep-btn hidden" id="btn-prep"></button>
          <button class="btn-secondary start-wave-btn" id="btn-start-wave">${t(lang, 'battle.startWave')}</button>
          <button class="btn-primary story-act-btn hidden" id="btn-story-action"></button>
          ${(engine.map.gimmick === 'fence' || engine.chapter?.mechanics?.fences) ? `<button class="btn-secondary fence-btn" id="btn-fence">${t(lang, 'battle.placeFence', { left: 3 })}</button>` : ''}
        </div>
      </div>

      <div id="battle-detail-slot"></div>
      <div id="battle-modal-slot"></div>
    </div>
  `;

  const canvas = container.querySelector('#battle-canvas');
  const ctx = canvas.getContext('2d');
  const stageWrap = container.querySelector('#stage-wrap');
  const dragGhost = container.querySelector('#drag-ghost');
  const dragGhostCv = dragGhost.querySelector('canvas');
  const recBtn = container.querySelector('#btn-recruit');

  const drawHiDpiTile = (cv, cssSize, tile, opts) => {
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const pw = Math.round(cssSize * dpr);
    if (cv.width !== pw || cv.height !== pw) {
      cv.width = pw;
      cv.height = pw;
      cv.style.width = `${cssSize}px`;
      cv.style.height = `${cssSize}px`;
    }
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, cssSize, cssSize);
    drawSingleTile(c, tile, 0, 0, cssSize, opts);
  };

  const setRecruitSellMode = (active, sellVal = 0) => {
    if (active) {
      recBtn.classList.add('sell-mode');
      recBtn.disabled = false;
      recBtn.innerHTML = `<span>${t(lang, 'battle.sellHint', { val: sellVal })}</span>`;
    } else {
      recBtn.classList.remove('sell-mode', 'sell-hover');
      recBtn.innerHTML = `<span>${t(lang, 'battle.recruit')}</span><small id="hud-recruit-cost"></small>`;
    }
  };

  let layout = { width: 364, height: 520, cellSize: 52, offsetX: 0, offsetY: 0, dpr: 1 };

  const resizeCanvas = () => {
    const rect = stageWrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const w = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    const cellSize = Math.max(16, Math.floor(Math.min(w / CONSTANTS.BOARD_COLS, h / CONSTANTS.BOARD_ROWS)));
    const boardW = cellSize * CONSTANTS.BOARD_COLS;
    const boardH = cellSize * CONSTANTS.BOARD_ROWS;

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    layout = {
      width: w,
      height: h,
      cellSize,
      offsetX: Math.floor((w - boardW) / 2),
      offsetY: Math.floor((h - boardH) / 2),
      dpr,
    };
  };

  window.addEventListener('resize', resizeCanvas);
  window.visualViewport?.addEventListener('resize', resizeCanvas);
  const stageResizeObs = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resizeCanvas()) : null;
  stageResizeObs?.observe(stageWrap);

  // ---------- HUD Sync ----------

  let lastHudSig = '';
  let lastBondsSig = '';
  let lastUltsSig = '';

  const renderBondPopover = () => {
    const slot = container.querySelector('#bond-popover-slot');
    if (!slot) return;
    if (!uiState.selectedBondId) {
      slot.innerHTML = '';
      return;
    }
    const bObj = BONDS.find(b => b.id === uiState.selectedBondId);
    if (!bObj) {
      slot.innerHTML = '';
      return;
    }
    const membersList = bObj.members
      ? bObj.members.map(id => t(lang, `generals.${id}.name`)).join(' · ')
      : (bObj.pool ? bObj.pool.map(id => t(lang, `generals.${id}.name`)).join(' / ') : '');
    slot.innerHTML = `
      <div class="bond-popover card-ink">
        <div class="bp-title">✦ ${t(lang, `bonds.${bObj.id}.name`)}</div>
        <div class="bp-effect">${t(lang, `bonds.${bObj.id}.effect`)}</div>
        ${membersList ? `<div class="bp-members">${membersList}</div>` : ''}
        <div class="bp-story">${t(lang, `bonds.${bObj.id}.story`)}</div>
      </div>
    `;
  };

  const syncHud = () => {
    // HP Seals
    const hpEl = container.querySelector('#hud-hp');
    const hpHtml = [];
    const hpBadge = engine.map.protectBadge || '主';
    const hpTitle = t(lang, `maps.${engine.map.id}.protectName`);
    for (let i = 0; i < engine.maxHp; i++) {
      hpHtml.push(`<span class="hp-seal ${i < engine.hp ? 'alive' : 'dead'}" title="${hpTitle}">${hpBadge}</span>`);
    }
    if (engine.ieyasuShieldCharges > 0) {
      hpHtml.push(`<span class="hp-shield">盾×${engine.ieyasuShieldCharges}</span>`);
    }
    hpEl.innerHTML = hpHtml.join('');

    container.querySelector('#hud-food').textContent = String(engine.food);
    const waveEl = container.querySelector('#hud-wave');
    if (engine.phase === 'prep') {
      const prepStr = engine.mode === 'training' ? t(lang, 'mode.training') : t(lang, 'battle.prepTimer', { sec: Math.ceil(engine.prepTimer) });
      waveEl.textContent = `${engine.mode === 'endless' ? t(lang, 'battle.waveEndless', { cur: engine.wave }) : t(lang, 'battle.wave', { cur: engine.wave, max: engine.maxWaves })} · ${prepStr}`;
    } else {
      waveEl.textContent = engine.mode === 'endless'
        ? t(lang, 'battle.waveEndless', { cur: engine.wave })
        : t(lang, 'battle.wave', { cur: engine.wave, max: engine.maxWaves });
    }

    const startBtn = container.querySelector('#btn-start-wave');
    startBtn.style.display = (engine.phase === 'prep' && engine.mode === 'training') ? '' : 'none';

    const fenceBtn = container.querySelector('#btn-fence');
    if (fenceBtn) {
      fenceBtn.textContent = t(lang, 'battle.placeFence', { left: engine.gimmick.fencesRemaining });
      fenceBtn.classList.toggle('active', uiState.placingFence);
      fenceBtn.disabled = engine.gimmick.fencesRemaining <= 0;
    }

    const hoeBtn = container.querySelector('#btn-hoe');
    if (hoeBtn) {
      if (!engine.hasUntilledLand()) {
        hoeBtn.style.display = 'none';
        uiState.placingHoe = false;
      } else {
        hoeBtn.style.display = '';
        if (engine.hoes > 0) {
          hoeBtn.innerHTML = `${icon('hoe')} ${t(lang, 'battle.hoeBtn', { count: engine.hoes })}`;
          hoeBtn.disabled = engine.phase === 'ended' || engine.phase === 'kit';
        } else {
          hoeBtn.innerHTML = `${icon('hoe')} ${t(lang, 'battle.hoeBuyBtn', { cost: CONSTANTS.HOE_BUY_COST })}`;
          hoeBtn.disabled = engine.food < CONSTANTS.HOE_BUY_COST || engine.phase === 'ended' || engine.phase === 'kit';
        }
        hoeBtn.classList.toggle('active', uiState.placingHoe);
      }
    }

    const prepBtn = container.querySelector('#btn-prep');
    if (prepBtn) {
      const selIdx = uiState.selectedBenchIdx;
      const selTile = selIdx !== null ? engine.bench[selIdx] : null;
      if (engine.phase === 'prep' && engine.mode !== 'training') {
        const pCost = CONSTANTS.PREP_REROLL_COST;
        prepBtn.classList.remove('hidden');
        if (selTile) {
          prepBtn.textContent = t(lang, 'battle.prepReroll', { cost: pCost });
          prepBtn.disabled = engine.food < pCost;
        } else {
          prepBtn.textContent = lang === 'ja' ? '整備(牌選択)' : '整备(选字)';
          prepBtn.disabled = true;
        }
      } else if (engine.phase === 'prep' && selTile) {
        prepBtn.classList.remove('hidden');
        prepBtn.textContent = t(lang, 'battle.prepReroll', { cost: 0 });
        prepBtn.disabled = false;
      } else {
        prepBtn.classList.add('hidden');
      }
    }

    const cost = engine.getRecruitCost();
    if (!uiState.dragState?.active) {
      const costEl = container.querySelector('#hud-recruit-cost');
      if (costEl) costEl.textContent = engine.mode === 'training' ? t(lang, 'battle.freeCost') : `${cost} 糧`;
      recBtn.disabled = engine.isBenchFull() || engine.food < cost || engine.phase === 'ended' || engine.phase === 'kit';
    }

    // Story objective pill, tempTile, & special action button
    const storyObjEl = container.querySelector('#hud-story-obj');
    if (storyObjEl && engine.mode === 'story' && engine.storyState) {
      const ss = engine.storyState;
      const parts = [];
      if (ss.siegeGate?.active) {
        const pct = Math.max(0, Math.ceil((ss.siegeGate.hp / Math.max(1, ss.siegeGate.maxHp)) * 100));
        parts.push(`${t(lang, 'story.siegeGateHp')} ${pct}%${ss.siegeGate.vulnerable ? ` (${t(lang, 'story.siegeGateVulnerable')})` : ''}`);
      }
      if (ss.convoy?.active) {
        parts.push(`${t(lang, 'story.convoyHp')} ${ss.convoy.hp}/${ss.convoy.maxHp}`);
      }
      if (ss.sevenStarLamp?.active && engine.wave >= 21) {
        parts.push(t(lang, 'story.lampProgress', { n: ss.sevenStarLamp.litCount }));
      }
      if (ss.escapePath?.active && engine.wave >= 21) {
        parts.push(t(lang, 'story.escapeProgress', { n: ss.escapePath.segments }));
      }
      if (parts.length > 0) {
        storyObjEl.classList.remove('hidden');
        storyObjEl.textContent = parts.join(' · ');
      } else {
        storyObjEl.classList.add('hidden');
      }
    }

    const tempWrap = container.querySelector('#temp-tile-wrap');
    if (tempWrap) {
      if (engine.storyState?.tempTile) {
        tempWrap.classList.remove('hidden');
        const tCv = container.querySelector('#temp-tile-cv');
        drawHiDpiTile(tCv, 38, engine.storyState.tempTile, { pad: 2, skinId: save.activeSkin });
      } else {
        tempWrap.classList.add('hidden');
      }
    }

    const actBtn = container.querySelector('#btn-story-action');
    if (actBtn) {
      const act = engine.storyState?.specialAction;
      if (act && !act.used) {
        actBtn.classList.remove('hidden');
        actBtn.textContent = act.label?.[lang] || act.label?.zh || act.id;
        actBtn.disabled = act.cost > 0 && engine.food < act.cost;
      } else {
        actBtn.classList.add('hidden');
      }
    }

    // Zhuge Liang next preview
    const previewWrap = container.querySelector('#preview-wrap');
    if (engine.hasGeneralOnBoard('zhugeliang') && engine.nextPreviewChar) {
      previewWrap.classList.remove('hidden');
      const pCv = container.querySelector('#preview-tile-cv');
      drawHiDpiTile(pCv, 34, {
        char: engine.nextPreviewChar.char,
        kind: engine.nextPreviewChar.kind,
        troopType: engine.nextPreviewChar.troopType,
        level: 1,
        hasLevel: engine.nextPreviewChar.kind === 'troop',
      }, { pad: 2, skinId: save.activeSkin });
    } else {
      previewWrap.classList.add('hidden');
    }

    // Active Bonds floating pills (bottom-left above bench)
    const bondsEl = container.querySelector('#hud-bonds');
    if (uiState.selectedBondId && !engine.activeBonds.some(b => b.bond.id === uiState.selectedBondId)) {
      uiState.selectedBondId = null;
      renderBondPopover();
    }
    const bondsSig = engine.activeBonds.map(b => b.bond.id).join(',') + '|' + (uiState.selectedBondId || '');
    if (bondsSig !== lastBondsSig) {
      lastBondsSig = bondsSig;
      bondsEl.innerHTML = engine.activeBonds.map(b => `
        <button type="button" class="hud-bond-pill ${uiState.selectedBondId === b.bond.id ? 'active' : ''}" data-bond-id="${b.bond.id}">
          ✦ ${t(lang, `bonds.${b.bond.id}.name`)}
        </button>
      `).join('');
      bondsEl.querySelectorAll('[data-bond-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const bid = btn.dataset.bondId;
          uiState.selectedBondId = uiState.selectedBondId === bid ? null : bid;
          audio.playSfx('click');
          renderBondPopover();
          syncHud();
        });
      });
    }

    // Manual Ult floating pills
    const ultsEl = container.querySelector('#hud-ults');
    if (save.settings.ultMode === 'manual') {
      const readyUnits = engine.formedGenerals.filter(f => {
        const g = GENERAL_MAP[f.generalId];
        const st = engine.unitStates[f.key];
        return (g.isMain || f.level >= 5) && st && st.ultCd <= 0;
      });
      const ultsSig = readyUnits.map(f => f.key).join(',');
      if (ultsSig !== lastUltsSig) {
        lastUltsSig = ultsSig;
        ultsEl.innerHTML = readyUnits.map(f => `
          <button type="button" class="ult-ready-btn" data-cast-ult="${f.key}">
            ${GENERAL_MAP[f.generalId].glyphs.join('')} · ${t(lang, 'battle.ultReady')}
          </button>
        `).join('');
        ultsEl.querySelectorAll('[data-cast-ult]').forEach(b => {
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            engine.triggerUlt(b.dataset.castUlt);
            syncHud();
          });
        });
      }
    } else if (lastUltsSig !== '') {
      lastUltsSig = '';
      ultsEl.innerHTML = '';
    }

    // Bench slots (re-render when signature changes)
    const sig = engine.bench.map(t => (t ? `${t.id}:${t.level}:${engine.bondHintChars.has(t.char) ? 1 : 0}` : '_')).join(',') + `|${save.activeSkin}|sel:${uiState.selectedBenchIdx}`;
    if (sig !== lastHudSig) {
      lastHudSig = sig;
      const benchEl = container.querySelector('#hud-bench');
      benchEl.innerHTML = engine.bench.map((tile, idx) => `
        <div class="bench-slot ${uiState.selectedBenchIdx === idx && tile ? 'selected' : ''}" data-bench-idx="${idx}">
          ${tile ? `<canvas width="46" height="46" data-bench-cv="${idx}"></canvas>` : ''}
        </div>
      `).join('');

      benchEl.querySelectorAll('[data-bench-cv]').forEach(cv => {
        const idx = parseInt(cv.dataset.benchCv, 10);
        const tile = engine.bench[idx];
        if (tile) {
          if (document.fonts && !document.fonts.check('bold 24px "Yuji Syuku"', tile.char)) {
            document.fonts.load('bold 24px "Yuji Syuku"', tile.char).then(() => {
              if (!destroyed) lastHudSig = '';
            }).catch(() => {});
          }
          drawHiDpiTile(cv, 46, tile, {
            pad: 2,
            skinId: save.activeSkin,
            bondGlow: engine.bondHintChars.has(tile.char),
            time: engine.battleTime,
          });
        }
      });
    }
  };

  // ---------- Drag & Drop + Tap Selection ----------

  const getBoardCellFromClient = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const col = Math.floor((x - layout.offsetX) / layout.cellSize);
    const row = Math.floor((y - layout.offsetY) / layout.cellSize);
    if (col >= 0 && col < CONSTANTS.BOARD_COLS && row >= 0 && row < CONSTANTS.BOARD_ROWS) {
      return { col, row };
    }
    return null;
  };

  const getBenchIdxFromClient = (clientX, clientY) => {
    const slots = container.querySelectorAll('.bench-slot');
    for (const s of slots) {
      const r = s.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        return parseInt(s.dataset.benchIdx, 10);
      }
    }
    return -1;
  };

  const computeDragMergeTargets = (source, tile) => {
    const targets = [];
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (source.type === 'board' && source.col === c && source.row === r) continue;
        const dst = engine.board[r][c];
        if (!dst) continue;
        const dstFormed = engine.getFormedAt(c, r);
        if (dstFormed) {
          const isSelf = source.type === 'board' && dstFormed.cells.some(([fc, fr]) => fc === source.col && fr === source.row);
          if (!isSelf && canFeedTileToGeneral(tile, dstFormed, dstFormed.level)) {
            targets.push({ type: 'board', col: c, row: r });
          }
        } else {
          const srcFormed = source.type === 'board' ? engine.getFormedAt(source.col, source.row) : null;
          if (!srcFormed && canMergeTiles(tile, dst)) {
            targets.push({ type: 'board', col: c, row: r });
          }
        }
      }
    }
    return targets;
  };

  const startDragCandidate = (source, tile, e) => {
    if (!tile || engine.phase === 'ended' || engine.phase === 'kit') return;
    uiState.dragState = {
      source,
      tile,
      isTouch: e.pointerType === 'touch',
      startX: e.clientX,
      startY: e.clientY,
      clientX: e.clientX,
      clientY: e.clientY,
      active: false,
    };
  };

  const onPointerDown = (e) => {
    if (uiState.selectedBondId && !e.target?.closest?.('.hud-bond-pill, .bond-popover')) {
      uiState.selectedBondId = null;
      renderBondPopover();
      syncHud();
    }
    if (e.target && e.target.closest && e.target.closest('#battle-detail-slot, #battle-modal-slot, .battle-topbar, .bonds-float-strip, .ults-float-strip, .bond-popover, button')) {
      return;
    }
    if (uiState.placingFence) {
      const cell = getBoardCellFromClient(e.clientX, e.clientY);
      if (cell) {
        if (engine.placeFence(cell.col, cell.row)) {
          audio.playSfx('place');
          if (engine.gimmick.fencesRemaining <= 0) uiState.placingFence = false;
          syncHud();
        }
      }
      return;
    }
    if (uiState.placingHoe) {
      const cell = getBoardCellFromClient(e.clientX, e.clientY);
      if (cell) {
        const res = engine.tillCell(cell.col, cell.row);
        if (res.ok) {
          if (engine.hoes <= 0) uiState.placingHoe = false;
          syncHud();
        }
      } else {
        uiState.placingHoe = false;
        syncHud();
      }
      return;
    }

    const bIdx = getBenchIdxFromClient(e.clientX, e.clientY);
    if (bIdx >= 0 && engine.bench[bIdx]) {
      startDragCandidate({ type: 'bench', index: bIdx }, engine.bench[bIdx], e);
      return;
    }

    if (e.target?.closest?.('#temp-tile-wrap') && engine.storyState?.tempTile) {
      startDragCandidate({ type: 'temp' }, engine.storyState.tempTile, e);
      return;
    }

    const cell = getBoardCellFromClient(e.clientX, e.clientY);
    if (uiState.selectedBenchIdx !== null && engine.bench[uiState.selectedBenchIdx]) {
      if (cell) {
        const ch = engine.map.grid[cell.row]?.[cell.col];
        if (ch === '.' && !engine.isCellReclaimed(cell.col, cell.row)) {
          app.toast(t(lang, 'battle.landLocked'));
          return;
        }
        const moveRes = engine.moveTile({ type: 'bench', index: uiState.selectedBenchIdx }, { type: 'board', col: cell.col, row: cell.row });
        uiState.selectedBenchIdx = null;
        if (moveRes.ok) {
          audio.playSfx('place');
          runAutoMerge();
        }
        syncHud();
        return;
      } else {
        uiState.selectedBenchIdx = null;
        syncHud();
      }
    }

    if (cell && engine.board[cell.row]?.[cell.col]) {
      startDragCandidate({ type: 'board', col: cell.col, row: cell.row }, engine.board[cell.row][cell.col], e);
    } else if (cell) {
      uiState.selectedUnit = null;
      container.querySelector('#battle-detail-slot').innerHTML = '';
    }
  };

  const onPointerMove = (e) => {
    const ds = uiState.dragState;
    if (!ds) return;
    ds.clientX = e.clientX;
    ds.clientY = e.clientY;
    if (!ds.active && Math.hypot(ds.clientX - ds.startX, ds.clientY - ds.startY) > 7) {
      ds.active = true;
      uiState.dragMergeTargets = computeDragMergeTargets(ds.source, ds.tile);
      drawHiDpiTile(dragGhostCv, 56, ds.tile, { pad: 2, skinId: save.activeSkin });
      dragGhost.classList.remove('hidden');

      const lv = ds.tile.hasLevel ? ds.tile.level : 1;
      const sellVal = CONSTANTS.SELL_BASE_PRICE * Math.pow(2, lv - 1);
      setRecruitSellMode(true, sellVal);
    }

    if (ds.active) {
      const offsetY = ds.isTouch ? -24 : 0;
      dragGhost.style.left = `${ds.clientX - 28}px`;
      dragGhost.style.top = `${ds.clientY - 28 + offsetY}px`;
      const recRect = recBtn.getBoundingClientRect();
      const dropY = ds.clientY + offsetY;
      const overSell = e.clientX >= recRect.left - 14 && e.clientX <= recRect.right + 14 && dropY >= recRect.top - 14 && dropY <= recRect.bottom + 14;
      recBtn.classList.toggle('sell-hover', overSell);
    }
  };

  const onPointerUp = (e) => {
    const ds = uiState.dragState;
    if (!ds) return;
    uiState.dragState = null;
    uiState.dragMergeTargets = [];
    const recRect = ds.active ? recBtn.getBoundingClientRect() : null;
    dragGhost.classList.add('hidden');
    setRecruitSellMode(false);

    if (!ds.active) {
      // It was a tap! Select unit for inspection
      _handleTileTap(ds.source, ds.tile);
      return;
    }

    const dropY = ds.isTouch ? (e.clientY - 24) : e.clientY;
    const dropX = e.clientX;

    // Check Sell drop on bottom Recruit button
    if (recRect && recRect.width > 0 && dropX >= recRect.left - 14 && dropX <= recRect.right + 14 && dropY >= recRect.top - 14 && dropY <= recRect.bottom + 14) {
      engine.sellTile(ds.source);
      uiState.selectedUnit = null;
      container.querySelector('#battle-detail-slot').innerHTML = '';
      syncHud();
      return;
    }

    // Check Board drop
    const cell = getBoardCellFromClient(dropX, dropY);
    if (cell) {
      const moveRes = engine.moveTile(ds.source, { type: 'board', col: cell.col, row: cell.row });
      if (!moveRes.ok && moveRes.reason === 'untilled') {
        app.toast(t(lang, 'battle.landLocked'));
      } else if (moveRes.ok) {
        runAutoMerge();
      }
      syncHud();
      return;
    }

    // Check Bench drop
    const bIdx = getBenchIdxFromClient(e.clientX, e.clientY);
    if (bIdx >= 0) {
      const mRes = engine.moveTile(ds.source, { type: 'bench', index: bIdx });
      if (mRes.ok) runAutoMerge();
      syncHud();
    }
  };

  const _handleTileTap = (source, tile) => {
    if (source.type === 'bench') {
      uiState.selectedBenchIdx = (uiState.selectedBenchIdx === source.index) ? null : source.index;
      syncHud();
      if (uiState.selectedBenchIdx !== null) {
        uiState.selectedUnit = null;
        _openDetailCard(null, source, tile);
      } else {
        container.querySelector('#battle-detail-slot').innerHTML = '';
      }
      return;
    }
    uiState.selectedBenchIdx = null;
    if (source.type === 'board') {
      const formed = engine.getFormedAt(source.col, source.row);
      if (formed) {
        uiState.selectedUnit = { kind: 'formed', key: formed.key, col: source.col, row: source.row };
        _openDetailCard(formed, source);
        return;
      }
      uiState.selectedUnit = { kind: tile.kind, col: source.col, row: source.row };
      _openDetailCard(null, source, tile);
    } else {
      uiState.selectedUnit = null;
      _openDetailCard(null, source, tile);
    }
  };

  const _openDetailCard = (formed, source, singleTile = null) => {
    const slot = container.querySelector('#battle-detail-slot');
    if (formed) {
      const gen = GENERAL_MAP[formed.generalId];
      const stats = engine._getUnitStats(formed);
      const st = engine.unitStates[formed.key];
      const expObj = engine.generalExp[gen.id] || { exp: 0, level: formed.level };
      const need = formed.level >= 5 ? 'MAX' : CONSTANTS.EXP_TO_NEXT[formed.level - 1];
      const w = getGeneralEquippedWeapon(save, gen.id);
      const relBonds = BONDS.filter(b =>
        (b.members && b.members.includes(gen.id)) || (b.pool && b.pool.includes(gen.id))
      );

      const genName = t(lang, `generals.${gen.id}.name`);
      const genKana = lang === 'ja' ? t(lang, `generals.${gen.id}.kana`) : '';
      const genTitleHtml = genKana && genKana !== `generals.${gen.id}.kana`
        ? `<ruby>${genName}<rt>${genKana}</rt></ruby>`
        : genName;
      const isMaxLv = formed.level >= CONSTANTS.MAX_LEVEL;
      const expPct = isMaxLv ? 100 : Math.min(100, Math.round((expObj.exp / need) * 100));

      slot.innerHTML = `
        <div class="detail-sheet card-ink faction-${gen.faction}">
          <button class="modal-close" id="close-detail">✕</button>
          <div class="detail-head">
            <canvas width="64" height="64" data-gen-id="${gen.id}" data-scale="1.0"></canvas>
            <div style="flex:1;min-width:0">
              <div class="detail-title">
                <strong>${genTitleHtml}</strong>
                <span class="rank-pill ${gen.isMain ? 'rank-general' : 'rank-junior'}">${t(lang, gen.isMain ? 'formation.mainTag' : 'formation.juniorTag')}</span>
                <span class="wclass-pill wclass-${gen.weaponClass}">${t(lang, `weaponClass.${gen.weaponClass}`)}</span>
                <span class="kanji-tag">${gen.glyphs.join('')}</span>
                <span class="lv-pill">Lv.${formed.level}</span>
                ${formed.heritage ? `<span class="heritage-pill">${t(lang, 'battle.heritageActive')}</span>` : ''}
              </div>
              <div class="detail-stats-row">
                <span>${t(lang, 'battle.statsAtk')} ${Math.round(stats.atk)}</span>
                <span>${t(lang, 'battle.statsRange')} ${stats.range.toFixed(1)}</span>
                <span>${t(lang, 'battle.statsSpeed')} ${(1 / stats.interval).toFixed(2)}/s</span>
              </div>
              <div class="detail-exp-row">
                <span class="detail-exp-label">${t(lang, 'battle.statsExp')}</span>
                <div class="detail-exp-track">
                  <div class="detail-exp-fill ${isMaxLv ? 'max' : ''}" style="width:${expPct}%"></div>
                  <span class="detail-exp-val">${isMaxLv ? t(lang, 'battle.maxLevel') : `${expObj.exp}/${need}`}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="detail-body">
            <div><strong>${t(lang, 'battle.statsPassive')}:</strong> ${t(lang, `generals.${gen.id}.passive`)}</div>
            <div><strong>${t(lang, 'battle.statsUlt')} (${t(lang, `generals.${gen.id}.ultName`)}):</strong> ${t(lang, `generals.${gen.id}.ultDesc`)}</div>
            <div><strong>${t(lang, 'battle.statsWeapon')}:</strong> ${w ? t(lang, `weapons.${w.templateId}`) : t(lang, 'battle.unequipped')}</div>
            ${w && w.quality === 'famed' && w.templateId === gen.famedWeaponId ? `<div class="detail-exclusive-line"><strong>✦ ${t(lang, 'battle.exclusiveActive')}:</strong> ${t(lang, `famedBonus.${w.templateId}`)}</div>` : ''}
            <div class="detail-bonds"><strong>${t(lang, 'battle.statsBonds')}:</strong> ${relBonds.map(b => t(lang, `bonds.${b.id}.name`)).join(' / ') || '—'}</div>
          </div>
          <div class="detail-actions">
            ${formed.hasOverlapChoice ? `<button class="btn-secondary btn-sm" id="btn-switch-spell">⇄ ${t(lang, 'battle.switchSpell')}</button>` : ''}
            ${(gen.isMain || formed.level >= 5) ? `<button class="btn-primary btn-sm" id="btn-manual-ult" ${st.ultCd > 0 ? 'disabled' : ''}>${t(lang, 'battle.releaseUlt')} ${st.ultCd > 0 ? `(${Math.ceil(st.ultCd)}s)` : ''}</button>` : ''}
          </div>
        </div>
      `;
      hydrateCanvasPortraits(slot);
      slot.querySelector('#close-detail').addEventListener('click', () => { slot.innerHTML = ''; uiState.selectedUnit = null; });
      slot.querySelector('#btn-switch-spell')?.addEventListener('click', () => {
        engine.cycleOverlapAt(source.col, source.row);
        slot.innerHTML = '';
        uiState.selectedUnit = null;
        syncHud();
      });
      slot.querySelector('#btn-manual-ult')?.addEventListener('click', () => {
        if (engine.triggerUlt(formed.key)) {
          slot.innerHTML = '';
          syncHud();
        }
      });
    } else if (singleTile) {
      const lv = singleTile.hasLevel ? singleTile.level : 1;
      const sellVal = CONSTANTS.SELL_BASE_PRICE * Math.pow(2, lv - 1);
      let infoLine = '';
      let recipeHtml = '';

      if (singleTile.kind === 'troop') {
        infoLine = `${t(lang, `troop.${singleTile.troopType}Name`)} · ${t(lang, 'battle.statsAtk')} ${Math.round(CONSTANTS.TROOPS[singleTile.troopType].atk * Math.pow(CONSTANTS.ATTACK_PER_LEVEL, lv - 1))} · ${t(lang, 'battle.statsSpeed')} ${(1 / CONSTANTS.TROOPS[singleTile.troopType].interval).toFixed(2)}/s`;
      } else {
        infoLine = t(lang, 'battle.feedHint');
        const candidates = [];
        const seenIds = new Set();
        if (engine.mode === 'story' && engine.storyState) {
          const removed = new Set(engine.storyState.removedGenerals || []);
          for (const gid of engine.storyState.activePool) {
            if (removed.has(gid) || seenIds.has(gid)) continue;
            seenIds.add(gid);
            const g = GENERAL_MAP[gid];
            if (g && g.glyphs.includes(singleTile.char)) {
              candidates.push(g);
            }
          }
        } else {
          for (const gid of engine.formationGroups) {
            const grp = GROUP_MAP[gid];
            if (!grp) continue;
            for (const genId of [grp.mainId, grp.juniorId]) {
              if (seenIds.has(genId)) continue;
              seenIds.add(genId);
              const g = GENERAL_MAP[genId];
              if (g && g.glyphs.includes(singleTile.char)) {
                candidates.push(g);
              }
            }
          }
        }
        candidates.sort((a, b) => (a.isMain === b.isMain ? 0 : (a.isMain ? -1 : 1)));
        if (candidates.length > 0) {
          const pills = candidates.map(g => {
            const kanjiHtml = g.glyphs.map(ch =>
              ch === singleTile.char ? `<span class="recipe-char-hl">${ch}</span>` : ch
            ).join('');
            const roleTag = t(lang, g.isMain ? 'formation.mainTag' : 'formation.juniorTag');
            const troopTag = t(lang, `troop.${g.troop}`);
            const nameStr = t(lang, `generals.${g.id}.name`);
            const kanaStr = lang === 'ja' ? t(lang, `generals.${g.id}.kana`) : '';
            const nameDisplay = kanaStr && kanaStr !== `generals.${g.id}.kana`
              ? `<ruby>${nameStr}<rt>${kanaStr}</rt></ruby>`
              : nameStr;
            const roleCls = g.isMain ? 'rank-general' : 'rank-junior';
            return `<span class="form-recipe-pill faction-${g.faction}"><strong>${kanjiHtml}</strong> · ${nameDisplay} <span class="rank-pill ${roleCls}">${roleTag}</span><small>${troopTag}</small></span>`;
          }).join('');
          recipeHtml = `
            <div class="form-recipe-box">
              <div class="form-recipe-title">${t(lang, 'battle.canFormLabel')}</div>
              <div class="form-recipe-list">${pills}</div>
            </div>
          `;
        }
      }

      slot.innerHTML = `
        <div class="detail-sheet card-ink">
          <button class="modal-close" id="close-detail">✕</button>
          <div class="detail-head">
            <div class="tile-preview-lg">${singleTile.char}</div>
            <div>
              <strong>${singleTile.char}</strong> ${singleTile.hasLevel ? `Lv.${lv}` : ''}
              <div class="muted">${infoLine}</div>
            </div>
          </div>
          ${recipeHtml}
        </div>
      `;
      slot.querySelector('#close-detail').addEventListener('click', () => { slot.innerHTML = ''; uiState.selectedUnit = null; });
    }
  };

  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  // ---------- Action Buttons ----------

  const runAutoMerge = () => {
    if (!autoMerge || uiState.dragState?.active || engine.phase === 'ended' || engine.phase === 'kit') return;
    const res = engine.autoMergeAllTroops();
    if (res.merged > 0 && uiState.selectedBenchIdx !== null && !engine.bench[uiState.selectedBenchIdx]) {
      uiState.selectedBenchIdx = null;
    }
  };

  container.querySelector('#btn-recruit').addEventListener('click', () => {
    const res = engine.recruit();
    if (!res.ok) {
      app.toast(res.reason === 'bench_full' ? t(lang, 'battle.benchFull') : t(lang, 'battle.noFood'));
    } else {
      runAutoMerge();
    }
    syncHud();
  });

  const autoRecBtn = container.querySelector('#btn-auto-recruit');
  autoRecBtn.addEventListener('click', () => {
    autoRecruit = !autoRecruit;
    autoRecruitTimer = 0.45;
    autoRecBtn.classList.toggle('active', autoRecruit);
    autoRecBtn.textContent = t(lang, autoRecruit ? 'battle.autoRecruitOn' : 'battle.autoRecruit');
    audio.playSfx('click');
  });

  container.querySelector('#btn-prep')?.addEventListener('click', () => {
    if (uiState.selectedBenchIdx === null) return;
    const res = engine.prepRerollBenchTile(uiState.selectedBenchIdx);
    if (!res.ok) {
      if (res.reason === 'no_food') app.toast(t(lang, 'battle.noFood'));
      return;
    }
    audio.playSfx('recruit');
    runAutoMerge();
    syncHud();
  });

  container.querySelector('#btn-start-wave').addEventListener('click', () => {
    audio.playSfx('taiko');
    engine.startWaveEarly();
    syncHud();
  });

  container.querySelector('#btn-fence')?.addEventListener('click', () => {
    uiState.placingFence = !uiState.placingFence;
    if (uiState.placingFence) uiState.placingHoe = false;
    syncHud();
  });

  container.querySelector('#btn-story-action')?.addEventListener('click', () => {
    if (engine.triggerStoryAction()) {
      audio.playSfx('ult');
      syncHud();
    } else {
      app.toast(t(lang, 'battle.noFood'));
    }
  });

  container.querySelector('#btn-hoe')?.addEventListener('click', () => {
    if (uiState.placingHoe) {
      uiState.placingHoe = false;
      audio.playSfx('click');
      syncHud();
      return;
    }
    if (engine.hoes > 0) {
      uiState.placingHoe = true;
      uiState.placingFence = false;
      audio.playSfx('click');
    } else {
      const res = engine.buyHoe();
      if (res.ok) {
        uiState.placingHoe = true;
        uiState.placingFence = false;
        audio.playSfx('click');
      } else if (res.reason === 'no_food') {
        app.toast(t(lang, 'battle.noFood'));
      } else if (res.reason === 'all_reclaimed') {
        app.toast(t(lang, 'battle.hoeAllReclaimed'));
      }
    }
    syncHud();
  });

  const autoMergeBtn = container.querySelector('#btn-auto-merge');
  autoMergeBtn?.addEventListener('click', () => {
    autoMerge = !autoMerge;
    autoMergeBtn.classList.toggle('active', autoMerge);
    audio.playSfx('click');
    app.toast(t(lang, autoMerge ? 'battle.autoMergeOn' : 'battle.autoMergeOff'));
    if (autoMerge) runAutoMerge();
    syncHud();
  });

  container.querySelector('#btn-speed').addEventListener('click', (e) => {
    speedMult = speedMult === 1 ? 2 : 1;
    e.currentTarget.textContent = `×${speedMult}`;
    audio.playSfx('click');
  });

  container.querySelector('#btn-pause').addEventListener('click', () => {
    paused = true;
    engine.saveProgress();
    _openPauseModal();
  });

  // ---------- Modals (Pause, Tutorial, Kit, Pick Char, Settlement) ----------

  const _openPauseModal = () => {
    const slot = container.querySelector('#battle-modal-slot');
    slot.innerHTML = `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body">
            <h3>${t(lang, 'battle.pausedTitle')}</h3>
            <p class="muted">${t(lang, 'battle.pausedNote')}</p>
            <div class="modal-btn-col">
              <button class="btn-primary btn-full" id="pm-resume">${t(lang, 'battle.resume')}</button>
              <button class="btn-secondary btn-full" id="pm-ult-toggle">${save.settings.ultMode === 'auto' ? t(lang, 'battle.autoUlt') : t(lang, 'battle.manualUlt')}</button>
              <button class="btn-secondary btn-full" id="pm-save-exit">${t(lang, 'battle.saveExit')}</button>
              <button class="btn-danger btn-full" id="pm-restart">${t(lang, 'battle.restart')}</button>
            </div>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;
    slot.querySelector('#pm-resume').addEventListener('click', () => {
      paused = false;
      slot.innerHTML = '';
    });
    slot.querySelector('#pm-ult-toggle').addEventListener('click', (e) => {
      save.settings.ultMode = save.settings.ultMode === 'auto' ? 'manual' : 'auto';
      writeSave(save);
      e.currentTarget.textContent = save.settings.ultMode === 'auto' ? t(lang, 'battle.autoUlt') : t(lang, 'battle.manualUlt');
      syncHud();
    });
    slot.querySelector('#pm-save-exit').addEventListener('click', () => {
      engine.saveProgress();
      app.navigate('menu');
    });
    slot.querySelector('#pm-restart').addEventListener('click', () => {
      slot.innerHTML = '';
      app.startBattle({ mapId: engine.mapId, mode: engine.mode, chapterId: engine.chapterId, difficulty: engine.difficulty, trainingWave: engine.trainingWave });
    });
  };

  const _openKitModal = () => {
    if (!engine.pendingKitChoices) return;
    const slot = container.querySelector('#battle-modal-slot');
    const rerollsLeft = Math.max(0, CONSTANTS.KIT_REROLL_MAX - (engine.kitRerollsUsed || 0));
    const rerollCost = engine.mode === 'training' ? 0 : CONSTANTS.KIT_REROLL_COST;
    const canReroll = rerollsLeft > 0 && engine.food >= rerollCost;
    let lockedPick = false;

    slot.innerHTML = `
      <div class="modal-backdrop dark">
        <div class="kit-scroll-modal scroll-unfold">
          <div class="scroll-rod"></div>
          <div class="kit-scroll-body">
            <h3 class="kit-modal-title">${t(lang, 'battle.kitTitle')}</h3>
            <div class="kit-scroll-grid">
              ${engine.pendingKitChoices.map(kid => {
                const k = KITS.find(x => x.id === kid) || { rarity: 'common', icon: 'kit_fire' };
                const rKey = k.rarity === 'epic' ? 'rarityEpic' : (k.rarity === 'rare' ? 'rarityRare' : 'rarityCommon');
                return `
                  <button class="kit-scroll-card rarity-${k.rarity}" data-pick-kit="${kid}">
                    <span class="kit-rod-top"></span>
                    <span class="kit-seal">${t(lang, `battle.${rKey}`)}</span>
                    <span class="kit-icon-wrap">${icon(k.icon)}</span>
                    <span class="kit-name">${t(lang, `kits.${kid}.name`)}</span>
                    <span class="kit-desc">${t(lang, `kits.${kid}.desc`)}</span>
                    <span class="kit-rod-bot"></span>
                  </button>
                `;
              }).join('')}
            </div>
            <button class="btn-secondary kit-reroll-btn" id="btn-kit-reroll" ${canReroll ? '' : 'disabled'}>
              ${t(lang, 'battle.kitReroll', { cost: rerollCost, left: rerollsLeft })}
            </button>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;

    slot.querySelectorAll('[data-pick-kit]').forEach(b => {
      b.addEventListener('click', () => {
        if (lockedPick) return;
        lockedPick = true;
        audio.playSfx('click');
        slot.querySelectorAll('[data-pick-kit]').forEach(other => {
          if (other === b) other.classList.add('is-chosen');
          else other.classList.add('is-faded');
        });
        const chosenId = b.dataset.pickKit;
        setTimeout(() => {
          if (destroyed) return;
          slot.innerHTML = '';
          engine.selectKit(chosenId);
          syncHud();
        }, 230);
      });
    });

    slot.querySelector('#btn-kit-reroll')?.addEventListener('click', () => {
      if (lockedPick) return;
      if (engine.rerollKits()) {
        audio.playSfx('recruit');
        _openKitModal();
        syncHud();
      }
    });
  };

  const _openPickCharModal = () => {
    const chars = engine.getFormationPickableChars();
    const slot = container.querySelector('#battle-modal-slot');
    slot.innerHTML = `
      <div class="modal-backdrop dark">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body">
            <h3>${t(lang, 'battle.kitPickTitle')}</h3>
            <div class="char-pick-grid">
              ${chars.map(ch => `<button class="char-pick-tile" data-pick-ch="${ch}">${ch}</button>`).join('')}
            </div>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;
    slot.querySelectorAll('[data-pick-ch]').forEach(b => {
      b.addEventListener('click', () => {
        audio.playSfx('recruit');
        engine.confirmPickChar(b.dataset.pickCh);
        slot.innerHTML = '';
        syncHud();
      });
    });
  };

  const _showStoryDialogue = (key, { midWave = false, forceShow = false, onDone = null } = {}) => {
    if (engine.mode !== 'story' || !engine.chapterId) {
      if (onDone) onDone();
      return;
    }
    const lines = STORY_DIALOGUES[engine.chapterId]?.[key];
    if (!lines || !lines.length) {
      if (onDone) onDone();
      return;
    }
    const alreadySeen = Boolean(save.storyProgress?.[engine.chapterId]?.cleared);
    if (alreadySeen && !forceShow) {
      if (onDone) onDone();
      return;
    }

    const slot = container.querySelector('#story-dialogue-slot');
    if (!slot) { if (onDone) onDone(); return; }

    let idx = 0;
    const prevPaused = paused;
    if (!midWave) paused = true;

    const closeDialogue = () => {
      slot.innerHTML = '';
      if (!midWave) paused = prevPaused;
      if (onDone) onDone();
    };

    const renderLine = () => {
      const ln = lines[idx];
      if (!ln) { closeDialogue(); return; }
      const spName = ln.name?.[lang] || ln.name?.zh || '';
      const spText = ln.text?.[lang] || ln.text?.zh || '';
      const eraLoc = (idx === 0 && key === 'start' && engine.chapter?.eraLoc)
        ? `<div class="dlg-eraloc">${engine.chapter.eraLoc[lang] || engine.chapter.eraLoc.zh}</div>`
        : '';

      if (midWave) {
        slot.innerHTML = `
          <div class="story-dlg-banner">
            <div class="dlg-speaker">${spName}</div>
            <div class="dlg-text">${spText}</div>
          </div>
        `;
        setTimeout(() => {
          if (destroyed) return;
          idx++;
          if (idx < lines.length) renderLine();
          else closeDialogue();
        }, 3000);
      } else {
        slot.innerHTML = `
          <div class="story-dlg-backdrop">
            ${eraLoc}
            <div class="story-dlg-box side-${ln.side || 'left'}">
              <div class="dlg-head-row">
                <div class="dlg-portrait-badge">${spName.slice(0, 1) || '将'}</div>
                <div class="dlg-speaker">${spName}</div>
                <button class="dlg-skip-btn" id="btn-dlg-skip">${t(lang, 'story.skipDialogue')}</button>
              </div>
              <div class="dlg-text">${spText}</div>
              <div class="dlg-next-hint">${t(lang, 'story.nextDialogue')} ▸</div>
            </div>
          </div>
        `;
        slot.querySelector('#btn-dlg-skip')?.addEventListener('click', (e) => {
          e.stopPropagation();
          closeDialogue();
        });
        slot.querySelector('.story-dlg-backdrop')?.addEventListener('click', () => {
          idx++;
          if (idx < lines.length) renderLine();
          else closeDialogue();
        });
      }
    };

    renderLine();
  };

  const _showStoryBossIntro = (bossId) => {
    const bSpec = STORY_BOSSES[bossId];
    if (!bSpec) return;
    const slot = container.querySelector('#story-boss-intro-slot');
    if (!slot) return;
    const bTitle = bSpec.title?.[lang] || bSpec.title?.zh || '';
    const bName = bSpec.name?.[lang] || bSpec.name?.zh || '';
    slot.innerHTML = `
      <div class="story-boss-curtain">
        <div class="boss-curtain-title">${bTitle}</div>
        <div class="boss-curtain-name">${bName}</div>
      </div>
    `;
    setTimeout(() => {
      if (!destroyed) slot.innerHTML = '';
    }, 1450);
  };

  const _openSettlementModal = (summary) => {
    paused = true;
    const slot = container.querySelector('#battle-modal-slot');
    const isWin = summary.result === 'win';
    let selectedFamed = null;

    const renderSettle = () => {
      const starsHtml = isWin ? `<div class="settle-stars">${[1, 2, 3].map(s => `<span class="${s <= summary.stars ? 'star-on' : 'star-off'}">★</span>`).join('')}</div>` : '';
      const dropsHtml = summary.droppedWeapons.map(w => `<span class="drop-chip quality-${w.quality}">${t(lang, `weapons.${w.templateId}`)}</span>`).join('');
      const fragHtml = summary.fragments?.amount > 0
        ? `<div class="settle-line">✦ ${t(lang, `weapons.${summary.fragments.famedId}`)} +${summary.fragments.amount}</div>`
        : (summary.fragments?.ironGain > 0 ? `<div class="settle-line">${icon('iron')} ${t(lang, 'menu.iron')} +${summary.fragments.ironGain}</div>` : '');
      const unlocksHtml = summary.unlockedGroups.map(gid => `<span class="drop-chip">${t(lang, `generals.${gid}.name`)}</span>`).join('');
      const skinHtml = summary.unlockedSkin ? `<div class="settle-line">${icon('palette')} ${t(lang, `skins.${summary.unlockedSkin}`)}</div>` : '';
      const achHtml = summary.achievements.map(aid => `<span class="drop-chip">${icon('trophy')} ${t(lang, `achievementsList.${aid}.name`)}</span>`).join('');

      const famedPickHtml = (summary.firstClearFamedOptions && !selectedFamed) ? `
        <div class="first-famed-box">
          <strong>${t(lang, 'battle.firstClearFamed')}</strong>
          <div class="first-famed-row">
            ${summary.firstClearFamedOptions.map(fid => `
              <button class="famed-pick-btn" data-claim-famed="${fid}">
                <strong>${t(lang, `weapons.${fid}`)}</strong>
                <small>${t(lang, 'battle.pickFamedBtn')}</small>
              </button>
            `).join('')}
          </div>
        </div>
      ` : '';

      const storyBonusHtml = (engine.mode === 'story' && isWin) ? `
        ${summary.isIfEnding && engine.chapter?.ifEnding ? `
          <div class="stage-section story-if-banner">
            <strong>✦ ${t(lang, 'story.ifEndingTitle', { title: engine.chapter.ifEnding.title[lang] || engine.chapter.ifEnding.title.zh })}</strong>
            <div>${t(lang, 'story.ifRewardNote', { title: engine.chapter.ifEnding.rewardTitle[lang] || engine.chapter.ifEnding.rewardTitle.zh })}</div>
          </div>
        ` : ''}
        ${summary.storyClear?.firstClear && summary.storyClear.reward ? `
          <div class="stage-section">
            <strong>${t(lang, 'story.firstClearReward', { iron: summary.storyClear.reward.iron, frag: summary.storyClear.reward.fragments })}</strong>
          </div>
        ` : ''}
      ` : '';

      slot.innerHTML = `
        <div class="modal-backdrop dark">
          <div class="scroll-modal">
            <div class="scroll-rod"></div>
            <div class="scroll-body settle-body">
              <div class="settle-stamp ${isWin ? 'stamp-win' : 'stamp-lose'}">${isWin ? t(lang, 'battle.victory') : t(lang, 'battle.defeat')}</div>
              <p class="muted">${isWin ? t(lang, 'battle.victorySub') : t(lang, 'battle.defeatSub')}</p>
              ${starsHtml}
              ${storyBonusHtml}
              ${famedPickHtml}
              ${(dropsHtml || fragHtml) ? `<div class="stage-section"><strong>${t(lang, 'battle.drops')}</strong><div class="drop-wrap">${dropsHtml}</div>${fragHtml}${skinHtml}</div>` : ''}
              ${unlocksHtml ? `<div class="stage-section"><strong>${t(lang, 'battle.newUnlocks')}</strong><div class="drop-wrap">${unlocksHtml}</div></div>` : ''}
              ${achHtml ? `<div class="stage-section"><strong>${t(lang, 'battle.newAchievements')}</strong><div class="drop-wrap">${achHtml}</div></div>` : ''}
              <div class="modal-btn-col">
                <button class="btn-primary btn-full" id="btn-settle-map">${t(lang, 'battle.backToMap')}</button>
                <button class="btn-secondary btn-full" id="btn-settle-menu">${t(lang, 'battle.backToMenu')}</button>
              </div>
            </div>
            <div class="scroll-rod"></div>
          </div>
        </div>
      `;

      slot.querySelectorAll('[data-claim-famed]').forEach(b => {
        b.addEventListener('click', () => {
          const fid = b.dataset.claimFamed;
          engine.claimFirstClearFamed(fid);
          selectedFamed = fid;
          audio.playSfx('merge');
          renderSettle();
        });
      });

      slot.querySelector('#btn-settle-map').addEventListener('click', () => {
        slot.innerHTML = '';
        if (engine.mode === 'story' && engine.chapter) {
          app.navigate('campaign', { openMode: 'story', storyLine: engine.chapter.line });
        } else {
          app.navigate('campaign');
        }
      });
      slot.querySelector('#btn-settle-menu').addEventListener('click', () => {
        slot.innerHTML = '';
        app.navigate('menu');
      });
    };

    renderSettle();
  };

  // Show pending kit modal immediately if resumed inside 'kit' phase
  if (engine.phase === 'kit') {
    if (engine.pickingCharModal) _openPickCharModal();
    else _openKitModal();
  } else if (engine.mode === 'story' && engine.wave === 1 && !engineSnapshot) {
    _showStoryDialogue('start', { midWave: false });
  } else if (!save.tutorialSeen && engine.mode === 'campaign') {
    paused = true;
    const slot = container.querySelector('#battle-modal-slot');
    slot.innerHTML = `
      <div class="modal-backdrop">
        <div class="scroll-modal">
          <div class="scroll-rod"></div>
          <div class="scroll-body">
            <h3>${t(lang, 'battle.tutorialTitle')}</h3>
            <p>${t(lang, 'battle.tutorialBody')}</p>
            <button class="btn-primary btn-full" id="btn-tut-ok">${t(lang, 'battle.tutorialOk')}</button>
          </div>
          <div class="scroll-rod"></div>
        </div>
      </div>
    `;
    slot.querySelector('#btn-tut-ok').addEventListener('click', () => {
      save.tutorialSeen = true;
      writeSave(save);
      paused = false;
      slot.innerHTML = '';
    });
  }

  // ---------- Main Fixed-Timestep Loop ----------

  const FIXED_DT = 1 / 60;
  const renderFrame = () => {
    const { dpr, width, height, cellSize, offsetX, offsetY } = layout;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const shake = fx.getShakeOffset();
    ctx.translate(shake.dx, shake.dy);

    // 1. Map & Grid
    renderMapAndGrid(ctx, engine, layout, uiState);

    // 2. Bond gold lines
    fx.renderBondLines(ctx, engine, layout);

    // 3. Board Tiles
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        const tile = engine.board[r][c];
        if (!tile) continue;
        // Skip drawing tile in its cell while actively dragging it
        if (uiState.dragState?.active && uiState.dragState.source.type === 'board'
            && uiState.dragState.source.col === c && uiState.dragState.source.row === r) {
          continue;
        }
        const formed = engine.getFormedAt(c, r);
        const disabled = engine._isCellDisabled(c, r, formed);
        const switchable = engine.switchableCells?.has(`${c},${r}`);
        const animSt = !formed && tile.kind === 'troop' ? engine.troopAnimStates?.[`${c},${r}`] : null;
        const atkAnim = animSt && animSt.timer > 0 && animSt.dur > 0
          ? { progress: 1 - animSt.timer / animSt.dur, angle: animSt.angle, type: tile.troopType }
          : null;
        drawSingleTile(ctx, tile, offsetX + c * cellSize, offsetY + r * cellSize, cellSize, {
          skinId: save.activeSkin,
          bondGlow: engine.bondHintChars.has(tile.char),
          disabled,
          switchable,
          hideLevelSeal: Boolean(formed),
          atkAnim,
          time: engine.battleTime,
        });
      }
    }

    // 4. Formed General Ink Frames, EXP bars, Ult Rings
    renderFormedGeneralFrames(ctx, engine, layout);

    // 5. Enemies & Formed General Chibis
    renderUnitsAndEnemies(ctx, engine, layout);

    // 6. Weather foreground
    renderWeatherForeground(ctx, engine, layout);

    // 7. Projectiles, Attack FX, Ult FX, Damage Numbers, Banners, Boss Intro
    fx.renderProjectilesAndEffects(ctx, engine, layout);

    ctx.restore();
  };

  const loop = (now) => {
    if (destroyed) return;
    const rawDt = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;

    if (!paused && engine.phase !== 'ended') {
      accum += rawDt * speedMult;
      while (accum >= FIXED_DT) {
        engine.step(FIXED_DT);
        fx.update(FIXED_DT);
        if (autoRecruit && engine.phase !== 'ended' && engine.phase !== 'kit') {
          autoRecruitTimer += FIXED_DT;
          if (autoRecruitTimer >= 0.45) {
            autoRecruitTimer = 0;
            if (!engine.isBenchFull() && engine.food >= engine.getRecruitCost()) {
              const r = engine.recruit();
              if (r.ok) runAutoMerge();
            }
          }
        }
        accum -= FIXED_DT;
      }

      // Periodic auto-save every 3s during active combat
      autoSaveTimer += rawDt;
      if (autoSaveTimer >= 3.0) {
        autoSaveTimer = 0;
        engine.saveProgress();
      }
    } else {
      fx.update(rawDt);
    }

    renderFrame();
    syncHud();
    rafId = requestAnimationFrame(loop);
  };

  syncHud();
  resizeCanvas();
  requestAnimationFrame(resizeCanvas);
  rafId = requestAnimationFrame(loop);

  // Auto-save when tab becomes hidden or page unloads
  const handleAutoSave = () => {
    if (!destroyed && engine.phase !== 'ended') {
      engine.saveProgress();
    }
  };
  document.addEventListener('visibilitychange', handleAutoSave);
  window.addEventListener('beforeunload', handleAutoSave);

  return () => {
    destroyed = true;
    cancelAnimationFrame(rafId);
    handleAutoSave();
    stageResizeObs?.disconnect();
    window.removeEventListener('resize', resizeCanvas);
    window.visualViewport?.removeEventListener('resize', resizeCanvas);
    container.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    document.removeEventListener('visibilitychange', handleAutoSave);
    window.removeEventListener('beforeunload', handleAutoSave);
  };
}


// === src/ui/app.js ===

class AppController {
  constructor() {
    this.save = loadSave();
    this.currentView = 'menu';
    this.battleCleanup = null;
    this.mainEl = document.getElementById('app-main');
    this.navEl = document.getElementById('app-nav');
    audio.applySettings(this.save.settings);
  }

  reloadSave() {
    this.save = loadSave();
    audio.applySettings(this.save.settings);
  }

  toast(msg) {
    showToast(msg);
  }

  renderNav() {
    const lang = this.save.language;
    const isBattle = this.currentView === 'battle';
    document.getElementById('phone-shell')?.classList.toggle('in-battle', isBattle);
    this.navEl.style.display = isBattle ? 'none' : 'flex';
    if (isBattle) return;

    const items = [
      { id: 'formation', icon: icon('flag'), label: t(lang, 'nav.formation') },
      { id: 'armory', icon: icon('swords'), label: t(lang, 'nav.armory') },
      { id: 'campaign', icon: icon('map'), label: t(lang, 'nav.campaign') },
      { id: 'codex', icon: icon('book'), label: t(lang, 'nav.codex') },
      { id: 'settings', icon: icon('gear'), label: t(lang, 'nav.settings') },
    ];

    this.navEl.innerHTML = items.map(it => `
      <button class="nav-btn ${this.currentView === it.id ? 'active' : ''}" data-nav="${it.id}">
        <span class="nav-icon">${it.icon}</span>
        <span class="nav-label">${it.label}</span>
      </button>
    `).join('');

    this.navEl.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.playSfx('taiko');
        const target = btn.dataset.nav;
        if (target === this.currentView && target === 'menu') return;
        this.navigate(target);
      });
    });
  }

  navigate(viewId, params = {}) {
    if (this.battleCleanup) {
      this.battleCleanup();
      this.battleCleanup = null;
    }
    this.currentView = viewId;
    this.renderNav();
    this.mainEl.scrollTop = 0;
    this.mainEl.innerHTML = '';

    if (viewId === 'menu') {
      audio.playBgm('menu');
      renderMenuView(this.mainEl, this);
    } else if (viewId === 'campaign') {
      audio.playBgm('map');
      renderCampaignView(this.mainEl, this, params);
    } else if (viewId === 'formation') {
      audio.playBgm('map');
      renderFormationView(this.mainEl, this);
    } else if (viewId === 'armory') {
      audio.playBgm('map');
      renderArmoryView(this.mainEl, this, params);
    } else if (viewId === 'codex') {
      audio.playBgm('codex');
      renderCodexView(this.mainEl, this);
    } else if (viewId === 'achievements') {
      audio.playBgm('map');
      renderAchievementsView(this.mainEl, this);
    } else if (viewId === 'settings') {
      audio.playBgm('menu');
      renderSettingsView(this.mainEl, this);
    }
  }

  startBattle(battleConfig) {
    if (this.battleCleanup) {
      this.battleCleanup();
      this.battleCleanup = null;
    }
    this.currentView = 'battle';
    this.renderNav();
    this.mainEl.innerHTML = '';
    this.battleCleanup = mountBattleView(this.mainEl, this, { battleConfig });
  }

  resumeSavedBattle() {
    const snap = loadBattleSave();
    if (!snap) {
      this.navigate('menu');
      return;
    }
    if (this.battleCleanup) {
      this.battleCleanup();
      this.battleCleanup = null;
    }
    this.currentView = 'battle';
    this.renderNav();
    this.mainEl.innerHTML = '';
    this.battleCleanup = mountBattleView(this.mainEl, this, { engineSnapshot: snap });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initAssets();
  // Prevent mobile Safari/WebView pinch-zoom and double-tap zoom without swallowing rapid button clicks
  const preventZoom = (e) => e.preventDefault();
  document.addEventListener('gesturestart', preventZoom, { passive: false });
  document.addEventListener('gesturechange', preventZoom, { passive: false });
  document.addEventListener('gestureend', preventZoom, { passive: false });
  document.addEventListener('dblclick', preventZoom, { passive: false });

  const app = new AppController();
  window.__ICHIJI_APP__ = app;

  const syncAudioHint = (blocked) => {
    const existing = document.getElementById('audio-unlock-hint');
    if (!blocked || !audio.bgmEnabled) {
      existing?.remove();
      return;
    }
    if (existing) return;
    const shell = document.getElementById('phone-shell') || document.body;
    const pill = document.createElement('button');
    pill.id = 'audio-unlock-hint';
    pill.className = 'audio-unlock-hint';
    pill.type = 'button';
    const lang = app.save?.language || 'zh';
    pill.innerHTML = `${icon('bell')} <span>${lang === 'ja' ? 'タップで音楽ON' : '轻触屏幕开启音乐'}</span>`;
    pill.addEventListener('click', () => audio.unlock());
    shell.appendChild(pill);
  };
  audio.onAutoplayChange = syncAudioHint;

  const unlockAudio = () => audio.unlock();
  window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
  window.addEventListener('click', unlockAudio, { capture: true, passive: true });
  window.addEventListener('keydown', unlockAudio, { capture: true, passive: true });

  // Home button click on title header if desired
  document.getElementById('app-home-btn')?.addEventListener('click', () => {
    if (app.currentView !== 'battle') app.navigate('menu');
  });

  // Register Service Worker if served over http(s)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const allGlyphs = Array.from(new Set(['刀', '槍', '弓', '砲', ...ALL_GENERALS.flatMap(g => g.glyphs)])).join('');
  const fontReady = document.fonts
    ? Promise.race([
        Promise.all([
          document.fonts.ready,
          document.fonts.load('bold 24px "Yuji Syuku"', allGlyphs).catch(() => {}),
        ]),
        new Promise(r => setTimeout(r, 1500)),
      ])
    : Promise.resolve();
  fontReady.finally(() => {
    app.navigate('menu');
  });
});


})();
