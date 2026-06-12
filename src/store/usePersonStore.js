import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import pastorImage from '../assets/people/pastor.png';
import xuImage from '../assets/people/xu.png';
import zhouImage from '../assets/people/zhou.png';
import bryanImage from '../assets/people/bryan.png';
import wangshuyaImage from '../assets/people/wangshuya.png';
import man2 from '../assets/people/man2.png';
import man3 from '../assets/people/man3.png';
import man67 from '../assets/people/man6-7.png';
import woman1 from '../assets/people/woman1.png';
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
    joinYear: 1982,
    joinMonth: 6,
  },
  'elder-001': {
    name: '徐海波',
    nameEn: 'Sun Haibo',
    photo: xuImage,
    details: '文书工作',
    detailsEn: 'Secretary',
    joinYear: 1990,
    joinMonth: 5,
  },
  'elder-002': {
    name: '李英强',
    nameEn: 'Li Yingqiang',
    photo: man2,
    details: '行政',
    detailsEn: 'Administration',
    joinYear: 1996,
    joinMonth: 9,
  },
  'deacon-001': {
    name: '张灵',
    nameEn: 'Zhang Ling',
    photo: woman1,
    details: '门徒培训',
    detailsEn: 'Discipleship',
    joinYear: 1992,
    joinMonth: 10,
  },
  'deacon-002': {
    name: '周哲',
    nameEn: 'Zhou Zhe',
    photo: zhouImage,
    details: '宣教事工',
    detailsEn: 'Missionary',
    joinYear: 1995,
    joinMonth: 2,
  },

  'deacon-003': {
    name: '赵德宏',
    nameEn: 'Zhao Dehong',
    photo: man3,
    details: '主日学事工',
    detailsEn: 'Sunday School',
    joinYear: 1998,
    joinMonth: 11,
  },
  'groupleader-002': {
    name: '王舒雅',
    nameEn: 'Wang Shuya',
    photo: wangshuyaImage,
    details: '二单元查经聚会',
    detailsEn: 'Unit 2 Bible Study',
    joinYear: 1996,
    joinMonth: 11,
  },
  'groupleader-004': {
    name: '张丰迪',
    nameEn: 'Zhang FengDi',
    photo: group4,
    details: '慕道友查经聚会',
    detailsEn: 'Non-Christian Group',
    joinYear: 1997,
    joinMonth: 9,
  },
  'groupleader-001': {
    name: '任兵',
    nameEn: 'Ren Bing',
    photo: man67,
    details: '周三晚上查经聚会',
    detailsEn: 'Wednesday Bible Study',
    joinYear: 1998,
    joinMonth: 10,
  },
  'groupleader-003': {
    name: '包老外',
    nameEn: 'Bao Laowai',
    photo: bryanImage,
    details: '英文角',
    detailsEn: 'English Corner',
    joinYear: 2001,
    joinMonth: 11,
  },
  'volunteer-004': {
    name: '刘洁',
    nameEn: 'Liu Jie',
    photo: '/placeholder-admin-014.jpg',
    details: '接待义工',
    detailsEn: 'Hospitality',
    joinYear: 1990,
    joinMonth: 1,
  },
  'volunteer-003': {
    name: '吴康',
    nameEn: 'Wu Kang',
    photo: '/placeholder-admin-013.jpg',
    details: '接待义工',
    detailsEn: 'Hospitality',
    joinYear: 1996,
    joinMonth: 5,
  },
  'volunteer-001': {
    name: '王灿',
    nameEn: 'Wang Can',
    photo: '/placeholder-admin-011.jpg',
    details: '接待义工',
    detailsEn: 'Hospitality',
    joinYear: 1997,
    joinMonth: 7,
  },

  'volunteer-008': {
    name: '宋长宁',
    nameEn: 'Song Changning',
    photo: '/placeholder-admin-018.jpg',
    details: '清洁义工',
    detailsEn: 'Cleaning',
    joinYear: 1997,
    joinMonth: 6,
  },
  'volunteer-002': {
    name: '崔宇',
    nameEn: 'Cui Yu',
    photo: '/placeholder-admin-012.jpg',
    details: '敬拜义工',
    detailsEn: 'Worship',
    joinYear: 1997,
    joinMonth: 11,
  },
  'volunteer-006': {
    name: '赵延龙',
    nameEn: 'Zhao YanLong',
    photo: '/placeholder-admin-016.jpg',
    details: '祷告会义工',
    detailsEn: 'Hospitality',
    joinYear: 1999,
    joinMonth: 9,
  },

  'volunteer-007': {
    name: '孙丽华',
    nameEn: 'Sun LiHua',
    photo: '/placeholder-admin-017.jpg',
    details: '祷告会义工',
    detailsEn: 'Prayer Meeting',
    joinYear: 2001,
    joinMonth: 4,
  },
  'volunteer-009': {
    name: '高松浩',
    nameEn: 'Gao Songhao',
    photo: '/placeholder-admin-019.jpg',
    details: '清洁义工',
    detailsEn: 'Cleaning',
    joinYear: 2001,
    joinMonth: 12,
  },
  'volunteer-010': {
    name: '乔刚',
    nameEn: 'Qiao Gang',
    photo: '/placeholder-admin-018.jpg',
    details: '清洁义工',
    detailsEn: 'Cleaning',
    joinYear: 2001,
    joinMonth: 12,
  },
  'volunteer-005': {
    name: '陈信',
    nameEn: 'Chen Xin',
    photo: '/placeholder-admin-015.jpg',
    details: '清洁义工',
    detailsEn: 'Cleaning',
    joinYear: 2002,
    joinMonth: 5,
  },
};

const usePersonStore = create(
  persist(
    (set, get) => ({
      persons: INITIAL_PERSONS,

      // Actions
      guessDate: (id, { joinMonth, joinYear }) => {
        const person = get().persons[id];
        if (!person) return false;

        const isCorrect =
          person.joinMonth === joinMonth && person.joinYear === joinYear;

        if (isCorrect) {
          set(state => ({
            persons: {
              ...state.persons,
              [id]: { ...state.persons[id], guessedDate: true },
            },
          }));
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

      revealAllDates: () =>
        set(state => {
          const updatedPersons = {};
          Object.keys(state.persons).forEach(id => {
            updatedPersons[id] = { ...state.persons[id], guessedDate: true };
          });
          return { persons: updatedPersons };
        }),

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
