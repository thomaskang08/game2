import { useState } from 'react';
import { useEvidenceStore } from '../store/useEvidenceStore';
import usePersonStore from '../store/usePersonStore';
import { useGameStore } from '../store/useGameStore';
import useSidebarStore from '../store/useSidebarStore';
import useNotificationStore from '../store/useNotificationStore';
import { useSceneStore } from '../store/useSceneStore';
import { useAudioStore } from '../store/useAudioStore';
import { Volume, VolumeX } from 'lucide-react';
import discordLogo from '../assets/Discord-Logo-Blurple.svg';

function AudioControls() {
  const musicVolume = useAudioStore(state => state.musicVolume);
  const musicMuted = useAudioStore(state => state.musicMuted);
  const sfxVolume = useAudioStore(state => state.sfxVolume);
  const sfxMuted = useAudioStore(state => state.sfxMuted);
  const toggleMusicMuted = useAudioStore(state => state.toggleMusicMuted);
  const setMusicVolume = useAudioStore(state => state.setMusicVolume);
  const toggleSfxMuted = useAudioStore(state => state.toggleSfxMuted);
  const setSfxVolume = useAudioStore(state => state.setSfxVolume);

  return (
    <div className="overflow-x-auto">
      <table className="table-auto w-full text-sm">
        <tbody>
          <tr className="align-middle">
            <td className="w-2 whitespace-nowrap">
              <div className="inline-flex items-center gap-3">
                <button
                  onClick={toggleMusicMuted}
                  className="px-2 hover:bg-amber-200 rounded transition-colors flex items-center"
                  aria-label={musicMuted ? 'Unmute music' : 'Mute music'}
                >
                  {musicMuted ? <VolumeX size={16} /> : <Volume size={16} />}
                </button>
              </div>
            </td>
            <td className="pl-4 align-middle min-w-0 text-left">
              <input
                type="range"
                min={0}
                max={100}
                value={musicVolume}
                onChange={e => setMusicVolume(Number(e.target.value))}
                className="w-full accent-black bg-black/10"
                aria-label="Music volume"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Settings() {
  const [showConfirm, setShowConfirm] = useState(false);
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
    setShowConfirm(true);
  };

  const confirmResetGame = () => {
    setShowConfirm(false);
    setGameStage('intro');
    setIsVisible(false);
    resetEvidences();
    resetStore();
    resetSceneStore();
    resetNotifications();
    window.location.reload();
  };

  const cancelResetGame = () => {
    setShowConfirm(false);
  };

  return (
    <div className="p-4 relative">
      <div className="mb-8">
        <h2 className="text-lg font-medium text-gray-800 mb-4 border-b border-black">Music</h2>
        <AudioControls />
      </div>
      <h2 className="text-lg font-medium text-gray-800 mb-4 border-b border-black">Community</h2>
      <p className="font-newspaper text-gray-800 mb-2 text-xs">
        Join Discord to share your thoughts, discuss your findings, and provide feedback.
      </p>
      <div className="flex items-center mb-8">

        <a
          href="https://discord.gg/mQTVCgmABg"
          target="_blank"
          rel="noreferrer"
          className="w-fit px-4 py-2 text-sm font-semibold rounded transition-colors border-hand-drawn"
        >
          <img src={discordLogo} alt="Discord logo" className="h-4" />
        </a>
      </div>
      <h2 className="text-lg font-medium text-red-500 mb-4 border-b border-red-500">Reset</h2>
      <p className="font-newspaper text-gray-800 mb-2 text-xs">
        Resetting the game will clear all your progress and start you from the beginning.
      </p>
      <div>
        <button
          onClick={handleResetGame}
          className="text-sm w-fit px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded border-hand-drawn transition-colors font-medium"
        >
          Reset All Game Progress
        </button>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded border border-black bg-amber-100 p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Confirm Reset</h3>
            <p className="text-sm text-gray-800 mb-6">
              Resetting the game will clear all your progress and start you from the beginning.
              Are you sure you want to proceed?
            </p>
            <div className="flex flex-wrap gap-3 justify-end">
              <button
                onClick={cancelResetGame}
                className="px-4 py-2 rounded border-hand-drawn text-sm font-medium hover:bg-black/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmResetGame}
                className="px-4 py-2 border-hand-drawn bg-red-500 text-sm font-medium hover:bg-red-600 transition-colors"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;
