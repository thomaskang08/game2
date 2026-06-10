import { create } from 'zustand';

export const useZodiacStore = create(set => ({
  isVisible: true,

  setVisible: visible => set({ isVisible: visible }),
}));
