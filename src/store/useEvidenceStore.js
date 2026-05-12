import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { REJECTION_LETTER } from '../constants/rejection-letter';
import {
  ASK_MONEY_LETTER,
  LETTER_FROM_FAMILY,
  NEW_LEAD,
} from '../constants/detective-ask-money';
import { ANONYMOUS_LETTER_ENGLISH } from '../constants/anonymous-letter';
import {
  ELDER_004_COMPLAINT_LETTER,
  ELDER_004_ENGLISH_CORNER_PAMPHLET,
  ELDER_004_POEM,
  ELDER_004_HEAVEN_SECRET,
  ELDER_004_COMPLAIN_LEADER,
  ELDER_004_BIBLE_NOTES,
} from '../constants/elder-004';
import { FAMILY_LETTER, MOM_LETTER } from '../constants/mom-letter';

const initialEvidences = [
  {
    type: 'image',
    content: `src/assets/newspaper_ad.png`,
    code: '94-01-BS',
    title: 'Newspaper Ad',
    revealed: false,
  },
  {
    type: 'text',
    content: REJECTION_LETTER,
    code: '94-03-BS',
    title: 'Rejection Letter',
    revealed: false,
  },
  {
    type: 'image',
    content: `src/assets/diploma.png`,
    code: '94-03-BS',
    title: 'Diploma',
    revealed: false,
  },
  {
    type: 'text',
    content: FAMILY_LETTER,
    code: '94-11-JS',
    revealed: false,
    title: 'Letter to Family I',
  },
  {
    type: 'text',
    content: MOM_LETTER,
    code: '95-11-JS',
    revealed: false,
    title: 'Letter to Family II',
  },
  {
    type: `image`,
    content: `src/assets/missing_poster.png`,
    title: '96-08-BS',
    code: 'america-006',
    revealed: false,
  },
  {
    type: `text`,
    content: LETTER_FROM_FAMILY,
    code: '96-12-ZD',
    revealed: false,
    title: "Letter from Bryan's family",
  },
  {
    type: `text`,
    content: ASK_MONEY_LETTER,
    code: '97-01-JS',
    revealed: false,
    title: 'Detective Letter',
    backgroundUrl: `src/assets/old-paper-background.jpg`,
    font: 'font-chinese',
  },
  {
    type: 'text',
    content: ANONYMOUS_LETTER_ENGLISH,
    code: '00-02-??',
    title: 'The new lead',
    revealed: true,
  },
  {
    type: `text`,
    content: NEW_LEAD,
    code: '00-05-ZD',
    revealed: true,
    title: 'New lead notice',
  },
  {
    type: `text`,
    content: 'Xu note to Bryan, no groupleader romance.',
    code: 'groupleader-004-001',
    revealed: false,
  },
  {
    type: `text`,
    content: 'Play game, dont get tradition respect elder.',
    code: 'groupleader-004-002',
    revealed: false,
  },
  {
    type: `text`,
    content: 'Peaked at Heaven secret from Xu.',
    code: 'groupleader-004-003',
    revealed: false,
  },
  {
    type: `text`,
    content: 'Yang Qian promted by Xu (li on my side) <PHOTO>',
    code: 'groupleader-004-004',
    revealed: false,
  },
  {
    type: `text`,
    content: 'bored, all I do take photos. ask the girl out, girl walked away.',
    code: 'groupleader-004-005',
    revealed: false,
  },
  {
    type: 'text',
    content: 'classroom photo 2 with Zhou leader',
    code: 'groupleader-004-006',
    revealed: false,
  },
  {
    type: 'text',
    content:
      "I don't want people to think I learned English just to lure laowai. He's way too over the board, and he doesn't know to be subtle.",
    code: 'groupleader-003-001',
    revealed: false,
  },
  {
    type: 'text',
    content:
      'I borrowed laowai camera, and he sent me these photos, which is too open but I appreciate the photos',
    code: 'groupleader-003-002',
    revealed: false,
  },
  {
    type: 'text',
    content:
      "I tried to read the English bible today and I think it's actually easier to understand",
    code: 'groupleader-003-003',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Vocabulary list note',
    code: 'groupleader-003-004',
    revealed: false,
  },
  {
    type: 'text',
    content:
      "反馈表 don't mention identifiable info, she wrote it and returned with a note from Xu mentioning Jiang (English worship song is weird, I'm not a member yet this form is for member, but I think it's weird) (Wang join 1)",
    code: 'groupleader-003-005',
    revealed: false,
  },
  {
    type: 'text',
    content:
      'Lao wai joined the church, not a good look cause rumor. (Wang join 2 solve)',
    code: 'groupleader-003-006',
    revealed: false,
  },
  {
    type: 'text',
    content:
      'Lao wai camera had a much better camera than Zhou. And Zhou no longer can brag about his china made camera, the Chinese date red print is ugly anyways.',
    code: 'groupleader-003-007',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Burned all letter with him',
    code: 'groupleader-003-008',
    revealed: false,
  },
  {
    type: 'text',
    content: `Yang's sad because I sent her present, but I think her husband don't remember my 30th birthday`,
    code: 'groupleader-003-009',
    revealed: false,
  },
  {
    type: 'text',
    content: "Pretty girl Wang shuya has a journal, I'm doing it too.",
    code: 'deacon-002-001',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Wang shuya English is way worse than mine',
    code: 'deacon-002-002',
    revealed: false,
  },
  {
    type: 'text',
    content:
      'I tried to ask Shuya about Laowai and is there something, but decided to leave it. I hope she becomes church member during easter, so I can ask her as an older church member to not hide secret. (Wang join 3 solve, Yang join 1)',
    code: 'deacon-002-003',
    revealed: false,
  },
  {
    type: 'text',
    content: 'English leader Trip with Shuya, Laowai, and Zhuozhe (photo copy)',
    code: 'deacon-002-004',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Forrest Pump poster',
    code: 'deacon-001-001',
    revealed: false,
  },
  {
    type: 'text',
    content:
      "Testimony, before, after I joined, stopped watching hollywood movies easy, even Forrest Pump, it's not good for my addiction. (Join 1)",
    code: 'deacon-001-002',
    revealed: false,
  },
  {
    type: 'text',
    content:
      'English corner rules- only church member can be a leader. (Join 2)',
    code: 'deacon-001-003',
    revealed: false,
  },
  {
    type: 'text',
    content:
      'English corner notes and schedule (add a permanent English corner banner, approved by Pastor)',
    code: 'deacon-001-004',
    revealed: false,
  },
  {
    type: 'text',
    content: 'English questions to ask Laowai',
    code: 'deacon-001-005',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Tou pai laowai he wang shuya',
    code: 'deacon-001-006',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Tou pai wang shuya',
    code: 'deacon-001-007',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Church photos (yang qian join conference, shorts)',
    code: 'deacon-001-008',
    revealed: false,
  },
  {
    type: 'text',
    content: 'Church new year photo',
    code: 'deacon-001-009',
    revealed: false,
  },
  {
    type: 'text',
    content: 'English corner photo yang qian group leader (Yang join 2)',
    code: 'deacon-001-010',
    revealed: false,
  },
  {
    type: 'text',
    content: ELDER_004_COMPLAINT_LETTER,
    code: 'elder-004-001',
    revealed: false,
  },
  {
    type: 'text',
    content:
      'Established on Jan 1983 (dog year), code name Yong Xing Elementary school',
    code: 'elder-004-002',
    revealed: false,
  },
  {
    type: 'text',
    content: ELDER_004_ENGLISH_CORNER_PAMPHLET,
    code: 'elder-004-003',
    revealed: false,
  },
  {
    type: 'text',
    content: ELDER_004_POEM,
    code: 'elder-004-004',
    revealed: false,
  },
  {
    type: 'text',
    content: ELDER_004_HEAVEN_SECRET,
    code: 'elder-004-005',
    revealed: false,
  },
  {
    type: 'text',
    content: ELDER_004_COMPLAIN_LEADER,
    code: 'elder-004-006',
    revealed: false,
  },
  {
    type: 'text',
    content: ELDER_004_BIBLE_NOTES,
    code: 'elder-004-007',
    revealed: false,
  },
];

export const useEvidenceStore = create(
  persist(
    (set, get) => ({
      evidences: initialEvidences,

      revealEvidence: code => {
        const matchingItems = get().evidences.filter(
          evidence => evidence.code === code
        );

        set(state => ({
          evidences: state.evidences.map(evidence =>
            evidence.code === code ? { ...evidence, revealed: true } : evidence
          ),
        }));

        return matchingItems.map(item => ({ ...item, revealed: true }));
      },

      getRevealedEvidences: () => {
        return get().evidences.filter(evidence => evidence.revealed);
      },

      resetEvidences: () => set({ evidences: initialEvidences }),
    }),
    {
      name: 'evidence-storage',
    }
  )
);
