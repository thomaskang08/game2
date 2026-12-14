import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
import usePersonStore from '../store/usePersonStore';
import { useCaseStore } from '../store/useCaseStore';
import { usePopupStore } from '../store/usePopupStore';
import { useAudioStore } from '../store/useAudioStore';
import { useEvidenceStore } from '../store/useEvidenceStore';
import useSidebarStore from '../store/useSidebarStore';
import MarkdownRenderer from '../components/MarkdownRenderer';
import discordLogo from '../assets/Discord-Logo-Blurple.svg';
import crossInk from '../assets/plus-symbol-brush-stroke-typography-vector.png';
import {
  DEAD_SUSPECT_ID,
  FILES,
  FOUR,
  KILLER_ID,
  SUSPECT_IDS,
} from '../constants/reports';

// The ending, played full screen in the style of the opening: flat red, black
// type. First the four who joined in the Year of the Ox, each marked 嫌
// (suspect); the mark is the button that opens Beijing's report on that
// person, read on the same red page. After the last report the four people
// of 牛鬼蛇神 appear and their characters close up into the phrase the
// anonymous letter ended on. Then the player returns to the chart.

// The closing sequence. Steps: 0 empty, 1-4 one more person each, 5 hold,
// 6 the phrase alone, 7 the church's name, 8 the way out.
const STEP_TIMES_MS = [0, 1500, 4000, 6500, 9000, 11500, 14300, 17800, 21500];
const LAST_STEP = STEP_TIMES_MS.length - 1;

// Where a document ends and Beijing's note on it begins.
const NOTE_MARKER = '\n---\n\nNote from Beijing: ';

const brushClass =
  'font-chinese-handwritten leading-none text-red-500 select-none';
const linkClass =
  'px-2 text-black text-sm font-semibold hover:bg-gray-200 transition-colors';

// A photo printed onto the red page.
function Portrait({ person, className = '' }) {
  return (
    <img
      src={person.photo}
      alt=""
      className={`w-[200px] max-w-none aspect-[4/5] object-cover grayscale mix-blend-multiply ${className}`}
    />
  );
}

function Suspects({ persons, sent, isFirstRead, onPick, onContinue }) {
  // Once the last report is closed, the three who were cleared are dimmed
  // and the player is asked to continue.
  const solved = sent.includes(KILLER_ID) && !isFirstRead;
  // Only the next name in the order can be sent.
  const nextId = SUSPECT_IDS.find(id => !sent.includes(id));
  return (
    <motion.div
      key="suspects"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center gap-12"
    >
      <div className="space-y-4 text-center text-xl">
        <p>Four members joined in the Year of the Ox.</p>
        <p>Each merits further investigation.</p>
      </div>

      <div className="flex gap-10">
        {SUSPECT_IDS.map(id => {
          const person = persons[id];
          const hasReport = sent.includes(id);
          // While a report is open for the first time, the next name stays
          // faint behind it. Rereading a report changes nothing.
          const isWaiting = !hasReport && (id !== nextId || isFirstRead);
          const char = !hasReport ? '嫌' : id === DEAD_SUSPECT_ID ? '亡' : '嫌';
          const struck = hasReport && id !== KILLER_ID;
          return (
            <motion.button
              key={id}
              animate={{ opacity: solved && id !== KILLER_ID ? 0.25 : 1 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              type="button"
              disabled={isWaiting}
              onClick={() => onPick(id)}
              aria-label={
                hasReport
                  ? `Read the report on ${person.nameEn}`
                  : `Send ${person.nameEn} to Beijing`
              }
              className="group flex flex-col items-center cursor-pointer disabled:cursor-default"
            >
              <div className="relative">
                <Portrait person={person} />
                {/* The next name's mark comes up slowly from faint. */}
                <motion.span
                  initial={{ opacity: hasReport ? 1 : 0.2 }}
                  animate={{ opacity: isWaiting ? 0.2 : 1 }}
                  transition={{
                    duration: 2.5,
                    // On first opening, wait for the scene's own fade-in.
                    delay: sent.length === 0 ? 3.2 : 0.6,
                    ease: 'easeInOut',
                  }}
                  className={`absolute inset-0 flex items-center justify-center text-[150px] ${brushClass}`}
                >
                  {char}
                </motion.span>
                {struck && (
                  <img
                    src={crossInk}
                    alt=""
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] max-w-none object-contain rotate-45 pointer-events-none"
                  />
                )}
              </div>
              <p className="mt-4 text-sm tracking-widest whitespace-nowrap">
                {person.nameEn}
              </p>
            </motion.button>
          );
        })}
      </div>

      <motion.button
        type="button"
        onClick={onContinue}
        disabled={!solved}
        animate={{ opacity: solved ? 1 : 0 }}
        transition={{ duration: 1.5, delay: solved ? 2 : 0 }}
        className={`${linkClass} disabled:pointer-events-none`}
      >
        Click to Continue
      </motion.button>
    </motion.div>
  );
}

// A report, laid over the suspects in the middle of the screen. The red page
// and the four photos show through it.
function Report({ id, onClose }) {
  // A suspect's file holds several documents; the pager at the bottom steps
  // through them.
  const documents = FILES[id];
  const [page, setPage] = useState(0);
  const isLast = page === documents.length - 1;
  // Beijing's ruling, at the end of the file's last document, is shown as a
  // slip of yellow paper stuck to its side.
  const [text, note] = documents[page].content.split(NOTE_MARKER);
  const pagerButtonClass =
    'px-2 text-lg font-bold rounded hover:bg-amber-400 transition-colors disabled:opacity-20 disabled:hover:bg-transparent disabled:cursor-default';
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="absolute inset-0 z-10 flex items-center justify-center p-8"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-[720px] bg-amber-100/85 border-hand-drawn"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the file"
          className="absolute top-2 right-2 z-10 rounded hover:bg-amber-400 transition-colors"
        >
          <XIcon size={24} />
        </button>
        <div
          key={page}
          className="h-[74vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-12 pt-10 pb-6 text-left [&_blockquote]:text-black [&_blockquote]:border-black [&_h2]:text-xl [&_h2]:mb-4 [&_p]:mb-3 [&_p]:leading-relaxed"
        >
          <MarkdownRenderer content={text} />
        </div>
        <div className="flex items-center justify-center gap-4 py-3 text-sm">
          <button
            type="button"
            onClick={() => setPage(page - 1)}
            disabled={page === 0}
            aria-label="Previous document"
            className={pagerButtonClass}
          >
            &lt;
          </button>
          <span className="min-w-[300px] text-center">
            {documents[page].title} · {page + 1}/{documents.length}
          </span>
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            disabled={isLast}
            aria-label="Next document"
            className={pagerButtonClass}
          >
            &gt;
          </button>
        </div>
        {note && (
          <div className="absolute left-full top-16 -ml-10 w-[290px] rotate-2 p-6 text-left text-sm shadow-lg bg-yellow-200 [&_p]:mb-2 [&_p]:leading-relaxed">
            <MarkdownRenderer content={note} />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function FourPeople({ persons, onDone }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= LAST_STEP) return undefined;
    const timer = setTimeout(
      () => setStep(step + 1),
      STEP_TIMES_MS[step + 1] - STEP_TIMES_MS[step]
    );
    return () => clearTimeout(timer);
  }, [step]);

  const merged = step >= 6;
  const atEnd = step >= LAST_STEP;

  return (
    <motion.div
      key="four"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={() => !atEnd && setStep(LAST_STEP)}
      className="w-full h-full flex flex-col items-center justify-center"
    >
      <div className="relative">
        {/* The game's name, in the space the photos leave. */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 7 ? 1 : 0 }}
          transition={{ duration: 2.5 }}
          className="absolute inset-x-0 top-0 h-[165px] flex items-center justify-center text-6xl whitespace-nowrap"
        >
          Eternal Joy House Church
        </motion.h1>
        {/* The four characters shrink and close up under the name. */}
        <motion.div
          animate={{ gap: merged ? 0 : 40, scale: merged ? 0.22 : 1 }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
          style={{ transformOrigin: '50% 100%' }}
          className="flex items-center justify-center"
        >
          {FOUR.map((entry, index) => {
            const person = persons[entry.id];
            const shown = step > index;
            return (
              <motion.div
                key={entry.id}
                animate={{ width: merged ? 160 : 200 }}
                transition={{ duration: 2.4, ease: 'easeInOut' }}
                className="relative flex flex-col items-center"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: shown && !merged ? 1 : 0 }}
                  transition={{ duration: 2 }}
                >
                  <Portrait person={person} />
                </motion.div>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: shown ? 1 : 0 }}
                  transition={{ duration: 1.8, delay: 0.5 }}
                  className={`absolute inset-x-0 top-0 aspect-[4/5] flex items-center justify-center text-[160px] ${brushClass}`}
                >
                  {entry.char}
                </motion.span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: atEnd ? 1 : 0 }}
        transition={{ duration: 2 }}
        className={`mt-24 flex flex-col items-center gap-6 ${atEnd ? '' : 'pointer-events-none'}`}
      >
        <button type="button" onClick={onDone} className={linkClass}>
          Click to Return
        </button>
        <a
          href="https://discord.gg/mQTVCgmABg"
          target="_blank"
          rel="noreferrer"
          onClick={e => e.stopPropagation()}
          className="opacity-70 hover:opacity-100 transition-opacity"
        >
          <img src={discordLogo} alt="Discord" className="h-4" />
        </a>
      </motion.div>
    </motion.div>
  );
}

function EndingScene() {
  const persons = usePersonStore(state => state.persons);
  const allDatesGuessed = usePersonStore(state =>
    Object.values(state.persons).every(person => person.guessedDate)
  );
  const { chartMarked, stamped, sceneOpen, sent, finaleSeen } = useCaseStore();
  const closing = useCaseStore(state => state.closing);
  const startClosing = useCaseStore(state => state.startClosing);
  const markChart = useCaseStore(state => state.markChart);
  const openScene = useCaseStore(state => state.openScene);
  const receive = useCaseStore(state => state.receive);
  const markFinaleSeen = useCaseStore(state => state.markFinaleSeen);
  const isPopupOpen = usePopupStore(state => state.isOpen);
  const openPopup = usePopupStore(state => state.openPopup);
  const revealAll = useEvidenceStore(state => state.revealAll);
  const revealEvidence = useEvidenceStore(state => state.revealEvidence);
  const markAsRead = useEvidenceStore(state => state.markAsRead);
  const isSidebarVisible = useSidebarStore(state => state.isVisible);
  const [reading, setReading] = useState(null);
  // True while a report is open for the first time; the page behind it moves
  // on only when that report is closed.
  const [isFirstRead, setIsFirstRead] = useState(false);

  // When the last date is found and its popup is closed, the chart is marked:
  // red borders and ox stamps on the suspects.
  useEffect(() => {
    if (isSidebarVisible && allDatesGuessed && !isPopupOpen && !chartMarked) {
      markChart();
    }
  }, [isSidebarVisible, allDatesGuessed, isPopupOpen, chartMarked, markChart]);

  // Once the player has turned every stamp red, the scene opens and the music
  // stops.
  const allStamped = SUSPECT_IDS.every(id => stamped.includes(id));
  useEffect(() => {
    if (!chartMarked || !allStamped || sceneOpen) return undefined;
    const timer = setTimeout(() => {
      const { musicMuted, toggleMusicMuted } = useAudioStore.getState();
      if (!musicMuted) toggleMusicMuted();
      openScene();
    }, 1000);
    return () => clearTimeout(timer);
  }, [chartMarked, allStamped, sceneOpen, openScene]);

  // Back on the chart after the closing sequence, Beijing hands over every
  // document the player never found.
  const handleDone = () => {
    markFinaleSeen();
    const released = revealAll();
    const fileLine =
      released > 0
        ? `The full file is now open to you: ${released} ${released === 1 ? 'document' : 'documents'} you had not found ${released === 1 ? 'has' : 'have'} been added to your documents, marked unread.`
        : 'You found every document in the file.';
    openPopup('message', `Note from Beijing: The case is closed. ${fileLine}`);
  };

  const isVisible =
    isSidebarVisible && allDatesGuessed && sceneOpen && !finaleSeen;

  // Development shortcut: Escape leaves the scene at once, as if it had been
  // played to the end.
  useEffect(() => {
    if (!import.meta.env.DEV || !isVisible) return undefined;
    const handleKey = event => {
      if (event.key === 'Escape') markFinaleSeen();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isVisible, markFinaleSeen]);

  // Clicking a suspect opens their file at once; the first time, its
  // documents are also added to the player's own.
  const handlePick = id => {
    if (!sent.includes(id)) {
      FILES[id].forEach(({ title }) => {
        revealEvidence(title);
        markAsRead(title);
      });
      receive(id);
    }
    setIsFirstRead(!sent.includes(id));
    setReading(id);
  };

  const caseSolved = sent.includes(KILLER_ID);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="ending"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: 'easeInOut' }}
          className="fixed inset-0 z-[90] bg-red-800 font-newspaper text-black flex items-center justify-center"
        >
          {/* The closing sequence waits for the player to continue. */}
          <AnimatePresence mode="wait">
            {caseSolved && !reading && closing ? (
              <FourPeople key="four" persons={persons} onDone={handleDone} />
            ) : (
              <Suspects
                key="suspects"
                persons={persons}
                sent={sent}
                isFirstRead={isFirstRead}
                onPick={handlePick}
                onContinue={startClosing}
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {reading && (
              <Report
                key={reading}
                id={reading}
                onClose={() => {
                  setReading(null);
                  setIsFirstRead(false);
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EndingScene;
