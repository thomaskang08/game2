import { useState } from 'react';
import { motion } from 'framer-motion';
import paperTexture from '../assets/white-sheet-folded-paper-texture.jpg';
import zodiacYears from '../assets/zodiac-years.png';
import tape from '../assets/tape.png';
import { ANONYMOUS_LETTER } from '../constants/anonymous-letter';

const NewTip = ({
  isVisible,
  isExpanded,
  onExpand,
  onClose,
  onButtonClick,
}) => {
  const [hasBeenClicked, setHasBeenClicked] = useState(false);
  return (
    <motion.div
      className="fixed z-50 pointer-events-auto font-newspaper"
      initial={{
        width: '400px',
        height: '300px',
        left: '100vw',
        top: 'calc(100vh - 150px)',
        rotate: 10,
      }}
      animate={
        isExpanded
          ? {
              width: '100vw',
              height: '100vh',
              left: 0,
              top: 0,
              rotate: 0,
            }
          : isVisible
            ? hasBeenClicked
              ? {
                  width: '400px',
                  height: '300px',
                  left: 'calc(100vw - 100px)',
                  top: 'calc(100vh - 50px)',
                  rotate: 15,
                }
              : {
                  width: '400px',
                  height: '300px',
                  left: 'calc(100vw - 300px)',
                  top: 'calc(100vh - 150px)',
                  rotate: 10,
                }
            : {
                width: '400px',
                height: '300px',
                left: '100vw',
                top: 'calc(100vh - 150px)',
                rotate: 10,
              }
      }
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div
        className="relative w-full h-full cursor-pointer overflow-hidden font-newspaper"
        onClick={isExpanded ? onClose : onExpand}
      >
        <img
          src={paperTexture}
          alt="Paper"
          className="w-full h-full object-cover"
        />
        {isExpanded && (
          <>
            <motion.div
              className="absolute top-4 right-4 text-2xl text-gray-700 hover:text-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              ✕
            </motion.div>
            <motion.div
              className="absolute inset-0 flex w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-1/2 p-4 overflow-y-auto">
                <div className="whitespace-pre-wrap text-gray-800 text-lg font-chinese">
                  {ANONYMOUS_LETTER}
                </div>
              </div>
              <div className="w-1/2 p-8 flex flex-col gap-8 justify-between">
                {/* Zodiac Years Image with Tape */}
                <div className="pointer-events-none">
                  <div
                    className="relative"
                    style={{ transform: 'rotate(-2deg)' }}
                  >
                    <img
                      src={zodiacYears}
                      alt="Zodiac Years"
                      className="w-[40vw]"
                    />
                    <img
                      src={tape}
                      alt="Tape"
                      className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 opacity-80"
                    />
                  </div>
                </div>
                <div className="border-1 rotate-[1deg] p-2 border-gray-400 bg-amber-100 flex items-center ">
                  <div className="m-0 text-gray-800 text-2xl w-full font-newspaper">
                    Task 1: verify victim’s birthdate & join dates
                  </div>
                  {!hasBeenClicked && (
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        setHasBeenClicked(true);
                        onButtonClick();
                      }}
                      className="animate-pulse p-2 border-2 border-black rounded-lg text-black text-xl tracking-wider hover:bg-red-300 transition-colors font-newspaper"
                    >
                      Accept Task
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default NewTip;
