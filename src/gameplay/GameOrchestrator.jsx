import GamePlay from './GamePlay';
import NotificationContainer from '../components/Notification';
import Sidebar from '../components/Sidebar';
import ZodiacColumn from '../components/ZodiacColumn';
import usePersonStore from '../store/usePersonStore';
import { useGameStore } from '../store/useGameStore';
import useSidebarStore from '../store/useSidebarStore';
import useNotificationStore from '../store/useNotificationStore';
import { useSceneStore } from '../store/useSceneStore';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { useState } from 'react';
import discordLogo from '../assets/Discord-Logo-Blurple.svg';
import { useEvidenceStore } from '../store/useEvidenceStore';

function GameOrchestrator() {
  const resetEvidences = useEvidenceStore(state => state.resetEvidences);
  const resetStore = usePersonStore(state => state.resetStore);
  const resetSceneStore = useSceneStore(state => state.resetStore);
  const setGameStage = useGameStore(state => state.setGameStage);
  const setIsVisible = useSidebarStore(state => state.setIsVisible);
  const resetNotifications = useNotificationStore(
    state => state.resetNotifications
  );
  const allDatesGuessed = usePersonStore(state =>
    Object.values(state.persons).every(person => person.guessedDate)
  );
  const [showSuccess, setShowSuccess] = useState(true);

  const handleResetGame = () => {
    setGameStage('intro');
    setIsVisible(false);
    resetEvidences();
    resetStore();
    resetSceneStore();
    resetNotifications();
    window.location.reload();
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <GamePlay />
      <NotificationContainer />
      <ZodiacColumn />
      <Sidebar />

      <AnimatePresence>
        {allDatesGuessed && showSuccess && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-0 right-0 -translate-y-1/2 z-50 mx-auto w-[50vw] max-h-[80vh] flex flex-col bg-amber-100"
            >
              <div className="sticky top-0 py-1 w-full bg-amber-200 flex items-center font-newspaper z-10">
                <button
                  onClick={() => setShowSuccess(false)}
                  className="hover:bg-amber-400 rounded transition-colors mx-1"
                >
                  <XIcon size={20} />
                </button>
                <p className="text-xl font-bold text-center mx-auto">
                  All dates guessed correctly!
                </p>
              </div>
              <div className="text-sm flex-1 min-h-0 overflow-y-auto flex flex-col gap-4 justify-center p-8">
                <p className="font-newspaper text-gray-800">
                  All joining dates have been verified. Feel free to continue exploring the evidence to uncover additional details, such as motivations, personal histories, and the stories behind each person’s actions.
                </p>
                <p className="font-newspaper text-gray-800">
                  Join Discord to share your thoughts, discuss your findings, and provide feedback.
                </p>
              </div>
              <div className="flex justify-end items-center px-8 py-4">
                <a
                  href="https://discord.gg/mQTVCgmABg"
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit px-4 py-2 text-sm font-semibold rounded transition-colors border border-black"
                >
                  <img src={discordLogo} alt="Discord logo" className="h-4" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GameOrchestrator;
