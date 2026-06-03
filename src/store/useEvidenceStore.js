import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ANONYMOUS_LETTER_ENGLISH,
  DETECTIVE_LETTER,
  NEW_LEAD,
  OXSNAKE,
} from '../constants/intro';
import {
  DIPLOMA,
  MISSING_POSTER,
  MOM_LETTER,
  REJECTION_LETTER,
  MIDDLE_SCHOOL,
} from '../constants/bryan';
import { HOUSE_CHURCH_INTRO, CHURCH_TERMINOLOGY } from '../constants/church';
import {
  ANNONYMOUS_REFLECTION,
  DOCTOR_Z,
  INTERVIEW_LUKE,
  INTERVIEW_TRANSCRIPT_ESTHER,
  LUKE_TO_DOCTOR,
  PETER_REFLECTION,
  ZODIAC_COMPLAINT,
} from '../constants/gcg';
import {
  WELCOME_LETTER_PROF_LI,
  DIPLOMA_REQUEST,
  BRIDGE_OF_GRACE_ANNOUNCEMENT,
  HANNAH_INTERVIEW,
  ZHENJIU_INCIDENT_REPORT,
  PAUL_TO_KURT,
  JOHNSON_LETTER,
  PRAISE_CHURCH,
  TRANSLATION_NOTE,
} from '../constants/ecg';
import {
  INTERNAL_NOTICE_PAUSE,
  FELLOWSHIP_SURVEY,
  HANDWRITTEN_NOTE,
  HONG_KONG_LETTER,
  POLICY_MEMO,
} from '../constants/pause';
import {
  INTERVIEW_ZHEYU_PART1,
  INTERVIEW_ZHEYU_PART2,
  QQ_ZHEYU_TO_WU,
  QQ_REN_BING_PETER,
  REN_BING_ALIBI,
  ANONYMOUS_QQ_POST,
  COLLEGE_DROPOUT_THEORY,
  PASTOR_LANG_MARRIAGE_RUMOR,
  MARIA_STATEMENT,
  THREE_QUIT,
  RESTAURANT_OWNER_NOTES,
  QIAO_SHIFU_NOTES,
  DIVORCE_LADY_STATEMENT,
} from '../constants/side';
import {
  QIAO_INTERVIEW,
  NEWS_STAND,
  MOM_DEMENTIA,
  MESSAGE_FROM_ISAAC_TO_EUS,
  ISAAC,
} from '../constants/qiao';
import {
  ZHENJIU_EVENT_POSTER,
  PETER_LETER,
  SHARE_YOUR_ACCUSATION,
} from '../constants/zheyu';

// ox-demons and snake spirit: photo with text
// Yong Xing Community Laboratory Middle School: Affiliation of BTE University. Part of the plan for middle school and elementary, however no elementary due to budget.
// midwestern: prof li diploma
// Brother Bao: known as Bao laowai / bryan stenburg
// Yong Xing Unit 3, 667 hao: now is identified as Eternal joy house church
// Esther: the laowai did not put his real name in "Chart of Servants"

// Import all evidence objects directly
const initialEvidences = [
  CHURCH_TERMINOLOGY,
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
  INTERVIEW_LUKE,
  DOCTOR_Z,
  LUKE_TO_DOCTOR,
  ZODIAC_COMPLAINT,
  WELCOME_LETTER_PROF_LI,
  DIPLOMA_REQUEST,
  BRIDGE_OF_GRACE_ANNOUNCEMENT,
  HANNAH_INTERVIEW,
  ZHENJIU_INCIDENT_REPORT,
  PAUL_TO_KURT,
  JOHNSON_LETTER,
  PRAISE_CHURCH,
  INTERNAL_NOTICE_PAUSE,
  FELLOWSHIP_SURVEY,
  HANDWRITTEN_NOTE,
  HONG_KONG_LETTER,
  POLICY_MEMO,
  INTERVIEW_ZHEYU_PART1,
  INTERVIEW_ZHEYU_PART2,
  QQ_ZHEYU_TO_WU,
  QQ_REN_BING_PETER,
  REN_BING_ALIBI,
  ANONYMOUS_QQ_POST,
  COLLEGE_DROPOUT_THEORY,
  PASTOR_LANG_MARRIAGE_RUMOR,
  MARIA_STATEMENT,
  THREE_QUIT,
  RESTAURANT_OWNER_NOTES,
  QIAO_SHIFU_NOTES,
  DIVORCE_LADY_STATEMENT,
  QIAO_INTERVIEW,
  NEWS_STAND,
  MOM_DEMENTIA,
  MESSAGE_FROM_ISAAC_TO_EUS,
  ISAAC,
  ZHENJIU_EVENT_POSTER,
  PETER_LETER,
  SHARE_YOUR_ACCUSATION,
];

export const useEvidenceStore = create(
  persist(
    (set, get) => ({
      evidences: initialEvidences,

      revealEvidence: keyword => {
        const normalizedKeyword = keyword
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '');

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
  )
);
