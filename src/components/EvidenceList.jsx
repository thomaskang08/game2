import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvidenceStore } from '../store/useEvidenceStore';
import { track } from '../analytics';
import MarkdownRenderer from './MarkdownRenderer';
import { useTextScale } from '../utils/useTextScale';
import { useLocaleStore } from '../store/useLocaleStore';
import { localizeEvidence } from '../i18n/localize';
import ink from '../assets/images/ink.png';
import { useT } from '../i18n/strings';

export const isImageOnly = content => {
  const trimmed = content.trim();
  const lines = trimmed.split('\n').filter(line => line.trim());
  return lines.every(line => line.trim().startsWith('!['));
};

export default function EvidenceList({ evidences, highlightTerms }) {
  const t = useT();
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);
  const markAsRead = useEvidenceStore(state => state.markAsRead);
  const textScale = useTextScale();
  const locale = useLocaleStore(state => state.locale);

  const toggleItem = (index, title) => {
    if (!evidences.find(evidence => evidence.title === title)?.isRead) {
      track('document_opened', { title });
    }
    setExpandedIndex(prev => (prev === index ? null : index));
    markAsRead(title);
  };

  const openExpandedImage = (src, e) => {
    e.stopPropagation();
    setExpandedImage(src);
  };

  const closeExpandedImage = () => {
    setExpandedImage(null);
  };

  // Sort evidences by date
  // Shown in the player's language; evidence.title stays the id.
  const sortedEvidences = [...evidences]
    .map(evidence => localizeEvidence(evidence, locale))
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      {expandedImage &&
        createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeExpandedImage}
            className="fixed inset-0 bg-black bg-opacity-90 z-[60] flex items-center justify-center p-4"
          >
            <img
              src={expandedImage}
              alt={t('archive.expanded')}
              className="max-w-[80%] max-h-full object-contain"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>,
          document.body
        )}
      <div className="evidence-list" style={{ fontSize: textScale }}>
        {sortedEvidences.map((evidence, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <div
              key={`${evidence.code}-${index}`}
              className="evidence-item mb-4 border-hand-drawn"
            >
              <div
                className="flex items-center justify-between font-bold px-1 text-[0.875em] cursor-pointer"
                onClick={() => toggleItem(index, evidence.title)}
              >
                <div className="flex items-center gap-2">
                  {!evidence.isRead && (
                    <img src={ink} alt="unread" className="w-6" />
                  )}
                  <span>{evidence.shownTitle}</span>
                </div>
                <span className="text-[1.25em]">{isExpanded ? '−' : '+'}</span>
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
                    <div
                      className={`mt-2 text-left bg-amber-100 ${isImageOnly(evidence.content) ? '' : 'p-4'}`}
                    >
                      <MarkdownRenderer
                        content={evidence.content}
                        highlightTerms={highlightTerms}
                        onImageClick={openExpandedImage}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </>
  );
}
