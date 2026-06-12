import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useEvidenceStore } from '../store/useEvidenceStore';

export default function EvidenceList({ evidences }) {
  const [fullViewEvidence, setFullViewEvidence] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);
  const markAsRead = useEvidenceStore(state => state.markAsRead);

  const openFullView = evidence => {
    markAsRead(evidence.title);
    setFullViewEvidence(evidence);
  };

  const closeFullView = () => {
    setFullViewEvidence(null);
  };

  const openExpandedImage = src => {
    setExpandedImage(src);
  };

  const closeExpandedImage = () => {
    setExpandedImage(null);
  };

  // Check if content is only an image (markdown image format)
  const isImageOnly = content => {
    return /^!\[.*\]\(.*\)$/.test(content.trim());
  };

  // Sort evidences by date
  const sortedEvidences = [...evidences].sort((a, b) => {
    return a.date.localeCompare(b.date);
  });

  return (
    <div className="overflow-auto">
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
              alt="Expanded view"
              className="max-w-full max-w-[70%] object-contain"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>,
          document.body
        )}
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
                className={`fixed top-1/2 right-[580px] z-50 max-h-[600px] `}
                style={{
                  marginLeft: '-400px',
                  marginTop: '-300px',
                }}
              >
                <div
                  className={`markdown-evidence text-sm z-50 w-[800px] max-h-[600px] ${
                    isImageOnly(fullViewEvidence.content)
                      ? 'p-0 overflow-hidden h-[600px] bg-black'
                      : 'p-6 bg-amber-100 overflow-auto'
                  }`}
                >
                  <ReactMarkdown
                    components={{
                      img: ({ ...props }) => (
                        <img
                          {...props}
                          className={`h-full w-full object-contain cursor-pointer hover:opacity-80 transition-opacity ${
                            isImageOnly(fullViewEvidence.content)
                              ? 'absolute inset-0'
                              : 'w-[500px] my-8'
                          }`}
                          onClick={e => {
                            e.stopPropagation();
                            openExpandedImage(props.src);
                          }}
                        />
                      ),
                      h1: props => (
                        <h1
                          className="text-xl font-bold mb-2 mt-4 border-b border-amber-700 pb-1"
                          {...props}
                        />
                      ),
                      h2: props => (
                        <h2
                          className="text-lg font-bold mb-2 mt-3 border-b border-amber-700 pb-1"
                          {...props}
                        />
                      ),
                      h3: props => (
                        <h3
                          className="text-base font-bold mb-1 mt-2"
                          {...props}
                        />
                      ),
                      p: props => <p className="mb-2" {...props} />,
                      ul: props => (
                        <ul className="list-disc ml-6 mb-2" {...props} />
                      ),
                      ol: props => (
                        <ol className="list-decimal ml-6 mb-2" {...props} />
                      ),
                      blockquote: props => (
                        <blockquote
                          className="border-l-4 border-amber-700 pl-4 ml-2 my-2 italic text-gray-700"
                          {...props}
                        />
                      ),
                      strong: props => (
                        <strong
                          className="font-bold text-gray-900"
                          {...props}
                        />
                      ),
                      em: props => <em className="italic" {...props} />,
                    }}
                  >
                    {fullViewEvidence.content}
                  </ReactMarkdown>
                </div>
              </motion.div>
            </>
          </AnimatePresence>,
          document.body
        )}
      <div className="evidence-list">
        {sortedEvidences.map((evidence, index) => (
          <div
            key={`${evidence.code}-${index}`}
            className="evidence-item mb-4 border-hand-drawn cursor-pointer"
            onClick={() => openFullView(evidence)}
          >
            <div className="flex items-center gap-2 font-bold px-1">
              {!evidence.isRead && (
                <img src="src/assets/ink.png" alt="unread" className="w-6" />
              )}
              <span>{evidence.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
