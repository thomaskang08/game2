import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';
import { parseQuery, unlocksEvidence, mentionsQuery } from '../utils/search';
import { useCaseStore } from './useCaseStore';
import { useLocaleStore } from './useLocaleStore';
import { localizeEvidence, shownIn } from '../i18n/localize';
import {
  LUKE_TO_KURT,
  HANNAH_BRIDGE_OF_GRACE,
  PETER_JOIN_RESTAURANT_PHOTO,
  LUKE_PETER,
  UNIT_3667,
  ANONYMOUS_LETTER_ENGLISH,
  BEIJING_NOTE,
  DETECTIVE_LETTER,
  NEW_LEAD,
  REJECTION_LETTER,
  MOM_LETTER,
  MISSING_POSTER,
  RELEASE_SLIP,
  TRAIN_TICKET,
  HOUSE_CHURCH_INTRO,
  TRANSLATION_NOTE,
  PETER_REFLECTION,
  ANNONYMOUS_REFLECTION,
  DOCTOR_Z,
  LUKE_TO_DOCTOR,
  ZODIAC_COMPLAINT,
  WELCOME_LETTER_PROF_LI,
  DIPLOMA_REQUEST,
  BRIDGE_OF_GRACE_ANNOUNCEMENT,
  INTERNAL_NOTICE_PAUSE,
  FELLOWSHIP_SURVEY,
  HONG_KONG_LETTER,
  POLICY_MEMO,
  NEWS_STAND,
  MESSAGE_FROM_ISAAC_TO_EUS,
  ISAAC,
  ZHENJIU_EVENT_POSTER,
  PETER_LETER,
  PETER_TO_PROF_L,
  RUTH_REFLECTION,
  SHARE_YOUR_ACCUSATION,
  YONG_AN_RESTAURANT,
  REFLECTION_LETTER_XIAOGAO,
  WU_GE_IMAGE,
  ESTHER_TESTIMONY,
  DAVID_TESTIMONTY,
  TITNAIC_POSTER,
  PETER_ENGLISH_CORNER,
  WANGJIE_CHECKIN_NOTE,
  SERMON_2,
  HANNAH_REFLECTION,
  BAO_SUGGESTION,
} from '../constants/main';
import { REPORTS } from '../constants/reports';

// ox-demons and snake spirit: photo with text
// Yong Xing Community Laboratory Middle School: Affiliation of BTE University. Part of the plan for middle school and elementary, however no elementary due to budget.
// midwestern: prof li diploma
// Brother Bao: known as Bao laowai / bryan stenburg
// Yong Xing Unit 3, 667 hao: now is identified as Eternal joy house church
// Esther: the laowai did not put his real name in "Chart of Servants"

// Import all evidence objects directly
const initialEvidences = [
  BAO_SUGGESTION,
  HANNAH_REFLECTION,
  LUKE_TO_KURT,
  HANNAH_BRIDGE_OF_GRACE,
  PETER_JOIN_RESTAURANT_PHOTO,
  LUKE_PETER,
  UNIT_3667,
  ANONYMOUS_LETTER_ENGLISH,
  BEIJING_NOTE,
  DETECTIVE_LETTER,
  NEW_LEAD,
  REJECTION_LETTER,
  MOM_LETTER,
  MISSING_POSTER,
  RELEASE_SLIP,
  TRAIN_TICKET,
  HOUSE_CHURCH_INTRO,
  TRANSLATION_NOTE,
  PETER_REFLECTION,
  ANNONYMOUS_REFLECTION,
  DOCTOR_Z,
  LUKE_TO_DOCTOR,
  ZODIAC_COMPLAINT,
  WELCOME_LETTER_PROF_LI,
  DIPLOMA_REQUEST,
  BRIDGE_OF_GRACE_ANNOUNCEMENT,
  INTERNAL_NOTICE_PAUSE,
  FELLOWSHIP_SURVEY,
  HONG_KONG_LETTER,
  POLICY_MEMO,
  NEWS_STAND,
  MESSAGE_FROM_ISAAC_TO_EUS,
  ISAAC,
  ZHENJIU_EVENT_POSTER,
  PETER_LETER,
  PETER_TO_PROF_L,
  RUTH_REFLECTION,
  SHARE_YOUR_ACCUSATION,
  YONG_AN_RESTAURANT,
  REFLECTION_LETTER_XIAOGAO,
  WU_GE_IMAGE,
  ESTHER_TESTIMONY,
  DAVID_TESTIMONTY,
  TITNAIC_POSTER,
  PETER_ENGLISH_CORNER,
  WANGJIE_CHECKIN_NOTE,
  SERMON_2,
  // Beijing's reports on the suspects, released during the ending.
  ...Object.values(REPORTS),
];

export const useEvidenceStore = create(
  persist(
    (set, get) => ({
      evidences: initialEvidences,

      // Unlocks documents whose keyword was searched, and reports which
      // already-found documents mention the query.
      searchEvidence: query => {
        const parsedQuery = parseQuery(query);
        const newTitles = [];
        const foundTitles = [];

        // A document of the ending cannot be found before it is
        // unlocked: see the locks in constants/reports.
        const { crossOpened } = useCaseStore.getState();
        const isOpen = lock => !lock || (lock === 'cross' && crossOpened);
        // Keywords of both languages unlock; what a document mentions is
        // read in the language it is shown in.
        const { locale } = useLocaleStore.getState();
        get().evidences.forEach(stored => {
          if (!shownIn(stored, locale)) return;
          const evidence = localizeEvidence(stored, locale);
          const isLocked = !isOpen(evidence.lockedBy);
          const unlocks = !isLocked && unlocksEvidence(evidence, parsedQuery);
          if (!evidence.revealed) {
            if (unlocks) newTitles.push(evidence.title);
          } else if (unlocks || mentionsQuery(evidence, parsedQuery)) {
            foundTitles.push(evidence.title);
          }
        });

        if (newTitles.length > 0) {
          set(state => ({
            evidences: state.evidences.map(evidence =>
              newTitles.includes(evidence.title)
                ? { ...evidence, revealed: true }
                : evidence
            ),
          }));
        }

        return { newTitles, foundTitles, terms: parsedQuery.terms };
      },

      // Development: puts documents back to not found, so a part of the ending

      // can be played again from before they were released.

      hideEvidence: titles => {
        set(state => ({
          evidences: state.evidences.map(evidence =>
            titles.includes(evidence.title)
              ? { ...evidence, revealed: false, isRead: false }
              : evidence
          ),
        }));
      },

      // Adds a document the player has just been shown, so it counts as read.
      revealEvidence: title => {
        set(state => ({
          evidences: state.evidences.map(evidence =>
            evidence.title === title
              ? { ...evidence, revealed: true, isRead: true }
              : evidence
          ),
        }));
      },

      // Opens every document. Says how many the player never found, and how
      // many are unread, which is how many carry the ink mark in the list.
      revealAll: () => {
        const { locale } = useLocaleStore.getState();
        const unread = get().evidences.filter(
          evidence => !evidence.isRead && shownIn(evidence, locale)
        );
        const unfound = unread.filter(evidence => !evidence.revealed);
        set(state => ({
          evidences: state.evidences.map(evidence => ({
            ...evidence,
            revealed: true,
          })),
        }));
        return { unread: unread.length, unfound: unfound.length };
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
      storage: safeStorage,
      // Save only what merge reads back: which documents are found and read.
      // The text always comes from the build.
      partialize: ({ evidences }) => ({
        evidences: evidences.map(({ title, revealed, isRead }) => ({
          title,
          revealed,
          isRead,
        })),
      }),
      // Keep only the player's progress from a saved game; document text always
      // comes from the current build so content updates show up.
      merge: (persisted, current) => {
        const saved = new Map(
          (persisted?.evidences ?? []).map(evidence => [
            evidence.title,
            evidence,
          ])
        );
        return {
          ...current,
          evidences: current.evidences.map(evidence => ({
            ...evidence,
            revealed: saved.get(evidence.title)?.revealed ?? evidence.revealed,
            isRead:
              evidence.isRead || (saved.get(evidence.title)?.isRead ?? false),
          })),
        };
      },
    }
  )
);
