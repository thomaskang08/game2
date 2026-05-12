import { motion } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';
import churchGather from '../assets/church_gather.png';
import { useSceneStore } from '../store/useSceneStore';
import GamePlay from './GamePlay';
import NotificationContainer from '../components/Notification';
import usePersonStore from '../store/usePersonStore';
import Sidebar from '../components/Sidebar';
import { useEvidenceStore } from '../store/useEvidenceStore';

function GameOrchestrator() {
  const { gameStage, setGameStage } = useGameStore();
  const { setStage } = useSceneStore();
  const resetPerson = usePersonStore(state => state.resetStore);
  const resetEvidences = useEvidenceStore(state => state.resetEvidences);

  const handleReset = () => {
    resetPerson();
    resetEvidences();
  };

  if (gameStage === 'game') {
    return (
      <div className="relative w-screen h-screen overflow-hidden">
        <GamePlay />
        <NotificationContainer />
        <button
          onClick={handleReset}
          className="absolute bottom-4 left-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm font-semibold z-50"
        >
          Reset
        </button>
        <Sidebar />
      </div>
    );
  }

  if (gameStage === 'menu') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, delay: 1, ease: 'easeInOut' }}
        className="relative flex items-center justify-center h-screen min-h-screen"
      >
        <div
          className="absolute inset-0 h-full bg-center opacity-50"
          style={{
            backgroundImage: `url(${churchGather})`,
            backgroundSize: 'auto 100%',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div className="z-10 text-center bg-red-900/50 p-8 rounded">
          <h1 className="text-6xl font-bold text-yellow-500 mb-4">
            Beijing New Hope Home Church
          </h1>
          <h2 className="text-5xl font-bold text-yellow-500">
            北京新盼望 - 家庭教会
          </h2>
        </div>
        <button
          onClick={() => {
            setStage('cutscene');
            setGameStage('game');
          }}
          className="fixed z-10 bottom-8 absolute px-8 py-4 border border-yellow-500 text-yellow-500 text-xl font-bold rounded hover:bg-red-800 transition-colors"
        >
          BEGIN / 开始
        </button>
      </motion.div>
    );
  }

  return null;
}

export default GameOrchestrator;
