import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { tally, track } from '../analytics';

// The player's own notes. An entry with a year sits on the timeline in order;
// one without is listed after them with a question mark for its date.
export const useNotebookStore = create(
  persist(
    set => ({
      isOpen: false,
      entries: [],
      // The notebook has two pages: the timeline and free-form notes.
      tab: 'timeline',
      notes: '',

      setTab: tab => set({ tab }),
      setNotes: notes => {
        // Typing is counted once a visit, and what is written is never sent.
        if (tally('notes_typed') === 1) {
          track('note_added', { page: 'notes', source: 'typed' });
        }
        set({ notes });
      },
      // Adds words picked from a document as a new line of the notes.
      appendNote: text => {
        track('note_added', { page: 'notes', source: 'selection' });
        set(state => ({
          // Opened on the notes page, so the player sees where it went.
          isOpen: true,
          tab: 'notes',
          notes: state.notes.trim()
            ? `${state.notes.trimEnd()}\n${text}`
            : text,
        }));
      },

      setOpen: isOpen => set({ isOpen }),

      addEntry: ({ text, year, month }) => {
        track('note_added', { page: 'timeline', source: 'typed' });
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
        }));
      },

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

      resetStore: () =>
        set({ isOpen: false, entries: [], tab: 'timeline', notes: '' }),
    }),
    {
      name: 'notebook-storage',
    }
  )
);
