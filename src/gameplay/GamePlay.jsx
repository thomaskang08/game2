import { useState } from 'react';
import PositionSummaryCard from './PositionSummaryCard';
import usePersonStore from '../store/usePersonStore';
import Modal from '../components/Modal';
import PersonEvidence from './personEvidence/PersonEvidence';

const GamePlay = () => {
  const persons = usePersonStore(state => state.persons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);

  const president = persons['president-001'];
  const vicePresidents = Object.values(persons).filter(p =>
    p.id.startsWith('vp-')
  );
  const positionsRow1 = Object.values(persons).filter(
    p => p.id.startsWith('admin-') && parseInt(p.id.split('-')[1]) <= 10
  );
  const positionsRow2 = Object.values(persons).filter(
    p => p.id.startsWith('admin-') && parseInt(p.id.split('-')[1]) > 10
  );

  return (
    <div className="min-h-screen bg-amber-100 p-4 font-newspaper ">
      <div className="max-w-[1400px] mx-auto relative">
        {/* Header */}
        <div className="bg-amber-100 text-center mb-2 py-4">
          <h1 className="text-black text-3xl mb-2 tracking-wider font-chinese">
            北 京 永 兴 家 庭 教 会
          </h1>
          <h2 className="text-black text-2xl tracking-widest">
            BEIJING ETERNAL JOY HOME CHURCH
          </h2>
        </div>

        {/* President Section */}
        <div className="w-64 mb-6 mx-auto">
          <PositionSummaryCard
            key={president.id}
            title={president.title}
            titleEn={president.titleEn}
            name={president.name}
            details={[president.details]}
            variant="default"
            isLocked={president.isLocked}
            onClick={() => {
              setSelectedPerson(president);
              setIsModalOpen(true);
            }}
          />
        </div>

        {/* Vice Presidents Row */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          {vicePresidents.map(vp => (
            <PositionSummaryCard
              key={vp.id}
              title={vp.title}
              titleEn={vp.titleEn}
              name={vp.name}
              details={[vp.details]}
              variant="default"
              isLocked={vp.isLocked}
              onClick={() => {
                setSelectedPerson(vp);
                setIsModalOpen(true);
              }}
            />
          ))}
        </div>

        {/* Divider */}
        <div className="text-center text-amber-100 text-sm mb-4 opacity-75">
          各司其职 统筹协调 ——— 各·管、学·展 ——— 使命：精湛
        </div>

        {/* Administrative Positions Row 1 */}
        <div className="grid grid-cols-10 gap-2 mb-4">
          {positionsRow1.map(pos => (
            <PositionSummaryCard
              key={pos.id}
              title={pos.title}
              titleEn={pos.titleEn}
              name={pos.name}
              details={[pos.details]}
              variant="default"
              isLocked={pos.isLocked}
              onClick={() => {
                setSelectedPerson(pos);
                setIsModalOpen(true);
              }}
            />
          ))}
        </div>

        {/* Administrative Positions Row 2 */}
        <div className="grid grid-cols-10 gap-2 mb-4">
          {positionsRow2.map(pos => (
            <PositionSummaryCard
              key={pos.id}
              title={pos.title}
              titleEn={pos.titleEn}
              name={pos.name}
              details={[pos.details]}
              variant="default"
              isLocked={pos.isLocked}
              onClick={() => {
                setSelectedPerson(pos);
                setIsModalOpen(true);
              }}
            />
          ))}
        </div>
      </div>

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
