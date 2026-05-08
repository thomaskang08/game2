import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';

function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(true);
  const gameStage = useGameStore(state => state.gameStage);

  if (gameStage === 'game') {
    return null;
  }

  return (
    <motion.div
      initial={false}
      animate={{ width: isExpanded ? 320 : 10 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`${isExpanded ? 'bg-white' : 'bg-amber-100'} h-screen border-l border-gray-200 flex flex-col relative flex-shrink-0`}
    >
      {/* Toggle button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-12 bg-white border border-gray-200 rounded-l flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
        aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        <span className="text-gray-600 text-sm">{isExpanded ? '›' : '‹'}</span>
      </button>

      {/* Sidebar content */}
      {isExpanded && (
        <div className="flex-1 overflow-y-auto p-4">
          {/* Content will go here */}
        </div>
      )}
    </motion.div>
  );
}

export default Sidebar;
