import { useEvidenceStore } from '../store/useEvidenceStore';
import useSidebarStore from '../store/useSidebarStore';
import EvidenceList from './EvidenceList';

function AllEvidence() {
  const evidences = useEvidenceStore(state => state.evidences);
  const revealedEvidences = evidences.filter(evidence => evidence.revealed);
  const showDocumentCount = useSidebarStore(state => state.showDocumentCount);

  return (
    <div className="p-4">
      {showDocumentCount && (
        <p className="mb-3 text-xs text-center text-gray-600 font-newspaper">
          {revealedEvidences.length} of {evidences.length} documents found
        </p>
      )}
      {revealedEvidences.length === 0 ? (
        <p className="text-gray-600">No evidence revealed yet...</p>
      ) : (
        <EvidenceList evidences={revealedEvidences} />
      )}
    </div>
  );
}

export default AllEvidence;
