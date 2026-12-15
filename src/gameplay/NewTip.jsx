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
  // Folded, the letter is sized to the screen so it is as noticeable on a
  // large one: three quarters of it show, and that part is at least 30% of
  // the screen's width.
  const foldedWidth = Math.max(400, window.innerWidth * 0.4);
  const foldedHeight = foldedWidth * 0.75;
  const folded = {
    width: `${foldedWidth}px`,
    height: `${foldedHeight}px`,
    left: `${window.innerWidth - foldedWidth * 0.75}px`,
    top: `${window.innerHeight - foldedHeight * 0.5}px`,
    rotate: 10,
    opacity: 1,
  };

  // Opened, it is large enough for the longer second letter, within the
  // screen.
  const openWidth = Math.min(760, window.innerWidth - 80);
  const openHeight = Math.min(640, window.innerHeight - 80);

  return (
    <motion.div
      className="fixed z-50 pointer-events-auto font-newspaper overflow-visitble"
      initial={{ ...folded, left: `${window.innerWidth}px` }}
      animate={
        isExpanded
          ? {
              width: `${openWidth}px`,
              height: `${openHeight}px`,
              left: '50%',
              top: '50%',
              x: '-50%',
              y: '-50%',
              rotate: 0,
              opacity: 1,
            }
          : folded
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
              <div className="flex w-full flex-1 min-h-0 overflow-y-auto">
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
                className="px-8 pb-6 pt-2 ml-auto shrink-0"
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
