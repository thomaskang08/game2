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
    }),
    {
      name: 'sidebar-storage',
    }
  )
);

export default useSidebarStore;
