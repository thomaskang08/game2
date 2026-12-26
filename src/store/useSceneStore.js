import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';

export const useSceneStore = create(
  persist(
    set => ({
      stage: 'cutscene',
      cutscene: 'intro',
      setStage: stage => set({ stage }),

      cutsceneDone: () => {
        set({ stage: 'game' });
      },
      resetStore: () =>
        set({
          stage: 'cutscene',
          cutscene: 'intro',
        }),
    }),
    {
      name: 'scene-storage',
      storage: safeStorage,
    }
  )
);
