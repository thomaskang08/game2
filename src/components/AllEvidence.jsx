import { useEvidenceStore } from '../store/useEvidenceStore';
import EvidenceList from './EvidenceList';

function AllEvidence() {
  const getRevealedEvidences = useEvidenceStore(
    state => state.getRevealedEvidences
  );
  const revealedEvidences = getRevealedEvidences();

  return (
    <div className="p-4">
      {revealedEvidences.length === 0 ? (
        <p className="text-gray-600">No evidence revealed yet...</p>
      ) : (
        <EvidenceList evidences={revealedEvidences} />
      )}
    </div>
  );
}

export default AllEvidence;
