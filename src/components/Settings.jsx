import { useEvidenceStore } from '../store/useEvidenceStore';
import usePersonStore from '../store/usePersonStore';
import { useGameStore } from '../store/useGameStore';
import useSidebarStore from '../store/useSidebarStore';
import useNotificationStore from '../store/useNotificationStore';
import { useSceneStore } from '../store/useSceneStore';

function Settings() {
  const resetEvidences = useEvidenceStore(state => state.resetEvidences);
  const resetStore = usePersonStore(state => state.resetStore);
  const revealAllDates = usePersonStore(state => state.revealAllDates);
  const resetSceneStore = useSceneStore(state => state.resetStore);
  const setGameStage = useGameStore(state => state.setGameStage);
  const setIsVisible = useSidebarStore(state => state.setIsVisible);
  const resetNotifications = useNotificationStore(
    state => state.resetNotifications
  );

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
    <div className="p-4">
      <h2 className="text-lg font-medium text-gray-800 mb-4">Settings</h2>

      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Reset Options
          </h3>

          <button
            onClick={resetEvidences}
            className="w-full px-4 py-2 mb-2 bg-amber-100 hover:bg-amber-200 text-gray-800 rounded border border-gray-400 transition-colors"
          >
            Reset Evidence to Initial State
          </button>

          <button
            onClick={resetStore}
            className="w-full px-4 py-2 mb-2 bg-amber-100 hover:bg-amber-200 text-gray-800 rounded border border-gray-400 transition-colors"
          >
            Reset Person Data to Initial State
          </button>

          <button
            onClick={revealAllDates}
            className="w-full px-4 py-2 mb-2 bg-blue-100 hover:bg-blue-200 text-gray-800 rounded border border-blue-400 transition-colors"
          >
            Reveal All Person Dates
          </button>

          <button
            onClick={handleResetGame}
            className="w-full px-4 py-2 bg-red-100 hover:bg-red-200 text-gray-800 rounded border border-red-400 transition-colors font-medium"
          >
            Reset Game Progress & Sidebar State
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
