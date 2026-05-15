import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { REJECTION_LETTER } from '../constants/rejection-letter';
import {
  ASK_MONEY_LETTER,
  HOUSE_CHURCH_INTRO,
  NEW_LEAD,
} from '../constants/detective-ask-money';
import { ANONYMOUS_LETTER_ENGLISH } from '../constants/anonymous-letter';
import { MOM_LETTER } from '../constants/mom-letter';

const initialEvidences = [
  {
    type: 'image',
    keywords: ['85124491', 'telecommunicationsandenglish'],
    content: `src/assets/newspaper_ad.png`,
    date: '1994-01',
    title: 'Newspaper Ad',
    revealed: false,
  },
  {
    type: 'text',
    keywords: ['bryanstenburg'],
    content: REJECTION_LETTER,
    date: '1994-03',
    title: 'Rejection Letter',
    revealed: false,
  },
  {
    type: 'image',
    keywords: ['bryanstenburg'],
    content: `src/assets/diploma.png`,
    date: '1994-03',
    title: 'Diploma',
    revealed: false,
  },
  {
    type: 'text',
    keywords: ['bryanstenburg', 'jonathanstenburg'],
    content: MOM_LETTER,
    date: '1995-11',
    revealed: false,
    title: 'Letter to Family',
  },
  {
    type: `image`,
    keywords: ['bryanstenburg'],
    content: `src/assets/missing_poster.png`,
    title: 'Missing Poster',
    date: '1996-08',
    revealed: false,
  },
  {
    type: `text`,
    keywords: ['delong', 'david'],
    content: ASK_MONEY_LETTER,
    date: '1997-01',
    revealed: false,
    title: 'Detective Letter',
    backgroundUrl: `src/assets/old-paper-background.jpg`,
    font: 'font-chinese',
  },
  {
    type: 'text',
    content: ANONYMOUS_LETTER_ENGLISH,
    date: '2000-02',
    title: 'The new lead',
    revealed: true,
  },
  {
    type: `text`,
    content: NEW_LEAD,
    date: '2000-05',
    revealed: true,
    title: 'New lead notice',
  },
  {
    type: `text`,
    content: HOUSE_CHURCH_INTRO,
    date: '2000-05',
    keywords: ['housechurch'],
    revealed: true,
    title: 'House church intro',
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
