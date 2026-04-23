import { useState } from 'react';
import PositionSummaryCard from './PositionSummaryCard';
import usePersonStore from '../store/usePersonStore';
import Modal from '../components/Modal';
import PositionBook from './PositionBook';

const GamePlay = () => {
  const persons = usePersonStore(state => state.persons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);

  const president = persons.find(p => p.id === 'president-001');
  const vicePresidents = persons.filter(p => p.id.startsWith('vp-'));
  const positionsRow1 = persons.filter(
    p => p.id.startsWith('admin-') && parseInt(p.id.split('-')[1]) <= 10
  );
  const positionsRow2 = persons.filter(
    p => p.id.startsWith('admin-') && parseInt(p.id.split('-')[1]) > 10
  );

  return (
    <div className="min-h-screen bg-amber-100 p-4 font-newspaper">
      <div className="max-w-[1400px] mx-auto">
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

        {/* Notice Board */}
        {/* <div className="fixed top-8 right-8 w-64 z-[60]">
          <div className="bg-blue-100 border-4 border-blue-900 p-4 shadow-2xl">
            <div className="flex items-center justify-center mb-3">
              <div className="w-12 h-12 rounded-full bg-blue-800 flex items-center justify-center">
                <div className="text-white text-xs">LOGO</div>
              </div>
            </div>
            <div className="text-center mb-2">
              <div className="text-black font-bold text-sm">
                * 公 告 事 项 *
              </div>
            </div>
            <div className="text-xs text-black space-y-1">
              <div>● 点击 教职员工姓名，即可调查该人物</div>
              <div>● 关键线索：</div>
              <div className="ml-3">1. 调查、职权、背景、作案动机</div>
              <div className="ml-3">2. 搜寻、收集证据</div>
              <div className="ml-3">3. 工具室：查看物品、备注</div>
            </div>
          </div>
        </div> */}
      </div>

      {/* Position Layout Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <PositionBook
          person={selectedPerson}
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default GamePlay;
