import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EvidenceList({ evidences }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleItem = index => {
    setExpandedIndex(prev => (prev === index ? null : index));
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
    <div className="evidence-list">
      {sortedEvidences.map((evidence, index) => {
        const isExpanded = expandedIndex === index;
        return (
          <div
            key={`${evidence.code}-${index}`}
            className="evidence-item mb-4 text-center border-hand-drawn cursor-pointer"
            onClick={() => toggleItem(index)}
          >
            <div className="font-bold">
              {evidence.code} . {evidence.title}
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
                    <pre className="whitespace-pre-wrap mt-2 text-left p-2">
                      {evidence.content}
                    </pre>
                  ) : (
                    <img
                      src={evidence.content}
                      alt={evidence.code}
                      className="w-full h-40 object-cover mt-2"
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
