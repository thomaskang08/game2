import EvidenceViewer from '../../components/EvidenceViewer';
import Vp8 from './Vp8';

export default function PersonEvidence({ person, onClose }) {
  if (person?.id === 'groupleader-004') {
    return <Vp8 person={person} onClose={onClose} />;
  } else {
    return <EvidenceViewer personId={person.id} onClose={onClose} />;
  }
}
