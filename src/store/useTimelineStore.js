import { create } from 'zustand';

const useTimelineStore = create((set) => ({
  entries: [],

  addEntry: (entry) =>
    set((state) => ({
      entries: [...state.entries, { ...entry, id: Date.now() }].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      ),
    })),

  updateEntry: (id, updates) =>
    set((state) => ({
      entries: state.entries
        .map((entry) => (entry.id === id ? { ...entry, ...updates } : entry))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    })),

  deleteEntry: (id) =>
    set((state) => ({
      entries: state.entries.filter((entry) => entry.id !== id),
    })),
}));

export default useTimelineStore;
