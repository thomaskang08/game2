import { create } from 'zustand';

// Whether the note on what the brush circle means is showing
// (components/EnsoInfo).
export const useEnsoInfoStore = create(set => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
