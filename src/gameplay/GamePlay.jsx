import { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import PositionSummaryCard from './PositionSummaryCard';
import usePersonStore from '../store/usePersonStore';
import Modal from '../components/Modal';
import PersonEvidence from './personEvidence/PersonEvidence';
import { useGameStore } from '../store/useGameStore';

const GamePlay = () => {
  const gameStage = useGameStore(state => state.gameStage);
  const persons = usePersonStore(state => state.persons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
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

  useEffect(() => {
    const timer = setTimeout(() => {
      if (transformRef.current) {
        const element = document.getElementById('groupleader-004');
        if (element) {
          const { zoomToElement } = transformRef.current;
          zoomToElement('groupleader-004', 1.2, 500);
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-amber-100 font-newspaper relative">
      <TransformWrapper
        ref={transformRef}
        initialScale={0.7}
        minScale={0.5}
        maxScale={2}
        centerOnInit={false}
        centerZoomedOut={true}
        limitToBounds={true}
        alignmentAnimation={{ disabled: true }}
        panning={{
          disabled: false,
          velocityDisabled: true,
        }}
        wheel={{
          step: 0.01,
        }}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent wrapperClass="!w-full !h-full">
          <div className="p-8 cursor-grab active:cursor-grabbing w-fit h-fit">
            <div className="relative w-[5000px] max-w-[5000px]">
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
              <div className="flex items-center gap-4 mb-4">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-lg font-bold text-black">牧师</div>
                  <div className="text-sm text-black opacity-75">Pastor</div>
                </div>
                <div className="flex-1 flex justify-center">
                  <PositionSummaryCard
                    key={president.id}
                    person={president}
                    onClick={() => {
                      setSelectedPerson(president);
                      setIsModalOpen(true);
                    }}
                  />
                </div>
              </div>

              {/* Elders Row */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-lg font-bold text-black">长老</div>
                  <div className="text-sm text-black opacity-75">Elder</div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="grid grid-cols-4 gap-8">
                    {elders.map(elder => {
                      return (
                        <PositionSummaryCard
                          key={elder.id}
                          person={elder}
                          onClick={() => {
                            setSelectedPerson(elder);
                            setIsModalOpen(true);
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Deacons Row */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-lg font-bold text-black">执事</div>
                  <div className="text-sm text-black opacity-75">Deacon</div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="grid grid-cols-5 gap-12">
                    {deacons.map(deacon => {
                      return (
                        <PositionSummaryCard
                          key={deacon.id}
                          person={deacon}
                          onClick={() => {
                            setSelectedPerson(deacon);
                            setIsModalOpen(true);
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Small Group Leaders Row */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-32 flex-shrink-0 text-right">
                  <div className="text-lg font-bold text-black">组长</div>
                  <div className="text-sm text-black opacity-75">
                    Group Leader
                  </div>
                </div>
                <div className="flex-1 flex justify-center ml-4">
                  <div className="grid grid-cols-10 gap-12">
                    {smallGroupLeaders.map(leader => {
                      return (
                        <PositionSummaryCard
                          id={leader.id}
                          key={leader.id}
                          person={leader}
                          onClick={() => {
                            setSelectedPerson(leader);
                            setIsModalOpen(true);
                          }}
                        />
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
                            onClick={() => {
                              setSelectedPerson(volunteer);
                              setIsModalOpen(true);
                            }}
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
                            onClick={() => {
                              setSelectedPerson(member);
                              setIsModalOpen(true);
                            }}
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
