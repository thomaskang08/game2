import { useEvidenceStore } from '../store/useEvidenceStore';
import usePersonStore from '../store/usePersonStore';
import { useGameStore } from '../store/useGameStore';
import useSidebarStore from '../store/useSidebarStore';
import { useSceneStore } from '../store/useSceneStore';
import { useNotebookStore } from '../store/useNotebookStore';
import { useCaseStore } from '../store/useCaseStore';
import { useFinalScreenStore } from '../store/useFinalScreenStore';
import safeLocalStorage from '../store/safeStorage';
import { HINT_AVAILABLE_KEY } from './useHintAvailableTracking';

// Clears all progress and starts the game again from the intro. Used by
// Settings and by the ending's "Start Over". Preferences (music, the options
// in Settings) are kept; the language is chosen again at the opening letter.
export function resetGame() {
  useGameStore.getState().setGameStage('intro');
  useGameStore.getState().setBeijingNotePending(false);
  useSidebarStore.getState().setIsVisible(false);
  useEvidenceStore.getState().resetEvidences();
  usePersonStore.getState().resetStore();
  useSceneStore.getState().resetStore();
  useNotebookStore.getState().resetStore();
  useCaseStore.getState().resetStore();
  useFinalScreenStore.getState().setOpen(false);
  safeLocalStorage.removeItem(HINT_AVAILABLE_KEY);
  window.location.reload();
}
