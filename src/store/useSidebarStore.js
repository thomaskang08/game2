import { create } from 'zustand';

const useSidebarStore = create(set => ({
  isVisible: true,
  setIsVisible: isVisible => set({ isVisible }),
  toggleVisible: () => set(state => ({ isVisible: !state.isVisible })),
}));

export default useSidebarStore;
