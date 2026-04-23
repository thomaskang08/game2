import { create } from 'zustand';

export const useGameStore = create(set => ({
  gameStage: 'game',
  setGameStage: gameStage => set({ gameStage }),
}));
