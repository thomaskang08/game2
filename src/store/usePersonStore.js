import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';
import pastorImage from '../assets/images/pastor.png';
import peter from '../assets/images/peter.png';
import liujie from '../assets/images/liujie.png';
import bryanImage from '../assets/images/bryan.png';
import professor from '../assets/images/professorLi.png';
import zhangling from '../assets/images/zhangling.png';
import doctorz from '../assets/images/doctorz.png';
import renbing from '../assets/images/renbing.png';
import song from '../assets/images/song.png';
import wangshuya from '../assets/images/wangshuya.png';
import zheyu from '../assets/images/zheyu.png';
import eus from '../assets/images/eus.png';
import qiao from '../assets/images/qiao.png';
import lambseller from '../assets/images/lambseller.png';
import xiaogao from '../assets/images/xiaogao.png';
import xu from '../assets/images/xu.png';
import boss from '../assets/images/yonganboss.png';
import sunlihua from '../assets/images/sunlihua.png';
import chenxin from '../assets/images/chenxin.png';
import can from '../assets/images/woman2.png';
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
    nameEn: 'Xu Haibo',
    photo: xu,
    details: '文书工作',
    detailsEn: 'Secretary',
    joinYear: 1990,
    joinMonth: 4,
  },
  'elder-002': {
    name: '李英强',
    nameEn: 'Li Yingqiang',
    details: '行政',
    detailsEn: 'Administration',
    photo: professor,
    joinYear: 1996,
    joinMonth: 9,
  },
  'deacon-001': {
    name: '张灵',
    nameEn: 'Zhang Ling',
    details: '门徒培训',
    detailsEn: 'Discipleship',
    photo: zhangling,
    joinYear: 1992,
    joinMonth: 10,
  },
  'deacon-002': {
    name: '周哲',
    nameEn: 'Zhou Zhe',
    photo: peter,
    details: '宣教事工',
    detailsEn: 'Missionary',
    joinYear: 1995,
    joinMonth: 5,
  },

  'deacon-003': {
    name: '赵德宏',
    nameEn: 'Zhao Dehong',
    details: '主日学事工',
    detailsEn: 'Sunday School',
    photo: doctorz,
    joinYear: 1998,
    joinMonth: 9,
  },
  'groupleader-002': {
    name: '林舒雅',
    nameEn: 'Lin Shuya',
    details: '二单元查经聚会',
    photo: wangshuya,
    detailsEn: 'Unit 2 Bible Study',
    joinYear: 1996,
    joinMonth: 11,
  },
  'groupleader-004': {
    name: '张丰迪',
    nameEn: 'Zhang FengDi',
    details: '慕道友查经聚会',
    photo: eus,
    detailsEn: 'Non-Christian Group',
    joinYear: 1997,
    joinMonth: 9,
  },
  'groupleader-001': {
    name: '任兵',
    nameEn: 'Ren Bing',
    details: '周三晚上查经聚会',
    detailsEn: 'Wednesday Bible Study',
    photo: renbing,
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
    photo: liujie,
    details: '接待义工',
    detailsEn: 'Hospitality',
    joinYear: 1990,
    joinMonth: 1,
  },
  'volunteer-003': {
    name: '吴康',
    nameEn: 'Wu Kang',
    photo: lambseller,
    details: '接待义工',
    detailsEn: 'Hospitality',
    joinYear: 1996,
    joinMonth: 5,
  },
  'volunteer-008': {
    name: '宋长宁',
    nameEn: 'Song Changning',
    details: '清洁义工',
    detailsEn: 'Cleaning',
    photo: song,
    joinYear: 1997,
    joinMonth: 6,
  },
  'volunteer-001': {
    name: '王灿',
    nameEn: 'Wang Can',
    photo: can,
    details: '接待义工',
    detailsEn: 'Hospitality',
    joinYear: 1997,
    joinMonth: 8,
  },
  'volunteer-002': {
    name: '崔宇',
    nameEn: 'Cui Yu',
    details: '敬拜义工',
    photo: zheyu,
    detailsEn: 'Worship',
    joinYear: 1997,
    joinMonth: 9,
  },
  'volunteer-006': {
    name: '赵延龙',
    nameEn: 'Zhao YanLong',
    details: '祷告会义工',
    detailsEn: 'Hospitality',
    photo: boss,
    joinYear: 1999,
    joinMonth: 9,
  },
  'volunteer-009': {
    name: '高丽楠',
    nameEn: 'Gao Linan',
    photo: xiaogao,
    details: '清洁义工',
    detailsEn: 'Cleaning',
    joinYear: 1999,
    joinMonth: 12,
  },
  'volunteer-010': {
    name: '乔刚',
    nameEn: 'Qiao Gang',
    photo: qiao,
    details: '清洁义工',
    detailsEn: 'Cleaning',
    joinYear: 1999,
    joinMonth: 12,
  },
  'volunteer-007': {
    name: '孙丽华',
    nameEn: 'Sun LiHua',
    details: '祷告会义工',
    detailsEn: 'Prayer Meeting',
    joinYear: 2000,
    joinMonth: 4,
    photo: sunlihua,
  },
  'volunteer-005': {
    name: '陈信',
    nameEn: 'Chen Xin',
    photo: chenxin,
    details: '清洁义工',
    detailsEn: 'Cleaning',
    joinYear: 2001,
    joinMonth: 11,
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
      storage: safeStorage,
      // Keep only the player's progress from a saved game; names, photos and
      // dates always come from the current build so content updates show up.
      merge: (persisted, current) => ({
        ...current,
        persons: Object.fromEntries(
          Object.entries(current.persons).map(([id, person]) => [
            id,
            {
              ...person,
              guessedDate: persisted?.persons?.[id]?.guessedDate ?? false,
            },
          ])
        ),
      }),
    }
  )
);

export default usePersonStore;
