import { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import PositionSummaryCard from './PositionSummaryCard';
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
        const element = document.getElementById('groupleader-004');
        if (element) {
          const { zoomToElement } = transformRef.current;
          zoomToElement('groupleader-004', 0, 5000);

          // Unblock interactions and remove overlay after zoom completes
          setTimeout(() => {
            setIsInteractionBlocked(false);
            setShowBlockingOverlay(false);
          }, 5000);
        }
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-amber-100 font-newspaper relative">
      {/* Blocking overlay during zoom */}
      {showBlockingOverlay && (
        <div className="absolute inset-0 z-50 pointer-events-auto cursor-none" />
      )}

      <TransformWrapper
        ref={transformRef}
        initialScale={0.7}
        minScale={0.3}
        maxScale={2}
        centerOnInit={false}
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
            <div className="relative w-[7500px] max-w-[7500px]">
              {/* Header */}
              <div className="bg-amber-100 text-left mb-10 py-4 ml-20">
                <h1 className="text-black text-6xl mb-2 tracking-wider font-chinese">
                  北 京 永 兴 家 庭 教 会
                </h1>
                <h2 className="text-black mt-4 text-3xl tracking-widest">
                  BEIJING ETERNAL JOY HOUSE CHURCH
                </h2>
                {/* Divider */}
                <div className="text-left text-black text-2xl mt-10 opacity-70">
                  <div className="font-chinese">
                    同一职位按入会时间排序，由左至右，先入者在左，后入者在右。
                  </div>
                  <div className="text-md mt-1">
                    Within each position, members are ordered by joining date
                    from left to right, earliest to latest.
                  </div>
                </div>
              </div>

              {/* Pastor Row */}
              <div className="flex items-center gap-4 mb-[150px]">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-4xl font-bold text-black">牧师</div>
                  <div className="text-3xl text-black opacity-75">Pastor</div>
                </div>
                <div className="flex-1 flex justify-center">
                  <PositionSummaryCard
                    key={president.id}
                    person={president}
                    onClick={() => handlePersonClick(president)}
                  />
                </div>
              </div>

              {/* Elders Row */}
              <div className="flex items-center gap-4 mb-[150px]">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-4xl font-bold text-black">长老</div>
                  <div className="text-3xl text-black opacity-75">Elder</div>
                </div>
                <div className="flex-1 flex justify-center">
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
                </div>
              </div>

              {/* Deacons Row */}
              <div className="flex items-center gap-4 mb-[150px]">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-4xl font-bold text-black">执事</div>
                  <div className="text-3xl text-black opacity-75">Deacon</div>
                </div>
                <div className="flex-1 flex justify-center">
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
                </div>
              </div>

              {/* Small Group Leaders Row */}
              <div className="flex items-center gap-4 mb-[150px]">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-4xl font-bold text-black">组长</div>
                  <div className="text-3xl text-black opacity-75">
                    Group Leader
                  </div>
                </div>
                <div className="flex-1 flex justify-center ml-[50px]">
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
                </div>
              </div>

              {/* Volunteers Section */}
              {gameStage !== 'game' && (
                <div className="flex gap-4 mb-4">
                  <div className="w-32 flex-shrink-0 text-right flex items-center">
                    <div className="w-full">
                      <div className="text-lg font-bold text-black">义工</div>
                      <div className="text-sm text-black opacity-75">
                        Volunteer
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex justify-center p-4">
                    <div className="grid grid-cols-12 gap-12">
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
                  </div>
                </div>
              )}

              {/* Congregation Section */}
              {gameStage !== 'game' && (
                <div className="flex gap-4 mb-4">
                  <div className="w-32 flex-shrink-0 text-right flex items-center">
                    <div className="w-full">
                      <div className="text-lg font-bold text-black">会众</div>
                      <div className="text-sm text-black opacity-75">
                        Congregation
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex justify-center p-4">
                    <div className="flex gap-10">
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
                  </div>
                </div>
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
