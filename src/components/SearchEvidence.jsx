import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvidenceStore } from '../store/useEvidenceStore';
import EvidenceList from './EvidenceList';

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

const summarize = ({ query, newTitles, foundTitles }) => {
  if (newTitles.length > 0) {
    return `${plural(newTitles.length, 'new document')} for "${query}".`;
  }
  if (foundTitles.length > 0) {
    return `Nothing new. ${plural(foundTitles.length, 'document')} you already have mention${foundTitles.length === 1 ? 's' : ''} "${query}".`;
  }
  return `No records for "${query}".`;
};

function SearchEvidence() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const searchEvidence = useEvidenceStore(state => state.searchEvidence);
  const evidences = useEvidenceStore(state => state.evidences);

  const handleSubmit = e => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setResult(null);
      return;
    }
    setResult(previous => ({
      id: (previous?.id ?? 0) + 1,
      query: trimmed,
      ...searchEvidence(trimmed),
    }));
  };

  // Read the documents from the store so "read" marks stay up to date.
  const newDocuments = result
    ? evidences.filter(evidence => result.newTitles.includes(evidence.title))
    : [];
  const foundDocuments = result
    ? evidences.filter(evidence => result.foundTitles.includes(evidence.title))
    : [];

  return (
    <div className="mt-4 mb-6 px-3">
      <form className="text-center" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search a name, address, etc. and press Enter"
          className="w-full px-4 py-2 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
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
            <p className="text-sm text-center mb-4">{summarize(result)}</p>

            {newDocuments.length > 0 && (
              <>
                <p className="text-xs font-bold uppercase mb-2">New</p>
                <EvidenceList
                  evidences={newDocuments}
                  highlightTerms={result.terms}
                />
              </>
            )}

            {foundDocuments.length > 0 && (
              <>
                <p className="text-xs font-bold uppercase mb-2">
                  Already found
                </p>
                <EvidenceList
                  evidences={foundDocuments}
                  highlightTerms={result.terms}
                />
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchEvidence;
