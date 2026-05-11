import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvidenceStore } from '../store/useEvidenceStore';
import EvidenceList from './EvidenceList';

function SearchEvidence() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [searchResults, setSearchResults] = useState([]);
  const inputRefs = useRef([]);
  const revealEvidence = useEvidenceStore(state => state.revealEvidence);

  const handleInput = (index, value) => {
    // Only accept last character typed
    const char = value.slice(-1);

    // If empty, allow it (for deletions)
    if (char === '') {
      setCode(prevCode => {
        const newCode = [...prevCode];
        newCode[index] = '';
        return newCode;
      });
      return;
    }

    // Validate input based on position
    let isValid = false;
    if (index < 4) {
      // First 4 inputs: only numbers
      isValid = /^\d$/.test(char);
    } else {
      // Last 2 inputs: only alphabets
      isValid = /^[a-zA-Z]$/.test(char);
    }

    // If invalid, keep current value and re-select
    if (!isValid) {
      // Re-select the text
      inputRefs.current[index]?.select();
      return;
    }

    const upperChar = char.toUpperCase();

    // Update state and advance focus
    setCode(prevCode => {
      const newCode = [...prevCode];
      newCode[index] = upperChar;

      // Check if code is complete (format: YY-MM-II)
      if (newCode.every(digit => digit.length === 1)) {
        const fullCode = `${newCode[0]}${newCode[1]}-${newCode[2]}${newCode[3]}-${newCode[4]}${newCode[5]}`;
        const results = revealEvidence(fullCode);
        setSearchResults(results);
      }

      return newCode;
    });

    // Always advance focus if character was entered, even if same value
    if (index < 5) {
      setTimeout(() => inputRefs.current[index + 1]?.focus(), 0);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    } else if (e.key.length === 1) {
      // Check if this is a valid character
      let isValid = false;
      if (index < 4) {
        isValid = /^\d$/.test(e.key);
      } else {
        isValid = /^[a-zA-Z]$/.test(e.key);
      }

      // If valid and matches current value, manually advance
      if (isValid && e.key.toUpperCase() === code[index]) {
        e.preventDefault();
        if (index < 5) {
          setTimeout(() => inputRefs.current[index + 1]?.focus(), 0);
        }
      }
    }
  };

  const handleFocus = e => {
    e.target.select();
  };

  return (
    <div className="mb-6 px-3">
      <div className="text-center">
        <p className="text-sm text-gray-500">Year - Month - Initials</p>

        <p className="mt-3 text-md text-gray-600 flex items-center justify-between ">
          <input
            ref={el => (inputRefs.current[0] = el)}
            type="text"
            maxLength="1"
            value={code[0]}
            onChange={e => handleInput(0, e.target.value)}
            onKeyDown={e => handleKeyDown(0, e)}
            onFocus={handleFocus}
            className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            ref={el => (inputRefs.current[1] = el)}
            type="text"
            maxLength="1"
            value={code[1]}
            onChange={e => handleInput(1, e.target.value)}
            onKeyDown={e => handleKeyDown(1, e)}
            onFocus={handleFocus}
            className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <span>—</span>
          <input
            ref={el => (inputRefs.current[2] = el)}
            type="text"
            maxLength="1"
            value={code[2]}
            onChange={e => handleInput(2, e.target.value)}
            onKeyDown={e => handleKeyDown(2, e)}
            onFocus={handleFocus}
            className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            ref={el => (inputRefs.current[3] = el)}
            type="text"
            maxLength="1"
            value={code[3]}
            onChange={e => handleInput(3, e.target.value)}
            onKeyDown={e => handleKeyDown(3, e)}
            onFocus={handleFocus}
            className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <span>—</span>
          <input
            ref={el => (inputRefs.current[4] = el)}
            type="text"
            maxLength="1"
            value={code[4]}
            onChange={e => handleInput(4, e.target.value)}
            onKeyDown={e => handleKeyDown(4, e)}
            onFocus={handleFocus}
            className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            ref={el => (inputRefs.current[5] = el)}
            type="text"
            maxLength="1"
            value={code[5]}
            onChange={e => handleInput(5, e.target.value)}
            onKeyDown={e => handleKeyDown(5, e)}
            onFocus={handleFocus}
            className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </p>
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
