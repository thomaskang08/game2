import { create } from 'zustand';

// Role mapping based on ID prefix
const ROLE_MAP = {
  pastor: { title: '牧师', titleEn: 'Pastor' },
  elder: { title: '长老', titleEn: 'Elder' },
  deacon: { title: '执事', titleEn: 'Deacon' },
  'group-leader': { title: '组长', titleEn: 'Small Group Leader' },
  volunteer: { title: '义工', titleEn: 'Volunteer' },
  congregation: { title: '会众', titleEn: 'Congregation' },
};

// Helper to get title from person ID
export const getTitleFromId = id => {
  const rolePrefix = id.split('-')[0];
  return ROLE_MAP[rolePrefix] || { title: '', titleEn: '' };
};

const usePersonStore = create(set => ({
  persons: {
    'pastor-001': {
      name: '王怡',
      nameEn: 'Wang Yi',
      photo: '/placeholder-president.jpg',
      details: '主任牧师，负责教会整体牧养与讲道事工',
      isLocked: true,
    },

    'elder-001': {
      name: '李英强',
      nameEn: 'Li Yingqiang',
      photo: '/placeholder-vp-vp-001.jpg',
      details: '长老，负责教会行政与决策事工',
      isLocked: true,
    },
    'elder-002': {
      name: '张灵',
      nameEn: 'Zhang Ling',
      photo: '/placeholder-vp-vp-002.jpg',
      details: '长老，负责成人主日学与门徒培训',
      isLocked: true,
    },
    'elder-003': {
      name: '赵德宏',
      nameEn: 'Zhao Dehong',
      photo: '/placeholder-vp-vp-003.jpg',
      details: '长老，负责财务监督与资产管理',
      isLocked: true,
    },
    'elder-004': {
      name: '孙海波',
      nameEn: 'Sun Haibo',
      photo: '/placeholder-vp-vp-004.jpg',
      details: '长老，负责宣教与外展事工',
      isLocked: true,
    },

    'deacon-001': {
      name: '陈永红',
      nameEn: 'Chen Yonghong',
      photo: '/placeholder-vp-vp-005.jpg',
      details: '执事，负责儿童主日学事工',
      isLocked: true,
    },
    'deacon-002': {
      name: '刘颖',
      nameEn: 'Liu Ying',
      photo: '/placeholder-vp-vp-006.jpg',
      details: '执事，负责青年团契事工',
      isLocked: true,
    },
    'deacon-003': {
      name: '王建',
      nameEn: 'Wang Jian',
      photo: '/placeholder-vp-vp-007.jpg',
      details: '执事，负责敬拜与音乐事工',
      isLocked: true,
    },
    'deacon-004': {
      name: '张芳',
      nameEn: 'Zhang Fang',
      photo: '/placeholder-vp-vp-008.jpg',
      details: '执事，负责关怀与探访事工',
      isLocked: false,
    },
    'deacon-005': {
      name: '李明',
      nameEn: 'Li Ming',
      photo: '/placeholder-vp-vp-009.jpg',
      details: '执事，负责后勤与总务事工',
      isLocked: true,
    },

    'group-leader-001': {
      name: '马可',
      nameEn: 'Ma Ke',
      photo: '/placeholder-admin-001.jpg',
      details: '海淀小组，周三晚上查经聚会',
      isLocked: true,
    },
    'group-leader-002': {
      name: '路加',
      nameEn: 'Lu Jia',
      photo: '/placeholder-admin-002.jpg',
      details: '朝阳小组，周四晚上查经聚会',
      isLocked: true,
    },
    'group-leader-003': {
      name: '约翰',
      nameEn: 'Yue Han',
      photo: '/placeholder-admin-003.jpg',
      details: '丰台小组，周五晚上查经聚会',
      isLocked: true,
    },
    'group-leader-004': {
      name: '彼得',
      nameEn: 'Bi De',
      photo: '/placeholder-admin-004.jpg',
      details: '大兴小组，周六早上查经聚会',
      isLocked: false,
    },
    'group-leader-005': {
      name: '保罗',
      nameEn: 'Bao Luo',
      photo: '/placeholder-admin-005.jpg',
      details: '石景山小组，周二晚上查经聚会',
      isLocked: true,
    },
    'group-leader-006': {
      name: '提摩太',
      nameEn: 'Ti Mo Tai',
      photo: '/placeholder-admin-006.jpg',
      details: '通州小组，周四晚上查经聚会',
      isLocked: true,
    },
    'group-leader-007': {
      name: '雅各',
      nameEn: 'Ya Ge',
      photo: '/placeholder-admin-007.jpg',
      details: '昌平小组，周五晚上查经聚会',
      isLocked: false,
    },
    'group-leader-008': {
      name: '腓力',
      nameEn: 'Fei Li',
      photo: '/placeholder-admin-008.jpg',
      details: '顺义小组，周六晚上查经聚会',
      isLocked: true,
    },
    'group-leader-009': {
      name: '巴拿巴',
      nameEn: 'Ba Na Ba',
      photo: '/placeholder-admin-009.jpg',
      details: '怀柔小组，周日下午查经聚会',
      isLocked: true,
    },
    'group-leader-010': {
      name: '多马',
      nameEn: 'Duo Ma',
      photo: '/placeholder-admin-010.jpg',
      details: '延庆小组，周三晚上查经聚会',
      isLocked: true,
    },

    'volunteer-001': {
      name: '李恩典',
      nameEn: 'Li Endian',
      photo: '/placeholder-admin-011.jpg',
      details: '音控义工，负责主日敬拜音响',
      isLocked: true,
    },
    'volunteer-002': {
      name: '张平安',
      nameEn: 'Zhang Pingan',
      photo: '/placeholder-admin-012.jpg',
      details: '影音义工，负责主日敬拜投影',
      isLocked: true,
    },
    'volunteer-003': {
      name: '王喜乐',
      nameEn: 'Wang Xile',
      photo: '/placeholder-admin-013.jpg',
      details: '接待义工，负责主日招待与茶点',
      isLocked: true,
    },
    'volunteer-004': {
      name: '刘恩慈',
      nameEn: 'Liu Enci',
      photo: '/placeholder-admin-014.jpg',
      details: '儿童主日学义工',
      isLocked: true,
    },
    'volunteer-005': {
      name: '陈信实',
      nameEn: 'Chen Xinshi',
      photo: '/placeholder-admin-015.jpg',
      details: '崇拜引导员义工',
      isLocked: true,
    },
    'volunteer-006': {
      name: '赵良善',
      nameEn: 'Zhao Liangshan',
      photo: '/placeholder-admin-016.jpg',
      details: '祷告会义工，带领周间祷告会',
      isLocked: true,
    },
    'volunteer-007': {
      name: '孙圣洁',
      nameEn: 'Sun Shengjie',
      photo: '/placeholder-admin-017.jpg',
      details: '清洁义工，主日后场地整理',
      isLocked: true,
    },
    'volunteer-008': {
      name: '吴忠心',
      nameEn: 'Wu Zhongxin',
      photo: '/placeholder-admin-018.jpg',
      details: '停车义工，协助主日停车指引',
      isLocked: true,
    },
    'volunteer-009': {
      name: '郑谦卑',
      nameEn: 'Zheng Qianbei',
      photo: '/placeholder-admin-019.jpg',
      details: '安保义工，协助主日秩序维护',
      isLocked: true,
    },
    'volunteer-010': {
      name: '何良善',
      nameEn: 'He Liangshan',
      photo: '/placeholder-admin-020.jpg',
      details: '敬拜队义工，主日献诗服事',
      isLocked: true,
    },
    'volunteer-011': {
      name: '江恩典',
      nameEn: 'Jiang Endian',
      photo: '/placeholder-admin-041.jpg',
      details: '翻译义工，主日讲道同声传译',
      isLocked: true,
    },
    'volunteer-012': {
      name: '史真道',
      nameEn: 'Shi Zhendao',
      photo: '/placeholder-admin-042.jpg',
      details: '网络义工，负责教会网站维护',
      isLocked: true,
    },
    'congregation-001': {
      name: '林明道',
      nameEn: 'Lin Mingdao',
      photo: '/placeholder-admin-021.jpg',
      details: '软件工程师，参加海淀小组',
      isLocked: true,
    },
    'congregation-002': {
      name: '周恩光',
      nameEn: 'Zhou Enguang',
      photo: '/placeholder-admin-022.jpg',
      details: '教师，参加朝阳小组',
      isLocked: true,
    },
    'congregation-003': {
      name: '黄真理',
      nameEn: 'Huang Zhenli',
      photo: '/placeholder-admin-023.jpg',
      details: '医生，参加丰台小组',
      isLocked: true,
    },
    'congregation-004': {
      name: '吴恩泽',
      nameEn: 'Wu Enze',
      photo: '/placeholder-admin-024.jpg',
      details: '律师，参加大兴小组',
      isLocked: true,
    },
    'congregation-005': {
      name: '陈约瑟',
      nameEn: 'Chen Yueser',
      photo: '/placeholder-admin-025.jpg',
      details: '会计师，参加石景山小组',
      isLocked: true,
    },
    'congregation-006': {
      name: '刘以琳',
      nameEn: 'Liu Yilin',
      photo: '/placeholder-admin-026.jpg',
      details: '护士，参加通州小组',
      isLocked: true,
    },
    'congregation-007': {
      name: '张以诺',
      nameEn: 'Zhang Yinuo',
      photo: '/placeholder-admin-027.jpg',
      details: '建筑师，参加昌平小组',
      isLocked: true,
    },
    'congregation-008': {
      name: '马利亚',
      nameEn: 'Ma Liya',
      photo: '/placeholder-admin-028.jpg',
      details: '家庭主妇，参加顺义小组',
      isLocked: true,
    },
    'congregation-009': {
      name: '孙大卫',
      nameEn: 'Sun Dawei',
      photo: '/placeholder-admin-029.jpg',
      details: '企业家，参加怀柔小组',
      isLocked: true,
    },
    'congregation-010': {
      name: '赵撒拉',
      nameEn: 'Zhao Sala',
      photo: '/placeholder-admin-030.jpg',
      details: '大学生，参加延庆小组',
      isLocked: true,
    },

    'congregation-011': {
      name: '郑以赛亚',
      nameEn: 'Zheng Yisaiya',
      photo: '/placeholder-admin-031.jpg',
      details: '音乐家，参加海淀小组',
      isLocked: true,
    },
    'congregation-012': {
      name: '何路得',
      nameEn: 'He Lude',
      photo: '/placeholder-admin-032.jpg',
      details: '设计师，参加朝阳小组',
      isLocked: true,
    },
    'congregation-013': {
      name: '徐以斯帖',
      nameEn: 'Xu Yisitie',
      photo: '/placeholder-admin-033.jpg',
      details: '翻译，参加丰台小组',
      isLocked: true,
    },
    'congregation-014': {
      name: '冯摩西',
      nameEn: 'Feng Moxi',
      photo: '/placeholder-admin-034.jpg',
      details: '退休干部，参加大兴小组',
      isLocked: true,
    },
    'congregation-015': {
      name: '曹书念',
      nameEn: 'Cao Shunian',
      photo: '/placeholder-admin-035.jpg',
      details: '记者，参加石景山小组',
      isLocked: true,
    },
    'congregation-016': {
      name: '袁亚伯拉罕',
      nameEn: 'Yuan Yabolahan',
      photo: '/placeholder-admin-036.jpg',
      details: '公务员，参加通州小组',
      isLocked: true,
    },
    'congregation-017': {
      name: '邓撒母耳',
      nameEn: 'Deng Samuer',
      photo: '/placeholder-admin-037.jpg',
      details: '厨师，参加昌平小组',
      isLocked: true,
    },
    'congregation-018': {
      name: '唐但以理',
      nameEn: 'Tang Danyili',
      photo: '/placeholder-admin-038.jpg',
      details: '研究生，参加顺义小组',
      isLocked: true,
    },
  },

  // Actions
  unlockPerson: id =>
    set(state => ({
      persons: {
        ...state.persons,
        [id]: { id, ...state.persons[id], isLocked: false },
      },
    })),
}));

export default usePersonStore;
