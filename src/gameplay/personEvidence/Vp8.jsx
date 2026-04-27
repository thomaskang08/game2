import brownPaper from '../../assets/brown-paper-text-space.jpg';
import crossInk from '../../assets/plus-symbol-brush-stroke-typography-vector.png';
import tape from '../../assets/tape.png';
import { ALL_EVIDENCES } from '../../store/useEvidenceStore';
import Book from '../../components/Book';
import BookPage from '../../components/BookPage';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function Vp8({ person, onClose }) {
  const evidences = ALL_EVIDENCES[person.id] || [];
  const [zoomedImage, setZoomedImage] = useState(null);

  const canFlip = person.followed;

  // Group evidences into pairs (2 per page)
  const evidencePages = [];
  for (let i = 0; i < evidences.length; i += 2) {
    evidencePages.push(evidences.slice(i, i + 2));
  }

  // Build all pages as an array
  const pages = [
    // Cover Page - Vintage Chinese Personnel File Style
    <BookPage key="cover" bgImage={brownPaper}>
      <div className="w-full h-full flex flex-col z-10 relative">
        {/* Top field - Number */}
        <div className="flex items-center mb-6">
          <span className="text-red-700 font-chinese text-sm">编号：</span>
          <div className="flex-1 border-b-2 border-red-700 ml-2 h-6"></div>
        </div>

        {/* Main title */}
        <div className="flex-1 flex items-center justify-center mb-6">
          <h1 className="text-red-700 font-chinese text-6xl font-bold tracking-wider text-center leading-tight">
            记事本
          </h1>
        </div>

        {/* Name field */}
        <div className="mb-8">
          <div className="flex items-center mb-6">
            <span className="text-red-700 font-chinese text-sm">姓名：</span>
            <div className="flex-1 border-b-2 border-red-700 ml-2 h-6 flex items-end">
              <span className="text-stone-800 text-3xl ml-2 font-chinese-zhi mb-[-8px]">
                {person.name}
              </span>
              <span className="text-2xl opacity-70 ml-2 mb-[-4px]">
                (Pastoral Staff)
              </span>
            </div>
          </div>
        </div>

        {/* Cross ink image */}
        <div className="absolute bottom-4 right-4">
          <img
            src={crossInk}
            alt=""
            className="w-32 h-32 object-contain opacity-90"
            style={{
              transform: person.followed ? 'rotate(0deg)' : 'rotate(45deg)',
              filter: person.followed
                ? 'brightness(0) saturate(100%) invert(15%) sepia(95%) saturate(1000%) hue-rotate(357deg) brightness(100%) contrast(120%)'
                : 'none',
            }}
          />
        </div>
      </div>
    </BookPage>,

    // Evidence Pages - 2 evidence items per page
    ...evidencePages.map((pagePair, pageIndex) => (
      <BookPage key={`evidence-page-${pageIndex}`}>
        <div className="h-full flex flex-col gap-20">
          {pagePair.map(evidence => (
            <div
              key={evidence.id}
              className={`${evidence.type === 'text' ? 'z-10' : 'z-30'}`}
            >
              {evidence.type === 'image' && evidence.imageUrl && (
                <div
                  onClick={() => setZoomedImage(evidence.imageUrl)}
                  className="cursor-pointer relative"
                >
                  <img
                    src={evidence.imageUrl}
                    alt={evidence.name}
                    className="w-full h-auto object-contain rotate-[1deg]"
                  />
                  <img
                    src={tape}
                    alt=""
                    className="absolute rotate-[-5deg] top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-auto object-contain"
                    style={{
                      filter: 'sepia(0.4) saturate(0.2) brightness(0.5)',
                    }}
                  />
                </div>
              )}
              {evidence.type === 'text' && evidence.text && (
                <div className="h-full text-stone-600 text-3xl italic rotate-[-2deg] border-stone-300 p-8">
                  {evidence.text}
                </div>
              )}
            </div>
          ))}
        </div>
      </BookPage>
    )),

    // Back Cover
    <BookPage key="back-cover" bgImage={brownPaper} className="bg-amber-900">
      <div className="w-full h-full flex items-center justify-center"></div>
    </BookPage>,
  ];

  return (
    <div className="w-full h-full">
      <Book
        pages={pages}
        canFlip={canFlip}
        onBackdropClick={onClose}
        width={800}
        height={800}
      />

      {/* Zoomed Image Overlay */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
            onClick={() => setZoomedImage(null)}
          >
            <motion.img
              src={zoomedImage}
              alt="Zoomed evidence"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="max-h-[90vh] w-auto object-contain cursor-pointer"
              onClick={() => setZoomedImage(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
