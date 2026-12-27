import { track } from '../analytics';
import { useState, useEffect, useRef } from 'react';
import {
  TransformWrapper,
  TransformComponent,
  useControls,
} from 'react-zoom-pan-pinch';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut } from 'lucide-react';
import PositionSummaryCard from './PositionSummaryCard';
import PositionRow from './PositionRow';
import usePersonStore from '../store/usePersonStore';
import { useGameStore } from '../store/useGameStore';
import NewTip from './NewTip';
import useSidebarStore from '../store/useSidebarStore';
import { useAudioStore } from '../store/useAudioStore';
import { usePopupStore } from '../store/usePopupStore';
import { useCaseStore } from '../store/useCaseStore';
import { useEvidenceStore } from '../store/useEvidenceStore';
import { useChartFocusStore } from '../store/useChartFocusStore';
import {
  ACCUSE_NOTE,
  ACCUSE_NOTE_TITLE,
  SECOND_LETTER_TITLE,
  SECOND_LETTER,
  SECOND_LETTER_ENGLISH_HINTED,
} from '../constants/reports';
import { BEIJING_NOTE } from '../constants/main';
import { useLocaleStore } from '../store/useLocaleStore';
import { localizeEvidence } from '../i18n/localize';
import { useHintAvailableTracking } from '../utils/useHintAvailableTracking';
const Controls = () => {
  const { zoomIn, zoomOut, resetTransform } = useControls();

  return (
    <div className="flex gap-2 text-4xl font-mono">
      <button
        className="w-10 h-10 rounded bg-white/50 border-hand-drawn"
        onClick={() => zoomIn()}
      >
        <ZoomIn className="w-5 h-5 mx-auto opacity-50" />
      </button>
      <button
        className="w-10 h-10 rounded bg-white/50 border-hand-drawn"
        onClick={() => zoomOut()}
      >
        <ZoomOut className="w-5 h-5 mx-auto opacity-50" />
      </button>
    </div>
  );
};

const GamePlay = () => {
  const { gameStage, setGameStage } = useGameStore();
  const playBGM = useAudioStore(state => state.playBGM);
  const persons = usePersonStore(state => state.persons);
  useHintAvailableTracking(gameStage !== 'intro');
  const [disabled, setDisabled] = useState(gameStage === 'intro');
  const [isPaperExpanded, setIsPaperExpanded] = useState(false);
  const [showPaper, setShowPaper] = useState(false);
  const transformRef = useRef(null);
  const { setIsVisible: setSidebarVisible } = useSidebarStore();
  const { openPopup } = usePopupStore();

  const president = { id: 'pastor-001', ...persons['pastor-001'] };
  const elders = Object.entries(persons)
    .filter(([id]) => id.startsWith('elder-'))
    .map(([id, person]) => ({ id, ...person }));
  const deacons = Object.entries(persons)
    .filter(([id]) => id.startsWith('deacon-'))
    .map(([id, person]) => ({ id, ...person }));
  const smallGroupLeaders = Object.entries(persons)
    .filter(([id]) => id.startsWith('groupleader-'))
    .map(([id, person]) => ({ id, ...person }));
  const volunteers = Object.entries(persons)
    .filter(([id]) => id.startsWith('volunteer-'))
    .map(([id, person]) => ({ id, ...person }));

  const congregation = Object.entries(persons)
    .filter(([id]) => id.startsWith('congregation-'))
    .map(([id, person]) => ({ id, ...person }));

  useEffect(() => {
    if (gameStage !== 'intro' || !gameStage) {
      return;
    }
    const timer = setTimeout(() => {
      if (transformRef.current) {
        const element = document.getElementById('header');
        if (element) {
          const { zoomToElement } = transformRef.current;
          zoomToElement('header', 0, 5000);

          // Slide paper in after zoom completes
          setTimeout(() => {
            setShowPaper(true);
          }, 5000);
        }
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [gameStage]);

  // A member picked in the notebook is brought into view: zoomed so the whole
  // card fits in the part of the chart the open notebook does not cover, and
  // centred there.
  useEffect(
    () =>
      useChartFocusStore.subscribe(({ request }) => {
        const zoom = transformRef.current;
        const wrapper = zoom?.instance.wrapperComponent;
        const card = request
          ? document.querySelector(`[data-person-id="${request.personId}"]`)
          : null;
        if (!wrapper || !card) return;
        const { positionX, positionY, scale } = zoom.instance.state;
        const frame = wrapper.getBoundingClientRect();
        const box = card.getBoundingClientRect();
        // The card's place and size on the unscaled chart.
        const left = (box.left - frame.left - positionX) / scale;
        const top = (box.top - frame.top - positionY) / scale;
        const width = box.width / scale;
        const height = box.height / scale;
        const notebook = document.querySelector('[data-notebook-page]');
        const visibleHeight = notebook
          ? Math.max(notebook.getBoundingClientRect().top - frame.top, 200)
          : frame.height;
        const margin = 24;
        const newScale = Math.min(
          1,
          Math.max(
            0.2,
            Math.min(
              (visibleHeight - margin * 2) / height,
              (frame.width - margin * 2) / width
            )
          )
        );
        zoom.setTransform(
          frame.width / 2 - (left + width / 2) * newScale,
          visibleHeight / 2 - (top + height / 2) * newScale,
          newScale,
          800,
          'easeOut'
        );
      }),
    []
  );

  // A saved game skips the first letter, where the music normally starts, and
  // browsers allow no sound before a click: so it starts on the first one.
  // Once the closing sequence has begun the music stays off.
  useEffect(() => {
    if (useGameStore.getState().gameStage === 'intro') return undefined;
    const startMusic = () => {
      if (!useCaseStore.getState().sceneOpen) playBGM();
    };
    window.addEventListener('click', startMusic, { once: true });
    return () => window.removeEventListener('click', startMusic);
  }, [playBGM]);

  // The ending. When the last date is found and its popup is closed, the
  // chart is marked (red borders and ox stamps on the four Ox members), the
  // view pulls back to the whole chart, and Beijing asks for an accusation. Once
  // the killer has been accused with proof, a second letter slides in the
  // way the first did, and its ">" opens the last puzzle.
  const chartMarked = useCaseStore(state => state.chartMarked);
  const accused = useCaseStore(state => state.accused);
  const letterRead = useCaseStore(state => state.letterRead);
  const markChart = useCaseStore(state => state.markChart);
  const readLetter = useCaseStore(state => state.readLetter);
  const isPopupOpen = usePopupStore(state => state.isOpen);
  const isSidebarVisible = useSidebarStore(state => state.isVisible);
  const allDatesGuessed = Object.values(persons).every(
    person => person.guessedDate
  );
  const [isSecondLetterExpanded, setIsSecondLetterExpanded] = useState(false);
  const showSecondLetter = accused && !letterRead && !isPopupOpen;

  const shouldMarkChart =
    isSidebarVisible && allDatesGuessed && !chartMarked && !isPopupOpen;
  useEffect(() => {
    if (!shouldMarkChart) return;
    markChart();
    // Pull back to the whole chart, so all four stamps are in view on any
    // screen.
    transformRef.current?.resetTransform(1500);
    // After the view has moved and the stamps have landed.
    setTimeout(() => {
      openPopup(
        'message',
        localizeEvidence(
          { title: ACCUSE_NOTE_TITLE, content: ACCUSE_NOTE },
          useLocaleStore.getState().locale
        ).content
      );
      useEvidenceStore.getState().revealEvidence(ACCUSE_NOTE_TITLE);
    }, 2800);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldMarkChart]);

  const handleSecondLetterClick = () => {
    setIsSecondLetterExpanded(false);
    readLetter();
    useEvidenceStore.getState().revealEvidence(SECOND_LETTER_TITLE);
  };

  const handlePaperClick = () => {
    setIsPaperExpanded(true);
  };

  const handlePaperClose = () => {
    setIsPaperExpanded(false);
  };

  // The Note from Beijing, which sets the task. It counts as pending until it
  // is closed, so a restart before then shows it again.
  const showBeijingNote = (afterRestart = false) => {
    useGameStore.getState().setBeijingNotePending(true);
    const { locale } = useLocaleStore.getState();
    const content = localizeEvidence(BEIJING_NOTE, locale).content;
    openPopup('message', content);
    // How long the note stays open tells whether players read it or bounce
    // off it. Shown without closed: they left with it still open.
    track('beijing_note_shown', { after_restart: afterRestart });
    const shownAt = Date.now();
    const stop = usePopupStore.subscribe(state => {
      if (state.isOpen && state.data === content) return;
      stop();
      useGameStore.getState().setBeijingNotePending(false);
      track('beijing_note_closed', {
        seconds: Math.round((Date.now() - shownAt) / 1000),
      });
    });
  };

  // Restarted while the note was still open: it comes back.
  useEffect(() => {
    const { gameStage: stage, beijingNotePending } = useGameStore.getState();
    if (stage === 'intro' || !beijingNotePending) return undefined;
    const timer = setTimeout(() => showBeijingNote(true), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTipButtonClick = () => {
    track('intro_finished');
    // Pending from here, so a restart before it even appears still shows it.
    useGameStore.getState().setBeijingNotePending(true);
    setShowPaper(false);

    if (transformRef.current) {
      const { zoomToElement } = transformRef.current;
      zoomToElement('groupleader-003', 1, 2000);
    }

    setTimeout(showBeijingNote, 5000);
    setTimeout(() => {
      setGameStage('1');
      setSidebarVisible(true);
      setDisabled(false);
      playBGM();
    }, 3000);
  };

  return (
    <motion.div
      className="h-screen w-screen bg-amber-200 overflow-hidden font-newspaper relative p-2 pr-[var(--panel-w)] pl-[40px]"
      initial={{ opacity: gameStage === 'intro' ? 0 : 1 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: gameStage === 'intro' ? 5 : 0,
        ease: 'easeInOut',
      }}
    >
      <TransformWrapper
        ref={transformRef}
        initialScale={0.2}
        minScale={0.2}
        maxScale={1}
        centerOnInit={true}
        centerZoomedOut={true}
        limitToBounds={true}
        alignmentAnimation={{ disabled: true }}
        panning={{
          velocityDisabled: true,
        }}
        wheel={{
          step: 0.001,
        }}
        doubleClick={{ disabled: true }}
        disabled={disabled}
        disablePadding={true}
      >
        {/* touch-none: a drag on the chart pans it, and is not taken by Safari
            on an iPad as a scroll or a swipe to leave full screen. */}
        <TransformComponent wrapperClass="!w-full !h-full border-hand-drawn bg-amber-100 touch-none">
          <div className="p-8 cursor-grab active:cursor-grabbing w-fit h-fit">
            <div className="relative w-[4500px] max-w-[4500px] text-center">
              {/* Header */}
              <div id="header" className="w-fit mx-auto px-20 py-2 relative">
                {/* Left side - Chinese */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12">
                  <div
                    className="text-black text-xl font-chinese"
                    style={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'upright',
                    }}
                  >
                    始于一九八二年六月
                  </div>
                </div>

                {/* Left side - English */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4">
                  <div
                    className="text-black text-md tracking-widest uppercase"
                    style={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'mixed',
                    }}
                  >
                    ESTABLISHED ON 1982 JUNE
                  </div>
                </div>

                {/* Right side - English */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4">
                  <div
                    className="text-black text-md tracking-widest uppercase"
                    style={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'mixed',
                    }}
                  >
                    HUMBLE PRAY OBEY
                  </div>
                </div>

                {/* Right side - Chinese */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12">
                  <div
                    className="text-black text-xl font-chinese"
                    style={{
                      writingMode: 'vertical-rl',
                      textOrientation: 'upright',
                    }}
                  >
                    谦卑 祷告 顺服
                  </div>
                </div>

                <div className="bg-amber-100 mb-10 py-4">
                  <h1 className="text-black text-4xl mb-2 tracking-wider font-chinese">
                    北 京 永 兴 家 庭 教 会
                  </h1>
                  <h2 className="text-black mt-4 text-2xl tracking-widest">
                    BEIJING ETERNAL JOY HOUSE CHURCH
                  </h2>
                </div>

                {/* Pastor Row */}
                <PositionRow className={'mb-[70px]'}>
                  <PositionSummaryCard
                    key={president.id}
                    person={president}
                    disabled={disabled}
                  />
                </PositionRow>
              </div>
              {/* Divider */}
              <div className="text-black text-2xl mb-[100px] opacity-70">
                <div className="font-chinese">
                  同一职位按入会时间排序，由左至右，先入者在左，后入者在右。
                </div>
                <div className="text-md mt-1">
                  Within each position, members are ordered by joining date from
                  left to right, earliest to latest.
                </div>
              </div>
              {/* Elders Row */}
              <PositionRow title="长老" titleEn="Elder">
                <div className="grid grid-cols-2 gap-[300px]">
                  {elders.map(elder => {
                    return (
                      <PositionSummaryCard
                        key={elder.id}
                        person={elder}
                        disabled={disabled}
                      />
                    );
                  })}
                </div>
              </PositionRow>

              {/* Deacons Row */}
              <PositionRow title="执事" titleEn="Deacon">
                <div className="grid grid-cols-3 gap-[300px]">
                  {deacons.map(deacon => {
                    return (
                      <PositionSummaryCard
                        key={deacon.id}
                        person={deacon}
                        disabled={disabled}
                      />
                    );
                  })}
                </div>
              </PositionRow>

              {/* Small Group Leaders Row */}
              <PositionRow title="组长" titleEn="Group Leader">
                <div className="grid grid-cols-4 gap-[250px]">
                  {smallGroupLeaders.map(leader => {
                    return (
                      <div key={leader.id} className="relative">
                        <PositionSummaryCard
                          id={leader.id}
                          person={leader}
                          disabled={disabled}
                        />
                      </div>
                    );
                  })}
                </div>
              </PositionRow>

              {/* Volunteers Section */}
              <PositionRow title="义工" titleEn="Volunteer" small>
                <div className="grid grid-cols-5 gap-[250px] p-4">
                  {volunteers.map(volunteer => {
                    return (
                      <PositionSummaryCard
                        key={volunteer.id}
                        person={volunteer}
                        disabled={disabled}
                      />
                    );
                  })}
                </div>
              </PositionRow>
            </div>
          </div>
        </TransformComponent>
        <div className="absolute bottom-4 left-12 flex flex-col gap-2 z-50">
          {gameStage === '1' && <Controls />}
        </div>
      </TransformWrapper>

      <AnimatePresence>
        {showPaper && (
          <NewTip
            isExpanded={isPaperExpanded}
            onExpand={handlePaperClick}
            onClose={handlePaperClose}
            onButtonClick={handleTipButtonClick}
            chooseLanguage
          />
        )}
        {showSecondLetter && (
          <NewTip
            key="second-letter"
            isExpanded={isSecondLetterExpanded}
            onExpand={() => setIsSecondLetterExpanded(true)}
            onButtonClick={handleSecondLetterClick}
            chinese={SECOND_LETTER}
            english={SECOND_LETTER_ENGLISH_HINTED}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GamePlay;
