import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useSidebarStore = create(
  persist(
    set => ({
      isVisible: false,
      setIsVisible: isVisible => set({ isVisible }),
      toggleVisible: () => set(state => ({ isVisible: !state.isVisible })),
    }),
    {
      name: 'sidebar-storage',
    }
  )
);

export default useSidebarStore;
