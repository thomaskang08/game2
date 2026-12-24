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
      // An option in the settings, on by default: circle the Join Date of
      // each member the player has the evidence to identify
      // (constants/hints).
      showHints: true,
      toggleHints: () => set(state => ({ showHints: !state.showHints })),
      // An option in the settings: the size of the text players read, in
      // the archive, popups and Settings (utils/useTextZoom).
      textSize: 'medium',
      setTextSize: textSize => set({ textSize }),
    }),
    {
      name: 'sidebar-storage',
    }
  )
);

export default useSidebarStore;
