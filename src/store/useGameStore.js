import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';

export const useGameStore = create(
  persist(
    set => ({
      gameStage: 'intro',
      setGameStage: gameStage => set({ gameStage }),
      // The Note from Beijing has appeared but not yet been closed. Saved, so
      // a restart in between shows it again instead of losing it.
      beijingNotePending: false,
      setBeijingNotePending: beijingNotePending => set({ beijingNotePending }),
    }),
    {
      name: 'game-storage',
      storage: safeStorage,
    }
  )
);
