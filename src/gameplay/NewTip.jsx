import { motion } from 'framer-motion';
import paperTexture from '../assets/white-sheet-folded-paper-texture.jpg';
import {
  ANONYMOUS_LETTER,
  ANONYMOUS_LETTER_ENGLISH_NO_NOTE,
} from '../constants/main';

const NewTip = ({
  isExpanded,
  onExpand,
  onButtonClick,
  chinese = ANONYMOUS_LETTER,
  english = ANONYMOUS_LETTER_ENGLISH_NO_NOTE.content,
}) => {
  return (
    <motion.div
      className="fixed z-50 pointer-events-auto font-newspaper overflow-visitble"
      initial={{
        width: '400px',
        height: '300px',
        left: '100vw',
        top: 'calc(100vh - 150px)',
        rotate: 10,
        opacity: 1,
      }}
      animate={
        isExpanded
          ? {
              width: '600px',
              height: '500px',
              left: '50%',
              top: '50%',
              x: '-50%',
              y: '-50%',
              rotate: 0,
              opacity: 1,
            }
          : {
              width: '400px',
              height: '300px',
              left: 'calc(100vw - 300px)',
              top: 'calc(100vh - 150px)',
              rotate: 10,
              opacity: 1,
            }
      }
      exit={{
        opacity: 0,
      }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div
        className={`"relative w-full h-full overflow-hidden font-newspaper ${isExpanded ? '' : 'cursor-pointer'}`}
        onClick={isExpanded ? null : onExpand}
      >
        <img
          src={paperTexture}
          alt="Paper"
          className="w-full h-full object-cover"
        />
        {isExpanded && (
          <>
            <motion.div
              className="absolute inset-0 flex flex-col w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Top section with Chinese and English */}
              <div className="flex w-full flex-1">
                <div className="w-1/2 p-8">
                  <div className="whitespace-pre-wrap text-gray-800 text-sm font-chinese">
                    {chinese}
                  </div>
                </div>
                <div className="w-1/2 p-8">
                  <div className="whitespace-pre-wrap text-gray-800 text-sm font-newspaper">
                    {english}
                  </div>
                </div>
              </div>

              {/* Bottom play section */}
              <motion.div
                className="p-8 ml-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
              >
                <button
                  className="text-gray-800 text-4xl animate-pulse"
                  onClick={e => {
                    e.stopPropagation();
                    onButtonClick();
                  }}
                >
                  {'>'}
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default NewTip;
