import { create } from 'zustand';

const useSidebarStore = create(set => ({
  isVisible: false,
  setIsVisible: isVisible => set({ isVisible }),
  toggleVisible: () => set(state => ({ isVisible: !state.isVisible })),
}));

export default useSidebarStore;
