import { create } from 'zustand';

export const useSceneStore = create(set => ({
  stage: 'game',
  cutscene: 'intro',
  setStage: stage => set({ stage }),

  cutsceneDone: () => {
    set({ stage: 'game' });
  },
}));
