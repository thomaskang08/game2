import { create } from 'zustand';

export const usePopupStore = create(set => ({
  isOpen: false,
  message: '',
  openPopup: message => set({ isOpen: true, message }),
  closePopup: () => set({ isOpen: false, message: '' }),
}));
