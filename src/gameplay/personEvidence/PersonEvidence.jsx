import EvidenceViewer from '../../components/EvidenceViewer';
import ChnBook from './ChnBook';

export default function PersonEvidence({ person, onClose }) {
  if (person?.id === 'elder-004') {
    return <ChnBook person={person} onClose={onClose} />;
  } else {
    return <EvidenceViewer personId={person.id} onClose={onClose} />;
  }
}
