import { tallied, tally, track } from '../analytics';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import usePersonStore from '../store/usePersonStore';
import { useCaseStore } from '../store/useCaseStore';
import { usePopupStore } from '../store/usePopupStore';
import { useEvidenceStore } from '../store/useEvidenceStore';
import { useAudioStore } from '../store/useAudioStore';
import useSidebarStore from '../store/useSidebarStore';
import discordLogo from '../assets/images/Discord-Logo-Blurple.svg';
import { FOUR } from '../constants/reports';
import FullTimeline from '../components/FullTimeline';
import { useFinalScreenStore } from '../store/useFinalScreenStore';
import { resetGame } from '../utils/resetGame';
import { useT } from '../i18n/strings';
import { useLocaleStore } from '../store/useLocaleStore';

// The ending. Once every join date is found the chart is marked and the
// player accuses one of the four Ox members by clicking a stamp (see GamePlay
// and PositionSummaryCard). When the killer is accused with proof a second
// letter arrives, and after it the last puzzle is set here: put the four
// characters of 牛鬼蛇神 on four people. Solved, the closing sequence plays
// full screen in the style of the opening: the four people appear, their
// characters close up, and the church's name is shown. Then the player
// returns to the chart.

// The closing sequence. Steps: 0 empty, 1-4 one more person each, 5 hold,
// 6 the phrase alone, 7 the church's name, 8 the way out.
const STEP_TIMES_MS = [0, 1500, 4000, 6500, 9000, 11500, 14300, 17800, 21500];
const LAST_STEP = STEP_TIMES_MS.length - 1;

const brushClass =
  'font-chinese-handwritten leading-none text-red-500 select-none';
const linkClass = 'px-2 text-black text-sm hover:bg-gray-200 transition-colors';
// The last screen's choices: small underlined words on the red.
const choiceClass =
  'text-black text-base underline underline-offset-4 decoration-1 px-1 hover:bg-amber-300 transition-colors';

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

function FourPeople({ persons, onDone, onTimeline, startAtEnd }) {
  const t = useT();
  // Opened again from Settings, the sequence starts at its last screen.
  const [step, setStep] = useState(startAtEnd ? LAST_STEP : 0);
  // Start Over asks once before it erases the save.
  const [confirmingRestart, setConfirmingRestart] = useState(false);

  useEffect(() => {
    if (step >= LAST_STEP) {
      useCaseStore.getState().markFinaleReached();
      return undefined;
    }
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
          {t('ending.title')}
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
        className={`mt-24 flex flex-col items-center gap-4 ${atEnd ? '' : 'pointer-events-none'}`}
      >
        <button type="button" onClick={onTimeline} className={choiceClass}>
          {t('ending.fullTimeline')}
        </button>
        <button type="button" onClick={onDone} className={choiceClass}>
          {t('ending.returnToArchive')}
        </button>
        {confirmingRestart ? (
          <p className="text-base">
            {t('ending.erase')}{' '}
            <button
              type="button"
              onClick={() => {
                track('game_restarted', { from: 'ending' });
                resetGame();
              }}
              className={linkClass}
            >
              {t('ending.yes')}
            </button>
            <button
              type="button"
              onClick={() => setConfirmingRestart(false)}
              className={linkClass}
            >
              {t('ending.no')}
            </button>
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingRestart(true)}
            className={choiceClass}
          >
            {t('ending.startOver')}
          </button>
        )}
        <a
          href="https://discord.gg/mQTVCgmABg"
          target="_blank"
          rel="noreferrer"
          onClick={e => e.stopPropagation()}
          className="mt-8 opacity-70 hover:opacity-100 transition-opacity"
        >
          <img src={discordLogo} alt="Discord" className="h-4" />
        </a>
      </motion.div>
    </motion.div>
  );
}

function EndingScene() {
  const t = useT();
  const locale = useLocaleStore(state => state.locale);
  const persons = usePersonStore(state => state.persons);
  const allDatesGuessed = usePersonStore(state =>
    Object.values(state.persons).every(person => person.guessedDate)
  );
  const { chartMarked, letterRead, placed, picked, sceneOpen } = useCaseStore();
  const finaleSeen = useCaseStore(state => state.finaleSeen);
  const pick = useCaseStore(state => state.pick);
  const keepRight = useCaseStore(state => state.keepRight);
  // Shown after a wrong answer, until the player picks a character again.
  const [isWrong, setIsWrong] = useState(false);
  // The full timeline, opened from the end of the closing sequence.
  const [showTimeline, setShowTimeline] = useState(false);
  const openTimeline = () => {
    setShowTimeline(true);
    track('timeline_opened', { from: 'ending' });
  };
  const openScene = useCaseStore(state => state.openScene);
  const markFinaleSeen = useCaseStore(state => state.markFinaleSeen);
  const finaleReached = useCaseStore(state => state.finaleReached);
  const openPopup = usePopupStore(state => state.openPopup);
  const isSidebarVisible = useSidebarStore(state => state.isVisible);

  // The last puzzle: put the four characters of 牛鬼蛇神 on four people.
  // When all four are placed they are checked together. Right, and the
  // closing sequence starts and the music stops; wrong, and the wrong ones
  // come back.
  const isNaming = chartMarked && letterRead && !sceneOpen;
  const allPlaced = FOUR.every(({ char }) => placed[char]);
  useEffect(() => {
    if (!isNaming || !allPlaced) return undefined;
    const isRight = FOUR.every(({ id, char }) => placed[char] === id);
    const timer = setTimeout(() => {
      if (isRight) {
        useAudioStore.getState().stopBGM();
        track('tray_solved', {
          failed_attempts_this_visit: tallied('tray_wrong'),
        });
        openScene();
      } else {
        tally('tray_wrong');
        const { persons } = usePersonStore.getState();
        track(
          'tray_attempt_wrong',
          Object.fromEntries(
            FOUR.map(({ char, gloss }) => [
              gloss.split(',')[0].toLowerCase(),
              persons[placed[char]]?.nameEn,
            ])
          )
        );
        keepRight(Object.fromEntries(FOUR.map(({ id, char }) => [char, id])));
        setIsWrong(true);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [isNaming, allPlaced, placed, openScene, keepRight]);

  // Back on the chart after the closing sequence, Beijing hands over every
  // document the player never found.
  const handleDone = () => {
    markFinaleSeen();
    const { unread, unfound } = useEvidenceStore.getState().revealAll();
    track('game_finished', { documents_never_found: unfound });
    const fileLine =
      unread > 0
        ? t(unread === 1 ? 'ending.fileOpen.one' : 'ending.fileOpen.many', {
            count: unread,
          })
        : t('ending.allRead');
    openPopup('message', t('ending.closed', { fileLine }));
  };

  const isActive = isSidebarVisible && allDatesGuessed;
  const isClosing = isActive && sceneOpen && !finaleSeen;
  // The last screen, opened again from Settings after the game is finished.
  const isReopened = useFinalScreenStore(state => state.isOpen) && finaleSeen;
  const closeReopened = () => {
    useFinalScreenStore.getState().setOpen(false);
    setShowTimeline(false);
  };
  const showFinal = isClosing || isReopened;
  const onFinalDone = isReopened ? closeReopened : handleDone;

  // Development shortcut: Escape leaves the closing sequence at once, as if
  // it had been played to the end.
  useEffect(() => {
    if (!import.meta.env.DEV || !isClosing) return undefined;
    const handleKey = event => {
      if (event.key === 'Escape') markFinaleSeen();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isClosing, markFinaleSeen]);

  return (
    <>
      {/* The last puzzle's tray, at the foot of the chart. */}
      <AnimatePresence>
        {isActive && isNaming && (
          <motion.div
            key="tray"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed left-[40px] right-[var(--panel-w)] bottom-5 z-[55] flex justify-center pointer-events-none font-newspaper"
          >
            <div className="pointer-events-auto flex flex-col items-center gap-1 bg-amber-100 border-hand-drawn px-5 py-2">
              <div className="flex gap-2">
                {FOUR.map(({ char, gloss }) => (
                  <button
                    key={char}
                    type="button"
                    disabled={Boolean(placed[char])}
                    onClick={() => {
                      setIsWrong(false);
                      pick(char);
                    }}
                    aria-label={t('tray.pickUp', { char })}
                    className={`group relative w-12 h-12 font-chinese-handwritten text-4xl leading-none text-red-700 transition-all disabled:opacity-15 disabled:cursor-default ${
                      picked === char
                        ? 'bg-red-700 text-amber-100 scale-110'
                        : 'hover:bg-red-700/10'
                    }`}
                  >
                    {char}
                    {locale !== 'zh-TW' && (
                      <span className="absolute left-1/2 -top-9 -translate-x-1/2 px-2 py-1 rounded bg-black text-amber-100 font-newspaper text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {gloss}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-black">
                {isWrong
                  ? t('tray.wrong')
                  : picked
                    ? t('tray.clickPerson')
                    : t('tray.prompt')}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* initial={false}: reloaded into the closing screen, it is shown as it
          was, without fading in again. The key starts it afresh when it is
          opened from Settings, so it is shown at once there too, and closes
          at once. */}
      <AnimatePresence
        key={isReopened ? 'reopened' : 'closing'}
        initial={false}
      >
        {showFinal && (
          <motion.div
            key="closing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            className="fixed inset-0 z-[90] bg-red-800 font-newspaper text-black flex items-center justify-center"
          >
            <FourPeople
              persons={persons}
              onDone={onFinalDone}
              onTimeline={openTimeline}
              startAtEnd={isReopened || finaleReached}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showFinal && showTimeline && (
          <FullTimeline
            key="timeline"
            onBack={() => setShowTimeline(false)}
            onDone={onFinalDone}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default EndingScene;
