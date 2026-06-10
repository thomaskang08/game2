import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvidenceStore } from '../store/useEvidenceStore';
import EvidenceList from './EvidenceList';

function SearchEvidence() {
  const [keyword, setKeyword] = useState('');
  const [searchResultTitles, setSearchResultTitles] = useState([]);
  const revealEvidence = useEvidenceStore(state => state.revealEvidence);
  const evidences = useEvidenceStore(state => state.evidences);

  const handleSearch = value => {
    setKeyword(value);

    if (value.trim()) {
      const results = revealEvidence(value);
      setSearchResultTitles(results.map(r => r.title));
    } else {
      setSearchResultTitles([]);
    }
  };

  // Get the latest evidence data from store based on search result titles
  const searchResults = useMemo(() => {
    return evidences.filter(evidence =>
      searchResultTitles.includes(evidence.title)
    );
  }, [evidences, searchResultTitles]);

  return (
    <div className="mb-6 px-3">
      <div className="text-center">
        <p className="text-sm mb-3">
          Search files by name, address, phone number...
        </p>
        <input
          type="text"
          value={keyword}
          onChange={e => handleSearch(e.target.value)}
          placeholder="Search by name, address, phone number..."
          className="w-full px-4 py-2 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
      </div>

      <AnimatePresence>
        {searchResults.length > 0 && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <EvidenceList key={keyword} evidences={searchResults} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchEvidence;
