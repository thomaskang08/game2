import { useEffect, useState } from 'react';
import { useSearchStore } from '../store/useSearchStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { useEvidenceStore } from '../store/useEvidenceStore';
import { track } from '../analytics';
import EvidenceList from './EvidenceList';
import { useT } from '../i18n/strings';

function SearchEvidence() {
  const t = useT();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const searchEvidence = useEvidenceStore(state => state.searchEvidence);
  const evidences = useEvidenceStore(state => state.evidences);

  const runSearch = (text, source) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setResult(null);
      return;
    }
    const found = searchEvidence(trimmed);
    track('search', {
      query: trimmed.slice(0, 100),
      source,
      new_documents: found.newTitles,
      new_count: found.newTitles.length,
      known_count: found.foundTitles.length,
    });
    setResult(previous => ({
      id: (previous?.id ?? 0) + 1,
      query: trimmed,
      ...found,
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    runSearch(query, 'typed');
  };

  // A search asked for from the chart is typed in and run.
  useEffect(
    () =>
      useSearchStore.subscribe(({ request }) => {
        if (!request) return;
        setQuery(request.query);
        runSearch(request.query, request.source);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // Read the documents from the store so "read" marks stay up to date.
  const documents = result
    ? evidences.filter(
        evidence =>
          result.newTitles.includes(evidence.title) ||
          result.foundTitles.includes(evidence.title)
      )
    : [];

  return (
    <div className="mt-4 mb-6 px-3">
      <form className="flex items-stretch gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t('search.placeholder')}
          className="flex-1 min-w-0 px-4 py-2 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <button
          type="submit"
          aria-label={t('search.button')}
          title={t('search.buttonTitle')}
          className="px-3 border-hand-drawn hover:bg-amber-300 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <Search size={18} />
        </button>
      </form>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.id}
            className="mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {documents.length === 0 && (
              <p className="text-sm text-center">
                {t('search.none', { query: result.query })}
              </p>
            )}

            {documents.length > 0 && (
              <EvidenceList
                evidences={documents}
                highlightTerms={result.terms}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchEvidence;
