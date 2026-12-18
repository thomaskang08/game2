import { create } from 'zustand';

// A member asked to be shown on the chart from outside it (the notebook's
// members page). Each request gets a new id so the same member can be asked
// for twice.
export const useChartFocusStore = create(set => ({
  request: null,
  focusMember: personId =>
    set(state => ({
      request: { id: (state.request?.id ?? 0) + 1, personId },
    })),
}));
