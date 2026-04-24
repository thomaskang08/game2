import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALL_EVIDENCES } from '../store/useEvidenceStore';
import usePersonStore from '../store/usePersonStore';

export default function EvidenceViewer({ personId, onClose }) {
  // Initialize current person and evidence index
  const allPersons = usePersonStore(state => state.persons);
  const [currentPersonIndex, setCurrentPersonIndex] = useState(personId);
  const [currentEvidenceIndex, setCurrentEvidenceIndex] = useState(0);
  const [isPersonDropdownOpen, setIsPersonDropdownOpen] = useState(false);

  const evidences = currentPersonIndex
    ? ALL_EVIDENCES[currentPersonIndex] || []
    : Object.values(ALL_EVIDENCES).flat();
  const currentPerson = currentPersonIndex && allPersons[currentPersonIndex];
  const currentEvidence = evidences[currentEvidenceIndex];

  // Navigation handlers
  const goToPreviousEvidence = () => {
    if (currentEvidenceIndex > 0) {
      setCurrentEvidenceIndex(currentEvidenceIndex - 1);
    }
  };

  const goToNextEvidence = () => {
    if (currentEvidenceIndex < evidences.length - 1) {
      setCurrentEvidenceIndex(currentEvidenceIndex + 1);
    }
  };

  const selectPerson = index => {
    setCurrentPersonIndex(index);
    setCurrentEvidenceIndex(0);
    setIsPersonDropdownOpen(false);
  };

  // Format timestamp
  const formatTimestamp = timestamp => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleBackdropClick = e => {
    if (e.target.id === 'evidence-viewer-backdrop') {
      onClose?.();
    }
  };

  return (
    <div
      id="evidence-viewer-backdrop"
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center"
      onClick={handleBackdropClick}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="h-full w-[80%] max-w-[80%] flex flex-col mx-auto"
      >
        {/* Evidence Content with Clickable Edges */}
        <div className="flex-1 overflow-hidden relative bg-black flex">
          {/* Left edge - Previous */}
          {evidences.length > 1 && (
            <button
              onClick={goToPreviousEvidence}
              disabled={currentEvidenceIndex === 0}
              className="absolute left-0 top-0 bottom-0 w-[15%] z-10"
            />
          )}

          {/* Center content */}
          <AnimatePresence mode="wait">
            {currentEvidence && (
              <motion.div
                key={currentEvidence?.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full flex items-center justify-center"
              >
                {currentEvidence.type === 'image' &&
                  currentEvidence.imageUrl && (
                    <img
                      src={currentEvidence.imageUrl}
                      alt={currentEvidence.name}
                      className="h-full object-contain"
                    />
                  )}
                {currentEvidence.type === 'text' && currentEvidence.text && (
                  <div className="bg-yellow-50 p-12 shadow-xl rounded-lg max-w-2xl">
                    <p className="text-2xl text-stone-800 leading-relaxed font-serif italic">
                      {currentEvidence.text}
                    </p>
                  </div>
                )}
              </motion.div>
            )}
            {evidences.length === 0 && (
              <div className="w-full h-full font-mono flex items-center justify-center text-white">
                404
              </div>
            )}
          </AnimatePresence>

          {/* Right edge - Next */}
          {evidences.length > 1 && (
            <button
              onClick={goToNextEvidence}
              disabled={currentEvidenceIndex === evidences.length - 1}
              className="absolute right-0 top-0 bottom-0 w-[15%] z-10"
            />
          )}

          {/* Evidence counter - bottom center */}
          {evidences.length > 0 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-black bg-opacity-50 text-white rounded-full text-sm font-mono flex items-center gap-2 px-2 py-2">
              <button
                onClick={goToPreviousEvidence}
                disabled={currentEvidenceIndex === 0}
                className="px-2 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-70 transition-opacity"
              >
                ←
              </button>
              <span className="px-2">
                {currentEvidenceIndex + 1} / {evidences.length}
              </span>
              <button
                onClick={goToNextEvidence}
                disabled={currentEvidenceIndex === evidences.length - 1}
                className="px-2 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-70 transition-opacity"
              >
                →
              </button>
            </div>
          )}
        </div>

        {/* Bottom Bar - Evidence Info and Person Filter */}
        <div className="bg-stone-800 text-stone-100 px-6 py-3 rounded-b-lg flex items-center justify-between font-mono">
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setIsPersonDropdownOpen(!isPersonDropdownOpen)}
                className="text-sm hover:bg-stone-700 px-3 py-1 rounded transition inline-flex items-center gap-2"
              >
                {currentPerson ? currentPerson.name : 'All Evidence'}
                <span className="text-xs">▼</span>
              </button>

              {isPersonDropdownOpen && (
                <div className="absolute bottom-full left-0 mb-2 bg-stone-700 rounded-lg shadow-xl overflow-hidden z-10 min-w-[200px] max-h-[400px] overflow-y-auto">
                  <button
                    onClick={() => selectPerson(undefined)}
                    className={`w-full text-left px-4 py-2 hover:bg-stone-600 transition font-mono border-b border-stone-600 ${
                      currentPersonIndex === undefined ? 'bg-stone-600' : ''
                    }`}
                  >
                    All Evidence
                  </button>
                  {Object.values(allPersons)
                    .filter(person => !person.isLocked)
                    .map(person => (
                      <button
                        key={person.id}
                        onClick={() => selectPerson(person.id)}
                        className={`w-full text-left px-4 py-2 hover:bg-stone-600 transition font-mono ${
                          person.id === currentPersonIndex ? 'bg-stone-600' : ''
                        }`}
                      >
                        {person.name}
                      </button>
                    ))}
                </div>
              )}
            </div>

            <div className="text-sm text-stone-300">
              {currentEvidence?.name}
              {currentEvidence?.source && (
                <span className="text-sm text-stone-300">
                  {' | '}Source: {currentEvidence.source}
                </span>
              )}
            </div>
          </div>

          {currentEvidence?.timestamp && (
            <div className="text-sm text-stone-400">
              {formatTimestamp(currentEvidence.timestamp)}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
