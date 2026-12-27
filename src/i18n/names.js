// Members' names and roles as the interface shows them in each language,
// names by the English one (a member's record does not carry its id). In
// Chinese the real name is in traditional characters (docs/zh-glossary.md);
// the chart itself, a prop, keeps its simplified ones.
const NAMES_ZH_TW = {
  'Wang Yi': '王義',
  'Xu Haibo': '徐海波',
  'Li Yingqiang': '李英強',
  'Zhang Ling': '張靈',
  'Zhou Zhe': '周哲',
  'Zhao Dehong': '趙德宏',
  'Ren Bing': '任兵',
  'Lin Shuya': '林舒雅',
  'Bao Laowai': '包老外',
  'Zhang FengDi': '張豐迪',
  'Wang Can': '王燦',
  'Cui Yu': '崔宇',
  'Wu Kang': '吳康',
  'Liu Jie': '劉潔',
  'Chen Xin': '陳信',
  'Zhao YanLong': '趙延龍',
  'Sun LiHua': '孫麗華',
  'Song Changning': '宋長寧',
  'Gao Linan': '高麗楠',
  'Qiao Gang': '喬剛',
};

const ROLES_ZH_TW = {
  pastor: '牧師',
  elder: '長老',
  deacon: '執事',
  groupleader: '組長',
  volunteer: '義工',
  congregation: '會眾',
};

// The chart's duties, from its simplified characters to traditional.
const DUTIES_ZH_TW = {
  文书工作: '文書工作',
  行政: '行政',
  门徒培训: '門徒培訓',
  宣教事工: '宣教事工',
  主日学事工: '主日學事工',
  二单元查经聚会: '二單元查經聚會',
  慕道友查经聚会: '慕道友查經聚會',
  周三晚上查经聚会: '週三晚上查經聚會',
  英文角: '英文角',
  接待义工: '接待義工',
  清洁义工: '清潔義工',
  敬拜义工: '敬拜義工',
  祷告会义工: '禱告會義工',
};

export const personName = (person, locale) =>
  (locale === 'zh-TW' && NAMES_ZH_TW[person.nameEn]) || person.nameEn;

export const roleZh = id => ROLES_ZH_TW[id.split('-')[0]] ?? '';

export const dutyZh = details => DUTIES_ZH_TW[details] ?? details;
