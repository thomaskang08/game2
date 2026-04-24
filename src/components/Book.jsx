import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Generic Book component with page flipping animation
 * @param {Object} props
 * @param {React.ReactNode[]} props.pages - Array of page components to render
 * @param {boolean} props.canFlip - Whether pages can be flipped
 * @param {Function} props.onBackdropClick - Called when backdrop is clicked
 * @param {number} props.width - Book width in pixels
 * @param {number} props.height - Book height in pixels
 */
export default function Book({
  pages = [],
  canFlip = true,
  onBackdropClick,
  width = 800,
  height = 800,
}) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const totalPages = pages.length;

  const nextPage = () => {
    if (canFlip && currentPage < totalPages - 1) {
      setDirection(1);
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (canFlip && currentPage > 0) {
      setDirection(-1);
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleBackdropClick = e => {
    if (e.target.id === 'book-backdrop') {
      onBackdropClick?.(e);
    }
  };

  const transition = {
    duration: 1.8,
    ease: [0.43, 0.13, 0.23, 0.96],
  };

  return (
    <div
      id="book-backdrop"
      className="h-full flex flex-col items-center justify-center overflow-hidden relative gap-4"
      onClick={handleBackdropClick}
    >
      <div
        className="relative"
        style={{
          width: `${width}px`,
          height: `${height}px`,
          perspective: '2000px',
        }}
      >
        {/* Click areas for navigation */}
        {canFlip && (
          <>
            {currentPage > 0 && (
              <div
                className="absolute left-0 top-0 bottom-0 w-20 z-30 cursor-pointer"
                onClick={prevPage}
              />
            )}
            {currentPage < totalPages - 1 && (
              <div
                className="absolute right-0 top-0 bottom-0 w-20 z-30 cursor-pointer"
                onClick={nextPage}
              />
            )}
          </>
        )}

        {pages.map((page, index) => {
          const isCurrent = index === currentPage;
          // Only current page is flat, all others are flipped
          const shouldBeFlipped = !isCurrent;

          // When going forward, the page we just left flips away
          // When going backward, the page we're leaving flips away
          const flippingPage =
            direction > 0
              ? currentPage - 1
              : direction < 0
                ? currentPage + 1
                : -1;
          const isFlipping = index === flippingPage && direction !== 0;

          let zIndex = 0;
          if (isFlipping) {
            zIndex = 20; // Flipping page is highest
          } else if (isCurrent) {
            zIndex = 10; // Current page is second
          }

          return (
            <motion.div
              key={index}
              animate={{
                rotateY: shouldBeFlipped ? (direction < 0 ? 180 : -180) : 0,
                zIndex,
              }}
              transition={isFlipping ? transition : { duration: 0 }}
              className="absolute inset-0 shadow-2xl"
              style={{
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                transformOrigin:
                  direction < 0 && isFlipping ? 'right center' : 'left center',
              }}
            >
              {page}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
