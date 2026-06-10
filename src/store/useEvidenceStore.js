import { create } from 'zustand';
// import { persist } from 'zustand/middleware';
import {
  LUKE_TO_KURT,
  HANNAH_BRIDGE_OF_GRACE,
  PETER_JOIN_RESTAURANT_PHOTO,
  LUKE_PETER,
  UNIT_3667,
  QIAO_IMAGE,
  XIAOLI_IMAGE,
  MIDDLE_SCHOOL,
  ANONYMOUS_LETTER_ENGLISH,
  OXSNAKE,
  DETECTIVE_LETTER,
  NEW_LEAD,
  REJECTION_LETTER,
  DIPLOMA,
  MOM_LETTER,
  MISSING_POSTER,
  HOUSE_CHURCH_INTRO,
  TRANSLATION_NOTE,
  INTERVIEW_TRANSCRIPT_ESTHER,
  PETER_REFLECTION,
  ANNONYMOUS_REFLECTION,
  DOCTOR_Z,
  LUKE_TO_DOCTOR,
  ZODIAC_COMPLAINT,
  WELCOME_LETTER_PROF_LI,
  DIPLOMA_REQUEST,
  BRIDGE_OF_GRACE_ANNOUNCEMENT,
  HANNAH_INTERVIEW,
  JOHNSON_LETTER,
  INTERNAL_NOTICE_PAUSE,
  FELLOWSHIP_SURVEY,
  HONG_KONG_LETTER,
  POLICY_MEMO,
  INTERVIEW_ZHEYU_PART1,
  PASTOR_LANG_MARRIAGE_RUMOR,
  DIVORCE_LADY_STATEMENT,
  QIAO_INTERVIEW,
  NEWS_STAND,
  MOM_DEMENTIA,
  MESSAGE_FROM_ISAAC_TO_EUS,
  ISAAC,
  ZHENJIU_EVENT_POSTER,
  PETER_LETER,
  SHARE_YOUR_ACCUSATION,
  XIAOGAO_INTERVIEW,
  YONG_AN_RESTAURANT,
  REFLECTION_LETTER_XIAOGAO,
  WU_GE_IMAGE,
  RESTAURANT_OWNER_INTERVIEW,
  INTERVIEW_WU_GE,
  ESTHER_TESTIMONY,
  DAVID_TESTIMONTY,
  TITNAIC_POSTER,
  PETER_ENGLISH_CORNER,
  WANGJIE_CHECKIN_NOTE,
  SERMON_1,
  SERMON_2,
  KURT_TESTIMONY,
} from '../constants/main';

// ox-demons and snake spirit: photo with text
// Yong Xing Community Laboratory Middle School: Affiliation of BTE University. Part of the plan for middle school and elementary, however no elementary due to budget.
// midwestern: prof li diploma
// Brother Bao: known as Bao laowai / bryan stenburg
// Yong Xing Unit 3, 667 hao: now is identified as Eternal joy house church
// Esther: the laowai did not put his real name in "Chart of Servants"

// Import all evidence objects directly
const initialEvidences = [
  LUKE_TO_KURT,
  HANNAH_BRIDGE_OF_GRACE,
  PETER_JOIN_RESTAURANT_PHOTO,
  LUKE_PETER,
  UNIT_3667,
  QIAO_IMAGE,
  XIAOLI_IMAGE,
  MIDDLE_SCHOOL,
  ANONYMOUS_LETTER_ENGLISH,
  OXSNAKE,
  DETECTIVE_LETTER,
  NEW_LEAD,
  REJECTION_LETTER,
  DIPLOMA,
  MOM_LETTER,
  MISSING_POSTER,
  HOUSE_CHURCH_INTRO,
  TRANSLATION_NOTE,
  INTERVIEW_TRANSCRIPT_ESTHER,
  PETER_REFLECTION,
  ANNONYMOUS_REFLECTION,
  DOCTOR_Z,
  LUKE_TO_DOCTOR,
  ZODIAC_COMPLAINT,
  WELCOME_LETTER_PROF_LI,
  DIPLOMA_REQUEST,
  BRIDGE_OF_GRACE_ANNOUNCEMENT,
  HANNAH_INTERVIEW,
  JOHNSON_LETTER,
  INTERNAL_NOTICE_PAUSE,
  FELLOWSHIP_SURVEY,
  HONG_KONG_LETTER,
  POLICY_MEMO,
  INTERVIEW_ZHEYU_PART1,
  PASTOR_LANG_MARRIAGE_RUMOR,
  DIVORCE_LADY_STATEMENT,
  QIAO_INTERVIEW,
  NEWS_STAND,
  MOM_DEMENTIA,
  MESSAGE_FROM_ISAAC_TO_EUS,
  ISAAC,
  ZHENJIU_EVENT_POSTER,
  PETER_LETER,
  SHARE_YOUR_ACCUSATION,
  XIAOGAO_INTERVIEW,
  YONG_AN_RESTAURANT,
  REFLECTION_LETTER_XIAOGAO,
  WU_GE_IMAGE,
  RESTAURANT_OWNER_INTERVIEW,
  INTERVIEW_WU_GE,
  ESTHER_TESTIMONY,
  DAVID_TESTIMONTY,
  TITNAIC_POSTER,
  PETER_ENGLISH_CORNER,
  WANGJIE_CHECKIN_NOTE,
  SERMON_1,
  SERMON_2,
  KURT_TESTIMONY,
];

export const useEvidenceStore = create(
  // persist(
  (set, get) => ({
    evidences: initialEvidences,

    revealEvidence: keyword => {
      const normalizedKeyword = keyword.toLowerCase().replace(/[^a-z0-9]/g, '');

      const matchingItems = get().evidences.filter(evidence =>
        evidence.keywords?.some(evidenceKeyword =>
          normalizedKeyword.includes(evidenceKeyword.toLowerCase())
        )
      );

      set(state => ({
        evidences: state.evidences.map(evidence =>
          evidence.keywords?.some(evidenceKeyword =>
            normalizedKeyword.includes(evidenceKeyword.toLowerCase())
          )
            ? { ...evidence, revealed: true }
            : evidence
        ),
      }));

      return matchingItems.map(item => ({ ...item, revealed: true }));
    },

    markAsRead: title => {
      set(state => ({
        evidences: state.evidences.map(evidence =>
          evidence.title === title ? { ...evidence, isRead: true } : evidence
        ),
      }));
    },

    resetEvidences: () => set({ evidences: initialEvidences }),
  }),
  {
    name: 'evidence-storage',
  }
  // )
);
