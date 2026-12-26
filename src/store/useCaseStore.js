import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';
import { track } from '../analytics';

// Progress through the ending: whether the chart has been marked (red borders
// and ox stamps on the suspects), which suspects the player has accused,
// whether the killer has been accused with proof, whether the second letter
// has been read, which person each character of 牛鬼蛇神 has been put
// on, whether the closing sequence has started, and whether it has been
// played through to the return. picked (the character in hand) is not saved.
export const useCaseStore = create(
  persist(
    set => ({
      chartMarked: false,
      verdicts: {},
      accused: false,
      letterRead: false,
      crossOpened: false,
      placed: {},
      picked: null,
      sceneOpen: false,
      finaleSeen: false,
      // The closing sequence has played to its last screen, so a reload goes
      // straight back there instead of playing it again.
      finaleReached: false,

      markChart: () => set({ chartMarked: true }),
      // The player's answer for a suspect: 'killer', or what rules them
      // out. Nothing says whether one answer is right. Only when every
      // answer matches is the accusation complete.
      judge: (id, answer, answers) =>
        set(state => {
          const verdicts = { ...state.verdicts, [id]: answer };
          return {
            verdicts,
            accused: Object.entries(answers).every(
              ([each, right]) => verdicts[each] === right
            ),
          };
        }),
      // The second letter has been read; the last puzzle opens.
      readLetter: () => {
        track('second_letter_read');
        set({ letterRead: true });
      },
      // The cross above the pastor has been clicked; its documents are out.
      openCross: () => {
        track('cross_opened');
        set({ crossOpened: true });
      },

      // The last puzzle: pick up a character, then put it on a person.
      pick: char =>
        set(state => ({ picked: state.picked === char ? null : char })),
      place: id =>
        set(state => {
          if (!state.picked) return {};
          // One character to a person: whatever was there goes back.
          const placed = Object.fromEntries(
            Object.entries(state.placed).filter(([, there]) => there !== id)
          );
          placed[state.picked] = id;
          return { placed, picked: null };
        }),
      takeBack: char =>
        set(state => {
          const placed = { ...state.placed };
          delete placed[char];
          return { placed };
        }),
      // After a wrong answer the characters on the right people stay.
      keepRight: answers =>
        set(state => ({
          placed: Object.fromEntries(
            Object.entries(state.placed).filter(
              ([char, id]) => answers[char] === id
            )
          ),
          picked: null,
        })),
      openScene: () =>
        set({ sceneOpen: true, finaleSeen: false, finaleReached: false }),
      markFinaleSeen: () => set({ finaleSeen: true }),
      markFinaleReached: () => set({ finaleReached: true }),

      // Development shortcut: every note read, closing sequence not yet
      // played, so it starts at once.
      skipToFinale: () =>
        set({
          chartMarked: true,
          accused: true,
          letterRead: true,
          crossOpened: true,
          picked: null,
          sceneOpen: true,
          finaleSeen: false,
          finaleReached: false,
        }),

      // Development shortcut: the accusation answered rightly, so the second
      // letter slides in and the last puzzle follows.
      skipToTray: answers =>
        set({
          chartMarked: true,
          verdicts: answers,
          accused: true,
          letterRead: false,
          crossOpened: false,
          placed: {},
          picked: null,
          sceneOpen: false,
          finaleSeen: false,
          finaleReached: false,
        }),

      resetStore: () =>
        set({
          chartMarked: false,
          verdicts: {},
          accused: false,
          letterRead: false,
          crossOpened: false,
          placed: {},
          picked: null,
          sceneOpen: false,
          finaleSeen: false,
          finaleReached: false,
        }),
    }),
    {
      name: 'case-storage',
      storage: safeStorage,
      partialize: ({
        chartMarked,
        verdicts,
        accused,
        letterRead,
        crossOpened,
        placed,
        sceneOpen,
        finaleSeen,
        finaleReached,
      }) => ({
        chartMarked,
        verdicts,
        accused,
        letterRead,
        crossOpened,
        placed,
        sceneOpen,
        finaleSeen,
        finaleReached,
      }),
      // Ending progress saved by an earlier build has a different shape and
      // is dropped, so a half-finished old ending cannot block the new one.
      version: 10,
      migrate: () => ({}),
    }
  )
);
