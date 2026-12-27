import { motion } from 'framer-motion';
import { Tooltip } from 'react-tooltip';
import paperTexture from '../assets/images/white-sheet-folded-paper-texture.jpg';
import {
  ANONYMOUS_LETTER,
  ANONYMOUS_LETTER_ENGLISH_NO_NOTE,
} from '../constants/main';
import { useLocaleStore } from '../store/useLocaleStore';
import { track } from '../analytics';
import { translate } from '../i18n/strings';

// The opening letter with the same hover hint it has in the documents.
const OPENING_ENGLISH = ANONYMOUS_LETTER_ENGLISH_NO_NOTE.content.replace(
  'Ox-demons and snake-spirits',
  '[Ox-demons and snake-spirits](<A Chinese term used during the Cultural Revolution (1966–1976) to demonize perceived enemies.>)'
);

// Splits a letter's text at its hints, written [words](<hint>) as in the
// documents, and gives the words a hover hint. Everything else is left as
// plain text so the letter keeps its own line breaks.
const HINT_PATTERN = /\[([^\]]+)\]\(<([^>]*)>\)/g;
function withHints(text) {
  const parts = text.split(HINT_PATTERN);
  return parts.map((part, index) => {
    if (index % 3 === 0) return part;
    if (index % 3 === 2) return null;
    return (
      <span
        key={index}
        className="underline decoration-dashed decoration-gray-500 decoration-1 cursor-help"
        data-tooltip-id="letter-tooltip"
        data-tooltip-content={parts[index + 1]}
      >
        {part}
      </span>
    );
  });
}

const NewTip = ({
  isExpanded,
  onExpand,
  onButtonClick,
  chinese = ANONYMOUS_LETTER,
  english = OPENING_ENGLISH,
  chooseLanguage = false,
}) => {
  // The first letter is where the language is chosen: under each version is
  // its language's name, and going on from one plays the game in it.
  const continueIn = locale => {
    if (chooseLanguage) {
      track('language_chosen', { locale });
      useLocaleStore.getState().setLocale(locale);
    }
    onButtonClick();
  };
  // Its language's name, under each version of the first letter.
  const languageButton = locale => (
    <motion.button
      lang={locale}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="px-5 py-1.5 text-gray-800 text-base border-hand-drawn hover:bg-amber-300 transition-colors"
      onClick={e => {
        e.stopPropagation();
        continueIn(locale);
      }}
    >
      {translate(locale, `language.${locale}`)}
    </motion.button>
  );
  const arrow = locale => (
    <button
      lang={locale}
      aria-label={locale === 'zh-TW' ? '以中文繼續' : 'Continue in English'}
      className="text-gray-800 text-4xl animate-pulse"
      onClick={e => {
        e.stopPropagation();
        continueIn(locale);
      }}
    >
      {'>'}
    </button>
  );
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
              <Tooltip
                id="letter-tooltip"
                style={{ maxWidth: '320px', zIndex: 100 }}
              />
              {/* Top section with Chinese and English */}
              <div className="flex w-full flex-1 min-h-0 overflow-y-auto overscroll-contain">
                <div className="w-1/2 p-8">
                  <div className="whitespace-pre-wrap text-gray-800 text-sm font-chinese">
                    {chinese}
                  </div>
                </div>
                <div className="w-1/2 p-8">
                  <div className="whitespace-pre-wrap text-gray-800 text-sm font-newspaper">
                    {withHints(english)}
                  </div>
                </div>
              </div>

              {/* The first letter: each language's name at the bottom, centred
                  under its own version. */}
              {chooseLanguage && (
                <div className="flex shrink-0 pb-6 pt-2">
                  <div className="w-1/2 flex justify-center">
                    {languageButton('zh-TW')}
                  </div>
                  <div className="w-1/2 flex justify-center">
                    {languageButton('en')}
                  </div>
                </div>
              )}
              {/* The second letter goes on with a single > */}
              {!chooseLanguage && (
                <motion.div
                  className="flex justify-end shrink-0 px-8 pb-6 pt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 }}
                >
                  {arrow(useLocaleStore.getState().locale)}
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default NewTip;
