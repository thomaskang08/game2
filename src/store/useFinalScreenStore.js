import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';

// The ending's last screen, opened again from Settings once the game is
// finished: the timeline, return and start over. Saved, so a reload stays on
// it.
export const useFinalScreenStore = create(
  persist(
    set => ({
      isOpen: false,
      setOpen: isOpen => set({ isOpen }),
    }),
    { name: 'final-screen-storage', storage: safeStorage }
  )
);
