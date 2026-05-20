import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  evidenceContentMap,
  useEvidenceStore,
} from '../store/useEvidenceStore';

export default function EvidenceList({ evidences }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [fullViewEvidence, setFullViewEvidence] = useState(null);
  const markAsRead = useEvidenceStore(state => state.markAsRead);

  const toggleItem = (index, title) => {
    setExpandedIndex(prev => (prev === index ? null : index));
    markAsRead(title);
  };

  const getTextPreview = (text, wordLimit = 50) => {
    const words = text.trim().split(/\s+/);
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(' ') + '...';
  };

  const openFullView = (evidence, e) => {
    e.stopPropagation();
    setFullViewEvidence(evidence);
  };

  const closeFullView = () => {
    setFullViewEvidence(null);
  };

  // Merge metadata with content from the in-memory map
  const sortedEvidences = [...evidences]
    .map(evidence => ({
      ...evidence,
      content: evidenceContentMap[evidence.title],
    }))
    .sort((a, b) => {
      return a.date.localeCompare(b.date);
    });

  return (
    <div className="overflow-auto">
      {fullViewEvidence &&
        createPortal(
          <AnimatePresence>
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeFullView}
                className="fixed inset-0 bg-black bg-opacity-30 z-40 overflow-auto"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className={`fixed top-1/2 right-[490px] z-50 ${
                  fullViewEvidence.type === 'image'
                    ? 'w-[800px] max-h-[600px] flex items-center justify-center bg-black overflow-auto'
                    : 'w-[800px] max-h-[600px] bg-amber-100 shadow-2xl p-6 overflow-auto'
                }`}
                style={{
                  marginLeft: '-400px',
                  marginTop: '-300px',
                }}
              >
                {fullViewEvidence.type === 'text' ? (
                  <pre className="whitespace-pre-wrap text-sm">
                    {fullViewEvidence.content}
                  </pre>
                ) : (
                  <img
                    src={fullViewEvidence.content}
                    alt={fullViewEvidence.code}
                    className="w-full h-full object-contain"
                  />
                )}
              </motion.div>
            </>
          </AnimatePresence>,
          document.body
        )}
      <div className="evidence-list">
        {sortedEvidences.map((evidence, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <div
              key={`${evidence.code}-${index}`}
              className="evidence-item mb-4 border-hand-drawn cursor-pointer"
              onClick={() => toggleItem(index, evidence.title)}
            >
              <div className="flex items-center justify-between font-bold px-1">
                <div className="flex items-center gap-2">
                  {!evidence.isRead && (
                    <img
                      src="src/assets/ink.png"
                      alt="unread"
                      className="w-8"
                    />
                  )}
                  <span>{evidence.title}</span>
                </div>
                <span className="text-xl">{isExpanded ? '−' : '+'}</span>
              </div>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    {evidence.type === 'text' ? (
                      <pre
                        className="whitespace-pre-wrap mt-2 text-left p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={e => openFullView(evidence, e)}
                      >
                        {getTextPreview(evidence.content)}
                      </pre>
                    ) : (
                      <img
                        src={evidence.content}
                        alt={evidence.code}
                        className="w-full h-40 object-cover mt-2 hover:opacity-80 cursor-pointer"
                        onClick={e => openFullView(evidence, e)}
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
