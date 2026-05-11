import { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { motion, AnimatePresence } from 'framer-motion';
import PositionSummaryCard from './PositionSummaryCard';
import PositionRow from './PositionRow';
import usePersonStore from '../store/usePersonStore';
import Modal from '../components/Modal';
import PersonEvidence from './personEvidence/PersonEvidence';
import { useGameStore } from '../store/useGameStore';
import americanFlagIcon from '../assets/american-flag.png';
import NewTip from './NewTip';
import useNotificationStore from '../store/useNotificationStore';
import useSidebarStore from '../store/useSidebarStore';

const GamePlay = () => {
  const gameStage = useGameStore(state => state.gameStage);
  const persons = usePersonStore(state => state.persons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [disabled, setDisabled] = useState(true);
  const [isPaperExpanded, setIsPaperExpanded] = useState(false);
  const [showPaper, setShowPaper] = useState(false);
  const transformRef = useRef(null);
  const { notify } = useNotificationStore();
  const { setIsVisible: setSidebarVisible } = useSidebarStore();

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

  const handlePersonClick = person => {
    if (disabled) return;
    setSelectedPerson(person);
    setIsModalOpen(true);
  };

  useEffect(() => {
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
  }, []);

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
      zoomToElement('groupleader-004', 1, 2000);
    }

    setTimeout(() => {
      notify("Task 1. Verify victim's birth year and joining date.", 5000);
    }, 3000);
    setTimeout(() => {
      setSidebarVisible(true);
      setDisabled(false);
    }, 5000);
  };

  return (
    <motion.div
      className="h-screen w-screen bg-amber-200 overflow-hidden font-newspaper relative p-2 pr-[500px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 5, ease: 'easeInOut' }}
    >
      <TransformWrapper
        ref={transformRef}
        initialScale={0.3}
        minScale={0.3}
        maxScale={2}
        centerOnInit={true}
        centerZoomedOut={true}
        limitToBounds={true}
        alignmentAnimation={{ disabled: true }}
        panning={{
          velocityDisabled: true,
        }}
        wheel={{
          step: 0.01,
        }}
        doubleClick={{ disabled: true }}
        disabled={disabled}
        disablePadding={true}
      >
        <TransformComponent wrapperClass="!w-full !h-full border-hand-drawn bg-amber-100">
          <div className="p-8 cursor-grab active:cursor-grabbing w-fit h-fit">
            <div className="relative w-[7500px] max-w-[7500px] text-center">
              {/* Header */}
              <div id="header" className="w-fit mx-auto px-20 py-2 relative">
                {/* Left side - Chinese */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16">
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
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16">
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
                    onClick={() => handlePersonClick(president)}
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
                <div className="grid grid-cols-4 gap-[300px]">
                  {elders.map(elder => {
                    return (
                      <PositionSummaryCard
                        key={elder.id}
                        person={elder}
                        onClick={() => handlePersonClick(elder)}
                        disabled={disabled}
                      />
                    );
                  })}
                </div>
              </PositionRow>

              {/* Deacons Row */}
              <PositionRow title="执事" titleEn="Deacon">
                <div className="grid grid-cols-5 gap-[300px]">
                  {deacons.map(deacon => {
                    return (
                      <PositionSummaryCard
                        key={deacon.id}
                        person={deacon}
                        onClick={() => handlePersonClick(deacon)}
                        disabled={disabled}
                      />
                    );
                  })}
                </div>
              </PositionRow>

              {/* Small Group Leaders Row */}
              <PositionRow title="组长" titleEn="Group Leader">
                <div className="grid grid-cols-10 gap-[250px]">
                  {smallGroupLeaders.map(leader => {
                    return (
                      <div key={leader.id} className="relative">
                        <PositionSummaryCard
                          id={leader.id}
                          person={leader}
                          onClick={() => handlePersonClick(leader)}
                          disabled={disabled}
                        />
                        {leader.id === 'groupleader-004' && (
                          <div className="absolute top-0 left-full ml-4 z-50 w-20">
                            <button
                              className="mt-2"
                              onClick={() =>
                                handlePersonClick({ id: 'america' })
                              }
                            >
                              <img
                                src={americanFlagIcon}
                                alt="Flag"
                                className="w-20 object-cover"
                              />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </PositionRow>

              {/* Volunteers Section */}
              {gameStage !== 'game' && (
                <PositionRow title="义工" titleEn="Volunteer" small>
                  <div className="grid grid-cols-12 gap-12 p-4">
                    {volunteers.map(volunteer => {
                      return (
                        <PositionSummaryCard
                          key={volunteer.id}
                          person={volunteer}
                          onClick={() => handlePersonClick(volunteer)}
                          disabled={disabled}
                        />
                      );
                    })}
                  </div>
                </PositionRow>
              )}

              {/* Congregation Section */}
              {gameStage !== 'game' && (
                <PositionRow title="会众" titleEn="Congregation" small>
                  <div className="flex gap-10 p-4">
                    {congregation.map(member => {
                      return (
                        <PositionSummaryCard
                          key={member.id}
                          person={member}
                          onClick={() => handlePersonClick(member)}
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

      {/* Position Layout Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <PersonEvidence
          person={selectedPerson}
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>
    </motion.div>
  );
};

export default GamePlay;
