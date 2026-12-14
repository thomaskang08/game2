import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Progress through the ending: whether the chart has been marked (red borders
// and ox stamps on the suspects), which stamps the player has clicked, whether
// the full-screen ending has opened, which suspects' reports have come back,
// whether the player has continued to the closing sequence,
// and whether the ending has been played through to the return.
export const useCaseStore = create(
  persist(
    set => ({
      chartMarked: false,
      stamped: [],
      sceneOpen: false,
      closing: false,
      sent: [],
      finaleSeen: false,

      markChart: () => set({ chartMarked: true }),
      stamp: id =>
        set(state => ({
          stamped: state.stamped.includes(id)
            ? state.stamped
            : [...state.stamped, id],
        })),
      openScene: () =>
        set({ sceneOpen: true, closing: false, finaleSeen: false }),
      // The player continued from the last report to the closing sequence.
      startClosing: () => set({ closing: true }),

      receive: id =>
        set(state => ({
          sent: state.sent.includes(id) ? state.sent : [...state.sent, id],
        })),

      markFinaleSeen: () => set({ finaleSeen: true }),

      // Development shortcut: all four reports in, closing sequence not yet
      // played, so it starts at once.
      skipToFinale: ids =>
        set({
          chartMarked: true,
          stamped: ids,
          sceneOpen: true,
          closing: false,
          sent: ids,
          finaleSeen: false,
        }),

      resetStore: () =>
        set({
          chartMarked: false,
          stamped: [],
          sceneOpen: false,
          closing: false,
          sent: [],
          finaleSeen: false,
        }),
    }),
    {
      name: 'case-storage',
      // Ending progress saved by an earlier build has a different shape and
      // is dropped, so a half-finished old ending cannot block the new one.
      version: 2,
      migrate: () => ({}),
    }
  )
);
