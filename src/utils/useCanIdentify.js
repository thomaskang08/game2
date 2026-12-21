import { useMemo } from 'react';
import usePersonStore from '../store/usePersonStore';
import { useEvidenceStore } from '../store/useEvidenceStore';
import useSidebarStore from '../store/useSidebarStore';
import { canIdentify } from '../constants/hints';

// Whether a member's Join Date should be circled: the hint option is on, their
// date is not found yet, and the player has what it takes to find it.
export function useShowHintCircle(id) {
  const showHints = useSidebarStore(state => state.showHints);
  const persons = usePersonStore(state => state.persons);
  const evidences = useEvidenceStore(state => state.evidences);
  return useMemo(
    () =>
      showHints &&
      !persons[id]?.guessedDate &&
      canIdentify(id, persons, evidences),
    [showHints, id, persons, evidences]
  );
}
