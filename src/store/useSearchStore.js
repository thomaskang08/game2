import { create } from 'zustand';

// A search asked for from outside the search panel: the panel opens on its
// search tab and runs it. Each request gets a new id so the same query can be
// asked for twice. source says where it came from: 'selection' or 'cross'.
export const useSearchStore = create(set => ({
  request: null,
  requestSearch: (query, source) =>
    set(state => ({
      request: { id: (state.request?.id ?? 0) + 1, query, source },
    })),
}));
