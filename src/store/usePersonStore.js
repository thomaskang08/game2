import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import pastorImage from '../assets/people/pastor.png';
import xuImage from '../assets/people/xu.png';
import zhouImage from '../assets/people/zhou.png';
import bryanImage from '../assets/people/bryan.png';
import wangshuyaImage from '../assets/people/wangshuya.png';
import yangqianImage from '../assets/people/yangqian.png';
import man1 from '../assets/people/man1.png';
import man2 from '../assets/people/man2.png';
import man3 from '../assets/people/man3.png';
import man4 from '../assets/people/man4.png';
import man5 from '../assets/people/man5.png';
import man67 from '../assets/people/man6-7.png';
import woman1 from '../assets/people/woman1.png';
import woman2 from '../assets/people/woman2.png';
import woman3 from '../assets/people/woman3.png';
import group4 from '../assets/people/group4.png';
// Role mapping based on ID prefix
const ROLE_MAP = {
  pastor: { title: '牧师', titleEn: 'Pastor' },
  elder: { title: '长老', titleEn: 'Elder' },
  deacon: { title: '执事', titleEn: 'Deacon' },
  groupleader: { title: '组长', titleEn: 'Group Leader' },
  volunteer: { title: '义工', titleEn: 'Volunteer' },
  congregation: { title: '会众', titleEn: 'Congregation' },
};

// Helper to get title from person ID
export const getTitleFromId = id => {
  const rolePrefix = id.split('-')[0];
  return ROLE_MAP[rolePrefix] || { title: '', titleEn: '' };
};

const INITIAL_PERSONS = {
    'pastor-001': {
      name: '王义',
      nameEn: 'Wang Yi',
      photo: pastorImage,
      isLocked: true,
    },

    'elder-001': {
      name: '李英强',
      nameEn: 'Li Yingqiang',
      photo: man2,
      details: '行政',
      detailsEn: 'Administration',
      isLocked: true,
    },
    'elder-002': {
      name: '张灵',
      nameEn: 'Zhang Ling',
      photo: woman1,
      details: '门徒培训',
      detailsEn: 'Discipleship',
      isLocked: true,
    },
    'elder-003': {
      name: '赵德宏',
      nameEn: 'Zhao Dehong',
      photo: man3,
      details: '财务管理',
      detailsEn: 'Finance',

      isLocked: true,
    },
    'elder-004': {
      name: '徐海波',
      nameEn: 'Sun Haibo',
      photo: xuImage,
      details: '文书工作',
      detailsEn: 'Secretary',
      isLocked: true,
      birthYear: 1944,
      joinYear: 1983,
      joinMonth: 1,
    },

    'deacon-001': {
      name: '周哲',
      nameEn: 'Zhou Zhe',
      photo: zhouImage,
      details: '主日学事工',
      detailsEn: 'Sunday School',
      isLocked: true,
      birthYear: 1970,
      joinYear: 1995,
      joinMonth: 1,
    },
    'deacon-002': {
      name: '刘颖',
      nameEn: 'Liu Ying',
      photo: yangqianImage,
      details: '团契事工',
      detailsEn: 'Fellowship',
      isLocked: true,
      birthYear: 1965,
      joinYear: 1993,
      joinMonth: 11,
    },
    'deacon-003': {
      name: '王建',
      nameEn: 'Wang Jian',
      photo: man4,
      details: '音乐事工',
      detailsEn: 'Music',
      isLocked: true,
    },
    'deacon-004': {
      name: '张芳',
      nameEn: 'Zhang Fang',
      photo: woman2,
      details: '探访事工',
      detailsEn: 'Visitation',
      isLocked: true,
    },
    'deacon-005': {
      name: '李明',
      nameEn: 'Li Ming',
      photo: man5,
      details: '宣教事工',
      detailsEn: 'Missionary',
      isLocked: true,
    },

    'groupleader-001': {
      name: '马可',
      nameEn: 'Ma Ke',
      photo: man67,
      details: '周三晚上查经聚会',
      detailsEn: 'Wednesday Bible Study',
      isLocked: true,
    },
    'groupleader-002': {
      name: '路加',
      nameEn: 'Lu Jia',
      photo: woman3,
      details: '周四晚上查经聚会',
      detailsEn: 'Thursday Bible Study',
      isLocked: true,
    },
    'groupleader-003': {
      name: '王舒雅',
      nameEn: 'Wang Shuya',
      photo: wangshuyaImage,
      details: '二单元查经聚会',
      detailsEn: 'Unit 2 Bible Study',
      isLocked: true,
      birthYear: 1970,
      joinYear: 1995,
      joinMonth: 11,
    },
    'groupleader-004': {
      name: '包老外',
      nameEn: 'Bryan',
      photo: bryanImage,
      details: '英文角',
      detailsEn: 'English Corner',
      isLocked: false,
      birthYear: 1973,
      joinYear: 1995,
      joinMonth: 11,
    },
    'groupleader-005': {
      name: '保罗',
      nameEn: 'Bao Luo',
      photo: man67,
      details: '周二晚上查经聚会',
      detailsEn: 'Tuesday Bible Study',
      isLocked: true,
    },
    'groupleader-006': {
      name: '提摩太',
      nameEn: 'Ti Mo Tai',
      photo: group4,
      details: '周四晚上查经聚会',
      detailsEn: 'Thursday Bible Study',
      isLocked: true,
    },
    'groupleader-007': {
      name: '雅各',
      nameEn: 'Ya Ge',
      photo: group4,
      details: '周五晚上查经聚会',
      detailsEn: 'Friday Bible Study',
      isLocked: true,
    },
    'groupleader-008': {
      name: '腓力',
      nameEn: 'Fei Li',
      photo: group4,
      details: '三单元周中查经聚会',
      detailsEn: 'Third Unit Bible Study',
      isLocked: true,
    },
    'groupleader-009': {
      name: '巴拿巴',
      nameEn: 'Ba Na Ba',
      photo: group4,
      details: '314楼周中查经聚会',
      detailsEn: '314 Lou Bible Study',
      isLocked: true,
    },
    'groupleader-010': {
      name: '多马',
      nameEn: 'Duo Ma',
      photo: man1,
      details: '慕道友查经聚会',
      detailsEn: 'Non-Christian Group',
      isLocked: true,
    },

    'volunteer-001': {
      name: '李恩典',
      nameEn: 'Li Endian',
      photo: '/placeholder-admin-011.jpg',
      details: '音控义工',
      detailsEn: 'Sound Control',
      isLocked: true,
    },
    'volunteer-002': {
      name: '张平安',
      nameEn: 'Zhang Pingan',
      photo: '/placeholder-admin-012.jpg',
      details: '影音义工',
      detailsEn: 'Audio/Visual',
      isLocked: true,
    },
    'volunteer-003': {
      name: '王喜乐',
      nameEn: 'Wang Xile',
      photo: '/placeholder-admin-013.jpg',
      details: '接待义工',
      detailsEn: 'Hospitality',
      isLocked: true,
    },
    'volunteer-004': {
      name: '刘恩慈',
      nameEn: 'Liu Enci',
      photo: '/placeholder-admin-014.jpg',
      details: '接待义工',
      detailsEn: 'Hospitality',
      isLocked: true,
    },
    'volunteer-005': {
      name: '陈信实',
      nameEn: 'Chen Xinshi',
      photo: '/placeholder-admin-015.jpg',
      details: '接待义工',
      detailsEn: 'Hospitality',
      isLocked: true,
    },
    'volunteer-006': {
      name: '赵良善',
      nameEn: 'Zhao Liangshan',
      photo: '/placeholder-admin-016.jpg',
      details: '祷告会义工',
      detailsEn: 'Prayer Meeting',
      isLocked: true,
    },
    'volunteer-007': {
      name: '孙圣洁',
      nameEn: 'Sun Shengjie',
      photo: '/placeholder-admin-017.jpg',
      details: '祷告会义工',
      detailsEn: 'Prayer Meeting',
      isLocked: true,
    },
    'volunteer-008': {
      name: '吴忠心',
      nameEn: 'Wu Zhongxin',
      photo: '/placeholder-admin-018.jpg',
      details: '清洁义工',
      detailsEn: 'Cleaning',
      isLocked: true,
    },
    'volunteer-009': {
      name: '郑谦卑',
      nameEn: 'Zheng Qianbei',
      photo: '/placeholder-admin-019.jpg',
      details: '清洁义工',
      detailsEn: 'Cleaning',
      isLocked: true,
    },
    'volunteer-010': {
      name: '何良善',
      nameEn: 'He Liangshan',
      photo: '/placeholder-admin-020.jpg',
      details: '敬拜队义工',
      detailsEn: 'Worship Team',
      isLocked: true,
    },
    'volunteer-011': {
      name: '江恩典',
      nameEn: 'Jiang Endian',
      photo: '/placeholder-admin-041.jpg',
      details: '清洁义工',
      detailsEn: 'Cleaning',
      isLocked: true,
    },
    'volunteer-012': {
      name: '史真道',
      nameEn: 'Shi Zhendao',
      photo: '/placeholder-admin-042.jpg',
      details: '祷告会义工',
      detailsEn: 'Prayer Meeting',
      isLocked: true,
    },
    'congregation-001': {
      name: '林明道',
      nameEn: 'Lin Mingdao',
      photo: '/placeholder-admin-021.jpg',
      details: '敬拜队义工',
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
};

const usePersonStore = create(
  persist(
    set => ({
      persons: INITIAL_PERSONS,

      // Actions
      unlockPerson: id =>
        set(state => ({
          persons: {
            ...state.persons,
            [id]: { id, ...state.persons[id], isLocked: false },
          },
        })),

  guessDate: (id, { birthYear, joinMonth, joinYear }) => {
    const person = usePersonStore.getState().persons[id];
    if (!person) return false;

    const isCorrect =
      person.birthYear === birthYear &&
      person.joinMonth === joinMonth &&
      person.joinYear === joinYear;

    if (isCorrect) {
      set(state => {
        const updates = {
          ...state.persons,
          [id]: { ...state.persons[id], guessedDate: true },
        };

        // Unlock specific persons when groupleader-004 guesses correctly
        if (id === 'groupleader-004') {
          ['deacon-001', 'deacon-002', 'groupleader-003', 'elder-004'].forEach(
            personId => {
              updates[personId] = {
                ...updates[personId],
                isLocked: false,
              };
            }
          );
        }

        return { persons: updates };
      });
    }

    return isCorrect;
  },

  resetGuess: id =>
    set(state => ({
      persons: {
        ...state.persons,
        [id]: { ...state.persons[id], guessedDate: false },
      },
    })),

      resetStore: () =>
        set({
          persons: INITIAL_PERSONS,
        }),
    }),
    {
      name: 'person-store',
    }
  )
);

export default usePersonStore;
