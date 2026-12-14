import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// The player's own notes. An entry with a year sits on the timeline in order;
// one without is listed after them with a question mark for its date.
export const useNotebookStore = create(
  persist(
    set => ({
      isOpen: false,
      entries: [],

      setOpen: isOpen => set({ isOpen }),

      addEntry: ({ text, year, month }) =>
        set(state => ({
          entries: [
            ...state.entries,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              text,
              year: year ?? null,
              month: year ? (month ?? null) : null,
            },
          ],
        })),

      updateEntry: (id, { text, year, month }) =>
        set(state => ({
          entries: state.entries.map(entry =>
            entry.id === id
              ? {
                  ...entry,
                  text,
                  year: year ?? null,
                  month: year ? (month ?? null) : null,
                }
              : entry
          ),
        })),

      deleteEntry: id =>
        set(state => ({
          entries: state.entries.filter(entry => entry.id !== id),
        })),

      resetStore: () => set({ isOpen: false, entries: [] }),
    }),
    {
      name: 'notebook-storage',
    }
  )
);
