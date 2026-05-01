import EvidenceViewer from '../../components/EvidenceViewer';
export default function PersonEvidence({ person, onClose }) {
  return <EvidenceViewer personId={person.id} onClose={onClose} />;
}
