import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EvidenceList({ evidences }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [fullViewEvidence, setFullViewEvidence] = useState(null);
  const [modalPosition, setModalPosition] = useState({ top: 0, left: 0 });

  const toggleItem = index => {
    setExpandedIndex(prev => (prev === index ? null : index));
  };

  const getTextPreview = (text, wordLimit = 50) => {
    const words = text.trim().split(/\s+/);
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(' ') + '...';
  };

  const openFullView = (evidence, e) => {
    e.stopPropagation();
    const rect = e.currentTarget
      .closest('.evidence-item')
      .getBoundingClientRect();
    setModalPosition({
      top: rect.top,
      left: rect.left,
    });
    setFullViewEvidence(evidence);
  };

  const closeFullView = () => {
    setFullViewEvidence(null);
  };

  const sortedEvidences = [...evidences].sort((a, b) => {
    // Extract the 4-digit numeric part
    const numA = parseInt(a.code.substring(0, 4));
    const numB = parseInt(b.code.substring(0, 4));

    // If either starts with 0, treat it as larger than any other number
    if (numA === 0 && numB !== 0) return 1;
    if (numB === 0 && numA !== 0) return -1;

    // Otherwise sort numerically, then alphabetically by the letter part
    if (numA !== numB) return numA - numB;
    return a.code.localeCompare(b.code);
  });

  return (
    <div className="relative">
      <AnimatePresence>
        {fullViewEvidence && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeFullView}
              className="fixed inset-0 bg-black bg-opacity-30 z-40"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{
                position: 'fixed',
                top: modalPosition.top,
                left: modalPosition.left - 1000,
              }}
              className={`z-50 ${
                fullViewEvidence.type === 'image'
                  ? 'w-[1000px] h-[600px] flex items-center justify-center bg-black'
                  : 'w-[1000px] max-h-[600px] bg-amber-100 shadow-2xl p-6 overflow-auto'
              }`}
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
        )}
      </AnimatePresence>
      <div className="evidence-list">
        {sortedEvidences.map((evidence, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <div
              key={`${evidence.code}-${index}`}
              className="evidence-item mb-4 border-hand-drawn cursor-pointer"
              onClick={() => toggleItem(index)}
            >
              <div className="flex items-center justify-between font-bold px-1">
                <span>
                  {evidence.code} . {evidence.title}
                </span>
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
