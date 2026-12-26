import { create } from 'zustand';

// Whether the note that progress cannot be saved is showing
// (components/StorageNotice). Opened by safeStorage the first time the
// browser refuses a save.
export const useStorageNoticeStore = create(set => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
