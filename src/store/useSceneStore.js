import { create } from 'zustand'

export const useSceneStore = create((set) => ({
  stage: 'cutscene',
  cutscene: 'intro',
  setStage: (stage) => set({ stage }),

  cutsceneDone: () => {
    set({ stage: 'game'  })
  },
}))

