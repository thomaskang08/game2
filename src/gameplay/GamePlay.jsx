import { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent, useControls } from 'react-zoom-pan-pinch';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut } from 'lucide-react';
import PositionSummaryCard from './PositionSummaryCard';
import PositionRow from './PositionRow';
import usePersonStore from '../store/usePersonStore';
import { useGameStore } from '../store/useGameStore';
import NewTip from './NewTip';
import useSidebarStore from '../store/useSidebarStore';
import { useZodiacStore } from '../store/useZodiacStore';
import { useAudioStore } from '../store/useAudioStore';
import { usePopupStore } from '../store/usePopupStore';
const Controls = () => {
  const { zoomIn, zoomOut, resetTransform } = useControls();

  return (
    <div className="flex gap-2 text-4xl font-mono">
      <button className="w-10 h-10 rounded bg-white/50 border-hand-drawn" onClick={() => zoomIn()}>
        <ZoomIn className="w-5 h-5 mx-auto opacity-50" />
      </button>
      <button className="w-10 h-10 rounded bg-white/50 border-hand-drawn" onClick={() => zoomOut()}>
        <ZoomOut className="w-5 h-5 mx-auto opacity-50" />
      </button>

    </div>
  );
};

const GamePlay = () => {
  const { gameStage, setGameStage } = useGameStore();
  const playBGM = useAudioStore(state => state.playBGM);
  const persons = usePersonStore(state => state.persons);
  const [disabled, setDisabled] = useState(gameStage === 'intro');
  const [isPaperExpanded, setIsPaperExpanded] = useState(false);
  const [showPaper, setShowPaper] = useState(false);
  const transformRef = useRef(null);
  const { setIsVisible: setSidebarVisible } = useSidebarStore();
  const { setVisible: setZodiacVisible } = useZodiacStore();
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

  const handlePaperClick = () => {
    setIsPaperExpanded(true);
  };

  const handlePaperClose = () => {
    setIsPaperExpanded(false);
  };

  const handleTipButtonClick = () => {
    setShowPaper(false);

    if (transformRef.current) {
      const { zoomToElement } = transformRef.current;
      zoomToElement('groupleader-003', 1, 2000);
    }

    setTimeout(() => {
      openPopup(
        'message',
        `The lead has been assessed as credible and merits further investigation. Follow up on the lead by determining the joining dates of all members through available records. Use any identifying information you can find, including names, addresses, phone numbers, and other relevant clues, to locate matching records.
`
      );
    }, 5000);
    setTimeout(() => {
      setGameStage('1');
      setSidebarVisible(true);
      setZodiacVisible(true);
      setDisabled(false);
      playBGM();
    }, 3000);
  };

  return (
    <motion.div
      className="h-screen w-screen bg-amber-200 overflow-hidden font-newspaper relative p-2 pr-[600px] pl-[40px]"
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
        <TransformComponent wrapperClass="!w-full !h-full border-hand-drawn bg-amber-100">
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

              {/* Congregation Section */}
              {gameStage === '4' && (
                <PositionRow title="会众" titleEn="Congregation" small>
                  <div className="flex gap-10 p-4">
                    {congregation.map(member => {
                      return (
                        <PositionSummaryCard
                          key={member.id}
                          person={member}
                          disabled={disabled}
                        />
                      );
                    })}
                  </div>
                </PositionRow>
              )}
            </div>
          </div>
        </TransformComponent>
        <div className="absolute bottom-4 left-12 flex flex-col gap-2 z-50">
          <Controls />
        </div>
      </TransformWrapper>

      <AnimatePresence>
        {showPaper && (
          <NewTip
            isExpanded={isPaperExpanded}
            onExpand={handlePaperClick}
            onClose={handlePaperClose}
            onButtonClick={handleTipButtonClick}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GamePlay;
