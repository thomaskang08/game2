import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useSidebarStore = create(
  persist(
    set => ({
      isVisible: false,
      setIsVisible: isVisible => set({ isVisible }),
      toggleVisible: () => set(state => ({ isVisible: !state.isVisible })),
      // An option in the settings: show how many documents have been found
      // out of how many there are.
      showDocumentCount: false,
      toggleDocumentCount: () =>
        set(state => ({ showDocumentCount: !state.showDocumentCount })),
      // An option in the settings, off by default: circle the Join Date of
      // each member the player has the evidence to identify
      // (constants/hints).
      showHints: false,
      toggleHints: () => set(state => ({ showHints: !state.showHints })),
      // Whether a stuck player has been pointed to that option. It is only
      // done once.
      hintNudgeShown: false,
      markHintNudgeShown: () => set({ hintNudgeShown: true }),
    }),
    {
      name: 'sidebar-storage',
    }
  )
);

export default useSidebarStore;
