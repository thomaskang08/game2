import { useLocaleStore } from '../store/useLocaleStore';
import { shownIn } from '../i18n/localize';
import { useEvidenceStore } from '../store/useEvidenceStore';
import useSidebarStore from '../store/useSidebarStore';
import EvidenceList from './EvidenceList';
import { useT } from '../i18n/strings';

function AllEvidence() {
  const locale = useLocaleStore(state => state.locale);
  const evidences = useEvidenceStore(state => state.evidences).filter(
    evidence => shownIn(evidence, locale)
  );
  const revealedEvidences = evidences.filter(evidence => evidence.revealed);
  const showDocumentCount = useSidebarStore(state => state.showDocumentCount);
  const t = useT();

  return (
    <div className="p-4">
      {showDocumentCount && (
        <p className="mb-3 text-xs text-center text-gray-600 font-newspaper">
          {t('archive.count', {
            found: revealedEvidences.length,
            total: evidences.length,
          })}
        </p>
      )}
      {revealedEvidences.length === 0 ? (
        <p className="text-gray-600">{t('archive.empty')}</p>
      ) : (
        <EvidenceList evidences={revealedEvidences} />
      )}
    </div>
  );
}

export default AllEvidence;
