import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useGameStore = create(
  persist(
    set => ({
      gameStage: 'intro',
      setGameStage: gameStage => set({ gameStage }),
    }),
    {
      name: 'game-storage',
    }
  )
);
