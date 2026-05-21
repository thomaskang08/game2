import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ANONYMOUS_LETTER_ENGLISH,
  ASK_MONEY_LETTER,
  NEW_LEAD,
} from '../constants/intro';
import { MOM_LETTER, REJECTION_LETTER } from '../constants/bryan';
import {
  CHURCH_COMMUNICATION,
  ELEMENTARY_SCHOOL_INTRO,
  HOUSE_CHURCH_INTRO,
  TRANSLATION_NOTE,
  EVERLASTING_PROSPERITY,
} from '../constants/church';
import {
  ANNONYMOUS_REFLECTION,
  DOCTOR_Z,
  INTERVIEW_LUKE,
  INTERVIEW_TRANSCRIPT_ESTHER,
  LUKE_BAO,
  LUKE_TO_DOCTOR,
  PETER_REFLECTION,
  STOP_RUMOR,
  ZODIAC_COMPLAINT,
} from '../constants/gcg';
import {
  WELCOME_LETTER_PROF_LI,
  CONCERNED_ZHENJIU_LETTER,
  DIPLOMA_REQUEST,
  BRIDGE_OF_GRACE_ANNOUNCEMENT,
  HANNAH_INTERVIEW,
  ZHENJIU_INCIDENT_REPORT,
  PAUL_TO_KURT,
  JOHNSON_LETTER,
} from '../constants/ecg';
import {
  INTERNAL_NOTICE_PAUSE,
  FELLOWSHIP_SURVEY,
  HANDWRITTEN_NOTE,
  HONG_KONG_LETTER,
  POLICY_MEMO,
} from '../constants/pause';
import {
  INTERVIEW_WU_GE,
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

// ox-demons and snake spirit: photo with text
// Yong Xing Community Laboratory Middle School: Affiliation of BTE University. Part of the plan for middle school and elementary, however no elementary due to budget.
// midwestern: prof li diploma
// Brother Bao: known as Bao laowai / bryan stenburg
// Yong Xing Unit 3, 667 hao: now is identified as Eternal joy house church

export const evidenceContentMap = {
  'Newspaper Ad': `src/assets/newspaper_ad.png`,
  'Rejection Letter': REJECTION_LETTER,
  Diploma: `src/assets/diploma.png`,
  'Letter to Family': MOM_LETTER,
  'Missing Poster': `src/assets/missing_poster.png`,
  'Detective Letter': ASK_MONEY_LETTER,
  'The new lead': ANONYMOUS_LETTER_ENGLISH,
  'New lead notice': NEW_LEAD,
  'House church intro': HOUSE_CHURCH_INTRO,
  'Eternal Joy church intro': ELEMENTARY_SCHOOL_INTRO,
  'Translation Note': TRANSLATION_NOTE,
  'Church Communication Guidance': CHURCH_COMMUNICATION,
  'Everlasting Prosperity': EVERLASTING_PROSPERITY,
  'Welcome Letter - Professor Li': WELCOME_LETTER_PROF_LI,
  'Stop the rumor': STOP_RUMOR,
  'Interview Transcript - Esther': INTERVIEW_TRANSCRIPT_ESTHER,
  'Share Your Reflections - Peter': PETER_REFLECTION,
  'Annonymous Reflection': ANNONYMOUS_REFLECTION,
  'Interview Transcript - Luke': INTERVIEW_LUKE,
  'Doctor Z Letter': DOCTOR_Z,
  'Letter from Luke to Bryan': LUKE_BAO,
  'Luke to Doctor Z': LUKE_TO_DOCTOR,
  'Zodiac Complaint': ZODIAC_COMPLAINT,
  'Concerned Brother Letter - Zhenjiu': CONCERNED_ZHENJIU_LETTER,
  'Diploma Display Request': DIPLOMA_REQUEST,
  'Bridge of Grace Announcement': BRIDGE_OF_GRACE_ANNOUNCEMENT,
  'Interview Record - Hannah': HANNAH_INTERVIEW,
  'Zhenjiu Incident Report': ZHENJIU_INCIDENT_REPORT,
  'Letter from Paul to Kurt': PAUL_TO_KURT,
  'Letter from Johnson': JOHNSON_LETTER,
  'Internal Notice - Fellowship Pause': INTERNAL_NOTICE_PAUSE,
  'Fellowship Survey - Autumn 1993': FELLOWSHIP_SURVEY,
  'Handwritten Note - Shepherd Names': HANDWRITTEN_NOTE,
  'Letter from Hong Kong': HONG_KONG_LETTER,
  'Policy Memo - Real Names': POLICY_MEMO,
  'Interview Notes - Brother Wu Ge': INTERVIEW_WU_GE,
  'Interview Notes - Brother Zheyu (Part 1)': INTERVIEW_ZHEYU_PART1,
  'Interview Notes - Brother Zheyu (Part 2)': INTERVIEW_ZHEYU_PART2,
  'QQ Message - Zheyu to Wu Ge': QQ_ZHEYU_TO_WU,
  'QQ Chat - Ren Bing and Peter': QQ_REN_BING_PETER,
  'Ren Bing Alibi Evidence': REN_BING_ALIBI,
  'Anonymous QQ Channel Post': ANONYMOUS_QQ_POST,
  'College Dropout Theory': COLLEGE_DROPOUT_THEORY,
  'Pastor Lang Marriage Rumor': PASTOR_LANG_MARRIAGE_RUMOR,
  'Maria Statement - Pastor Lang Location': MARIA_STATEMENT,
  'Three Members Quit': THREE_QUIT,
  'Restaurant Owner Notes': RESTAURANT_OWNER_NOTES,
  'Qiao Shifu Notes': QIAO_SHIFU_NOTES,
  'Divorced Woman Statement': DIVORCE_LADY_STATEMENT,
};

// Metadata only (persisted)
const initialEvidences = [
  // Bryan Stenburg
  {
    type: 'text',
    date: '2006-06',
    title: 'The new lead',
    revealed: true,
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['delong', 'david'],
    content: ASK_MONEY_LETTER,
    date: '2003-01',
    revealed: false,
    title: 'Detective Letter',
  },
  {
    type: `text`,
    date: '2006-05',
    revealed: true,
    title: 'New lead notice',
    isRead: false,
  },
  {
    type: 'image',
    keywords: ['85124491', 'telecommunicationsandenglish'],
    date: '2000-01',
    title: 'Newspaper Ad',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['bryanstenburg'],
    date: '2000-03',
    title: 'Rejection Letter',
    revealed: false,
    isRead: false,
  },
  {
    type: 'image',
    keywords: ['bryanstenburg'],
    date: '2000-03',
    title: 'Diploma',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['bryanstenburg', 'jonathanstenburg'],
    date: '2001-11',
    revealed: false,
    title: 'Letter to Family',
    isRead: false,
  },
  {
    type: `image`,
    keywords: ['bryanstenburg'],
    title: 'Missing Poster',
    date: '2002-08',
    revealed: false,
    isRead: false,
  },
  // Church Intro
  {
    type: `text`,
    date: '2001-12',
    keywords: ['housechurch'],
    revealed: false,
    title: 'House church intro',
    isRead: false,
  },
  {
    type: `text`,
    date: '2002-12',
    keywords: ['eternaljoyelementary', 'principallang'],
    revealed: false,
    title: 'Eternal Joy church intro',
    isRead: false,
  },
  {
    type: `text`,
    date: '2002-12',
    keywords: ['baolaowai', 'principallang'],
    revealed: false,
    title: 'Translation Note',
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['everlastingprosperity', 'yongxing'],
    date: '1990-09',
    title: 'Everlasting Prosperity',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: [
      'shareyourreflections',
      'bridgeofgrace',
      'upperroommeeting',
      'lostsheepsurvey',
    ],
    date: '1990-09',
    title: 'Church Communication Guidance',
    revealed: false,
    isRead: false,
  },
  // GCG
  {
    type: `text`,
    keywords: ['liuyueyun', '18273969238'],
    title: 'Stop the rumor',
    date: '2003-02',
    revealed: false,
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['Esther'],
    date: '2003-01',
    revealed: false,
    title: 'Interview Transcript - Esther',
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['Esther'],
    date: '2003-01',
    revealed: false,
    title: 'Share Your Reflections - Peter',
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['englishgang'],
    date: '2003-01',
    revealed: false,
    title: 'Annonymous Reflection',
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['luke'],
    date: '2003-01',
    revealed: false,
    title: 'Interview Transcript - Luke',
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['doctorz', 'hannah', 'baolaowai'],
    date: '2003-01',
    revealed: false,
    title: 'Doctor Z Letter',
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['luke', 'hannah'],
    date: '2003-01',
    revealed: false,
    title: 'Letter from Luke to Bryan',
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['luke', 'doctorz'],
    date: '2003-01',
    revealed: false,
    title: 'Luke to Doctor Z',
    isRead: false,
  },
  {
    type: `text`,
    keywords: ['doctorz', 'zodiac'],
    date: '2003-01',
    revealed: false,
    title: 'Zodiac Complaint',
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['professorli', 'brotherlang'],
    date: '1996-04',
    title: 'Welcome Letter - Professor Li',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['zhenjiu', 'qi', 'meridians'],
    date: '1996-04',
    title: 'Concerned Brother Letter - Zhenjiu',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['professorli', 'diploma', 'bryanzhou'],
    date: '1996-04',
    title: 'Diploma Display Request',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['bridgeofgrace', 'professorli', 'englishcorner'],
    date: '1996-04',
    title: 'Bridge of Grace Announcement',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['hannah', 'bryanzhou'],
    date: '1996-04',
    title: 'Interview Record - Hannah',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['zhenjiu', 'beatrice', 'bridgeofgrace'],
    date: '2025-10',
    title: 'Zhenjiu Incident Report',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['paul', 'kurt', 'zhenjiu'],
    date: '2025-10',
    title: 'Letter from Paul to Kurt',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['grantavenuechinatown', 'liyingqiang'],
    date: '2001-01',
    title: 'Letter from Johnson',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['tongzhou', 'servingbrothers', 'shepherdnames'],
    date: '1989-08',
    title: 'Internal Notice - Fellowship Pause',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['lostsheepsurvey', 'fellowship'],
    date: '1993-09',
    title: 'Fellowship Survey - Autumn 1993',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['stephen', 'shepherdnames', 'brotherlang'],
    date: '1993-09',
    title: 'Handwritten Note - Shepherd Names',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['davidwong', 'hongkong', 'brotherlang'],
    date: '1993-11',
    title: 'Letter from Hong Kong',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['realnames', 'shepherdnames', 'servingbrothers'],
    date: '1993-12',
    title: 'Policy Memo - Real Names',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['wuge', 'lambskewers', 'brotherzheyu'],
    date: '1996-06',
    title: 'Interview Notes - Brother Wu Ge',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['zheyu'],
    date: '2002-09',
    title: 'Interview Notes - Brother Zheyu (Part 1)',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['zheyu', 'renbing'],
    date: '2002-10',
    title: 'Interview Notes - Brother Zheyu (Part 2)',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['zheyu', 'wuge', 'pastorsdaughter'],
    date: '2002-11',
    title: 'QQ Message - Zheyu to Wu Ge',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['renbing', 'peter', 'massage', 'photo'],
    date: '2001-11',
    title: 'QQ Chat - Ren Bing and Peter',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['renbing'],
    date: '2001-12',
    title: 'Ren Bing Alibi Evidence',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['renbing', 'collegedropout', 'mentallyunstable'],
    date: '2001-12',
    title: 'Anonymous QQ Channel Post',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['collegedropout', 'dementia', 'qiaoshifu', 'restaurant'],
    date: '2002-01',
    title: 'College Dropout Theory',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['pastorlang', 'maria', 'america'],
    date: '2002-01',
    title: 'Pastor Lang Marriage Rumor',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['maria', 'pastorlang', 'hebei'],
    date: '2002-02',
    title: 'Maria Statement - Pastor Lang Location',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['restaurantowner', 'collegedropout', 'qiaoshifu'],
    date: '2002-02',
    title: 'Three Members Quit',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['restaurantowner', 'gatherings'],
    date: '2002-03',
    title: 'Restaurant Owner Notes',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['qiaoshifu', 'food'],
    date: '2002-03',
    title: 'Qiao Shifu Notes',
    revealed: false,
    isRead: false,
  },
  {
    type: 'text',
    keywords: ['divorcedwoman', 'pastorlang', 'professorli', 'englishcorner'],
    date: '2002-03',
    title: 'Divorced Woman Statement',
    revealed: false,
    isRead: false,
  },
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
