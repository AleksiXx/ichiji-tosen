// All 17 Standard Bonds + 4 Cross-Era Bonds (Section 4)
export const BONDS = [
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
];

export const BOND_MAP = Object.fromEntries(BONDS.map(b => [b.id, b]));
