import { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { motion } from 'framer-motion';
import PositionSummaryCard from './PositionSummaryCard';
import PositionRow from './PositionRow';
import usePersonStore from '../store/usePersonStore';
import Modal from '../components/Modal';
import PersonEvidence from './personEvidence/PersonEvidence';
import { useGameStore } from '../store/useGameStore';
import inkIcon from '../assets/ink.png';
import americanFlagIcon from '../assets/american-flag.png';

const GamePlay = () => {
  const gameStage = useGameStore(state => state.gameStage);
  const persons = usePersonStore(state => state.persons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [isInteractionBlocked, setIsInteractionBlocked] = useState(true);
  const [showUnblockButton, setShowUnblockButton] = useState(false);
  const [showBlockingOverlay, setShowBlockingOverlay] = useState(true);
  const transformRef = useRef(null);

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
    if (isInteractionBlocked) return;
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

          // Show button after zoom completes
          setTimeout(() => {
            setShowUnblockButton(true);
          }, 5000);
        }
      }
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  const handleUnblockClick = () => {
    if (transformRef.current) {
      const { zoomToElement } = transformRef.current;
      zoomToElement('groupleader-004', 1, 2000);
    }

    setShowUnblockButton(false);
    setShowBlockingOverlay(false);

    // Unblock interaction after zoom completes
    setTimeout(() => {
      setIsInteractionBlocked(false);
    }, 2000);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-amber-100 font-newspaper relative">
      {/* Blocking overlay during zoom - positioned below button */}
      {showBlockingOverlay && (
        <div
          className={`absolute inset-0 z-40 pointer-events-auto ${showUnblockButton ? 'cursor-default' : 'cursor-none'}`}
        />
      )}

      {/* Unblock Button - positioned above overlay */}
      {showUnblockButton && (
        <motion.div
          className="absolute inset-0 z-50 flex items-end justify-center pb-2 pointer-events-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <button
            onClick={handleUnblockClick}
            className="p-2 bg-red-500 text-black text-md tracking-wider hover:bg-red-300 transition-colors font-chinese pointer-events-auto"
          >
            开始调查 / Begin Investigation
          </button>
        </motion.div>
      )}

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
          disabled: isInteractionBlocked,
          velocityDisabled: true,
        }}
        wheel={{
          step: 0.01,
          disabled: isInteractionBlocked,
        }}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent wrapperClass="!w-full !h-full">
          <div className="p-8 cursor-grab active:cursor-grabbing w-fit h-fit">
            <div className="relative w-[7500px] max-w-[7500px] text-center">
              {/* Header */}
              <div id="header" className="w-fit mx-auto px-20 py-2">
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
                        />
                        {leader.id === 'groupleader-004' && (
                          <div className="absolute top-0 left-full ml-4 z-50 w-20">
                            <div>
                              <button
                                className="overflow-hidden"
                                onClick={() =>
                                  handlePersonClick({ id: 'start' })
                                }
                              >
                                <img
                                  src={inkIcon}
                                  alt="Evidence"
                                  className="w-20 object-cover"
                                />
                              </button>
                            </div>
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

      {/* Position Layout Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <PersonEvidence
          person={selectedPerson}
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default GamePlay;
