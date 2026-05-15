import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvidenceStore } from '../store/useEvidenceStore';
import EvidenceList from './EvidenceList';

function SearchEvidence() {
  const [keyword, setKeyword] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const revealEvidence = useEvidenceStore(state => state.revealEvidence);

  const handleSearch = value => {
    setKeyword(value);

    if (value.trim()) {
      const results = revealEvidence(value);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  return (
    <div className="mb-6 px-3">
      <div className="text-center">
        <p className="text-sm mb-3">Search files</p>
        <input
          type="text"
          value={keyword}
          onChange={e => handleSearch(e.target.value)}
          placeholder="Enter keyword, name, address, phone number..."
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
            <EvidenceList evidences={searchResults} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchEvidence;
