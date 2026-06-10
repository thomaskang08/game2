import { create } from 'zustand';

export const usePopupStore = create(set => ({
  isOpen: false,
  type: null,
  data: {},
  openPopup: (type, data = {}) => set({ isOpen: true, type, data }),
  closePopup: () => set({ isOpen: false, type: null, data: {} }),
}));
