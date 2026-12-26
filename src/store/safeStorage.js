import { createJSONStorage } from 'zustand/middleware';
import { track } from '../analytics';
import { useStorageNoticeStore } from './useStorageNoticeStore';

// The first refused save tells the player and is reported; later ones are
// quiet.
let refused = false;
const onRefused = error => {
  if (refused) return;
  refused = true;
  track('storage_full', { message: String(error?.message ?? error) });
  // After the store being saved has finished updating.
  setTimeout(() => useStorageNoticeStore.getState().open(), 0);
};

// localStorage that never stops the game. When the browser refuses to save,
// most often because the storage it shares with other sites on itch.zone is
// full, the game goes on and only that save is lost. Reading also fails
// softly, as when storage is turned off.
const safeLocalStorage = {
  getItem: name => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value);
    } catch (error) {
      // Not saved; the game keeps running.
      onRefused(error);
    }
  },
  removeItem: name => {
    try {
      localStorage.removeItem(name);
    } catch {
      // Nothing to do.
    }
  },
};

export const safeStorage = createJSONStorage(() => safeLocalStorage);
export default safeLocalStorage;
