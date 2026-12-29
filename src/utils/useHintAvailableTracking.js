import { useEffect } from 'react';
import { track } from '../analytics';
import { HINT_NEEDS, canIdentify } from '../constants/hints';
import usePersonStore from '../store/usePersonStore';
import { useEvidenceStore } from '../store/useEvidenceStore';
import useSidebarStore from '../store/useSidebarStore';
import safeLocalStorage from '../store/safeStorage';

// Members already reported, kept so a reload does not report them again.
// Cleared by resetGame.
export const HINT_AVAILABLE_KEY = 'hint-available-sent';

const readSent = () => {
  try {
    return new Set(
      JSON.parse(safeLocalStorage.getItem(HINT_AVAILABLE_KEY)) ?? []
    );
  } catch {
    return new Set();
  }
};

// Sends hint_available the first time the player has everything needed to
// work out a member's date (constants/hints), whether or not the hint option
// is on, so the gap between having the evidence and finding the date can be
// measured.
export function useHintAvailableTracking(active) {
  useEffect(() => {
    if (!active) return;
    const sent = readSent();
    const check = () => {
      const { persons } = usePersonStore.getState();
      const { evidences } = useEvidenceStore.getState();
      let changed = false;
      for (const id of Object.keys(HINT_NEEDS)) {
        if (sent.has(id) || persons[id]?.guessedDate) continue;
        if (!canIdentify(id, persons, evidences)) continue;
        sent.add(id);
        changed = true;
        track('hint_available', {
          person: persons[id]?.nameEn,
          hints_on: useSidebarStore.getState().showHints,
        });
      }
      if (changed) {
        safeLocalStorage.setItem(HINT_AVAILABLE_KEY, JSON.stringify([...sent]));
      }
    };
    check();
    // After a change, the check waits for what caused it to finish, so the
    // search (or date found) that made a member solvable is tracked first.
    let timer;
    const checkSoon = () => {
      clearTimeout(timer);
      timer = setTimeout(check, 0);
    };
    const unsubscribePersons = usePersonStore.subscribe(checkSoon);
    const unsubscribeEvidences = useEvidenceStore.subscribe(checkSoon);
    return () => {
      clearTimeout(timer);
      unsubscribePersons();
      unsubscribeEvidences();
    };
  }, [active]);
}
