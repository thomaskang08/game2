import { useState } from 'react';
import { BookIcon } from 'lucide-react';
import { useEvidenceStore } from '../store/useEvidenceStore';
import usePersonStore from '../store/usePersonStore';
import useSidebarStore from '../store/useSidebarStore';
import { useAudioStore } from '../store/useAudioStore';
import { useCaseStore } from '../store/useCaseStore';
import { useFinalScreenStore } from '../store/useFinalScreenStore';
import { resetGame } from '../utils/resetGame';
import { useTextScale } from '../utils/useTextScale';
import LanguageChoice from './LanguageChoice';
import { useT } from '../i18n/strings';
import { track } from '../analytics';
import { Volume, VolumeX } from 'lucide-react';
import discordLogo from '../assets/images/Discord-Logo-Blurple.svg';
import {
  ACCUSE_NOTE_TITLE,
  CROSS_TITLES,
  SECOND_LETTER_TITLE,
  VERDICTS,
} from '../constants/reports';

// What the tray part releases, and what the whole ending does. The dev
// buttons put these back to not found, since an earlier run through the
// closing sequence hands every document over.
const TRAY_TITLES = [SECOND_LETTER_TITLE, ...CROSS_TITLES];
const ENDING_TITLES = [ACCUSE_NOTE_TITLE, ...TRAY_TITLES];

function AudioControls() {
  const t = useT();
  const musicVolume = useAudioStore(state => state.musicVolume);
  const musicMuted = useAudioStore(state => state.musicMuted);
  const toggleMusicMuted = useAudioStore(state => state.toggleMusicMuted);
  const setMusicVolume = useAudioStore(state => state.setMusicVolume);

  return (
    <div className="overflow-x-auto">
      <table className="table-auto w-full text-[0.875em]">
        <tbody>
          <tr className="align-middle">
            <td className="w-2 whitespace-nowrap">
              <div className="inline-flex items-center gap-3">
                <button
                  onClick={() => {
                    track('setting_changed', {
                      setting: 'music',
                      on: musicMuted,
                    });
                    toggleMusicMuted();
                  }}
                  className="px-2 flex items-center"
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
                aria-label={t('settings.musicVolume')}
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
  const revealAllDates = usePersonStore(state => state.revealAllDates);
  const showDocumentCount = useSidebarStore(state => state.showDocumentCount);
  const toggleDocumentCount = useSidebarStore(
    state => state.toggleDocumentCount
  );
  const showHints = useSidebarStore(state => state.showHints);
  const toggleHints = useSidebarStore(state => state.toggleHints);
  const textSize = useSidebarStore(state => state.textSize);
  const setTextSize = useSidebarStore(state => state.setTextSize);
  const textScale = useTextScale();
  const t = useT();
  const resetCase = useCaseStore(state => state.resetStore);
  const finaleSeen = useCaseStore(state => state.finaleSeen);
  const skipToFinale = useCaseStore(state => state.skipToFinale);
  const skipToTray = useCaseStore(state => state.skipToTray);
  const hideEvidence = useEvidenceStore(state => state.hideEvidence);

  const handleResetGame = () => {
    setShowConfirm(true);
  };

  const confirmResetGame = () => {
    setShowConfirm(false);
    resetGame();
  };

  const cancelResetGame = () => {
    setShowConfirm(false);
  };

  return (
    <div className="p-4 relative" style={{ fontSize: textScale }}>
      <div className="mb-8">
        <h2 className="text-[1.125em] font-medium text-gray-800 mb-4 border-b border-black">
          {t('settings.music')}
        </h2>
        <AudioControls />
      </div>
      <div className="mb-8">
        <h2 className="text-[1.125em] font-medium text-gray-800 mb-4 border-b border-black">
          {t('settings.textSize')}
        </h2>
        <div className="flex items-baseline gap-5">
          {[
            ['small', 'text-[0.75em]'],
            ['medium', 'text-[0.875em]'],
            ['large', 'text-[1em]'],
          ].map(([size, sizeClass]) => (
            <button
              key={size}
              type="button"
              aria-pressed={textSize === size}
              onClick={() => {
                if (textSize === size) return;
                track('setting_changed', { setting: 'text_size', size });
                setTextSize(size);
              }}
              className={`${sizeClass} underline-offset-4 decoration-1 ${textSize === size ? 'underline text-black' : 'text-gray-500 hover:text-black'}`}
            >
              {t(`settings.size.${size}`)}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-8">
        <h2 className="text-[1.125em] font-medium text-gray-800 mb-4 border-b border-black">
          {t('language.heading')}
        </h2>
        <LanguageChoice className="text-[0.875em]" />
      </div>
      <div className="mb-8">
        <h2 className="text-[1.125em] font-medium text-gray-800 mb-4 border-b border-black">
          {t('settings.gameplay')}
        </h2>
        <label className="flex items-center gap-3 text-[0.875em] cursor-pointer">
          <input
            type="checkbox"
            checked={showDocumentCount}
            onChange={() => {
              track('setting_changed', {
                setting: 'document_counter',
                on: !showDocumentCount,
              });
              toggleDocumentCount();
            }}
            className="accent-black w-4 h-4 cursor-pointer"
          />
          <span>
            {t('settings.counterBefore')}
            <BookIcon
              size={14}
              aria-label={t('settings.documents')}
              className="inline-block align-[-2px]"
            />
            {t('settings.counterAfter')}
          </span>
        </label>
        <p className="font-newspaper text-gray-800 mt-2 text-[0.75em]">
          {t('settings.counterHelp')}
        </p>
        <label className="flex items-center gap-3 text-[0.875em] cursor-pointer mt-4">
          <input
            type="checkbox"
            checked={showHints}
            onChange={() => {
              track('setting_changed', { setting: 'hints', on: !showHints });
              toggleHints();
            }}
            className="accent-black w-4 h-4 cursor-pointer"
          />
          {t('settings.hints')}
        </label>
        <p className="font-newspaper text-gray-800 mt-2 text-[0.75em]">
          {t('settings.hintsHelp')}
        </p>
      </div>
      <h2 className="text-[1.125em] font-medium text-gray-800 mb-4 border-b border-black">
        {t('settings.community')}
      </h2>
      <p className="font-newspaper text-gray-800 mb-2 text-[0.75em]">
        {t('settings.communityHelp')}
      </p>
      <div className="flex items-center mb-8">
        <a
          href="https://discord.gg/mQTVCgmABg"
          target="_blank"
          rel="noreferrer"
          className="w-fit px-4 py-2 text-[0.875em] font-semibold rounded transition-colors border-hand-drawn"
        >
          <img src={discordLogo} alt="Discord logo" className="h-4" />
        </a>
      </div>
      {finaleSeen && (
        <div className="mb-8">
          <h2 className="text-[1.125em] font-medium text-gray-800 mb-4 border-b border-black">
            {t('settings.caseClosed')}
          </h2>
          <p className="font-newspaper text-gray-800 mb-2 text-[0.75em]">
            {t('settings.caseClosedHelp')}
          </p>
          <button
            type="button"
            onClick={() => useFinalScreenStore.getState().setOpen(true)}
            className="text-[0.875em] w-fit px-4 py-2 rounded border-hand-drawn hover:bg-amber-300 transition-colors font-medium"
          >
            {t('settings.endingScene')}
          </button>
        </div>
      )}
      <h2 className="text-[1.125em] font-medium text-red-500 mb-4 border-b border-red-500">
        {t('settings.reset')}
      </h2>
      <p className="font-newspaper text-gray-800 mb-2 text-[0.75em]">
        {t('settings.resetHelp')}
      </p>
      <div>
        <button
          onClick={handleResetGame}
          className="text-[0.875em] w-fit px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded border-hand-drawn transition-colors font-medium"
        >
          {t('settings.resetAll')}
        </button>
      </div>

      {/* Development only: never shown in the built game. */}
      {import.meta.env.DEV && (
        <div className="mt-8">
          <h2 className="text-[1.125em] font-medium text-gray-800 mb-4 border-b border-black">
            Developer
          </h2>
          <div className="flex flex-col gap-2 items-start">
            <button
              onClick={revealAllDates}
              className="text-[0.875em] px-4 py-2 rounded border-hand-drawn hover:bg-amber-300 transition-colors font-medium"
            >
              Verify all join dates
            </button>
            <button
              onClick={() => {
                revealAllDates();
                hideEvidence(ENDING_TITLES);
                resetCase();
              }}
              className="text-[0.875em] px-4 py-2 rounded border-hand-drawn hover:bg-amber-300 transition-colors font-medium"
            >
              Restart the ending (four suspects, no reports)
            </button>
            <button
              onClick={() => {
                revealAllDates();
                hideEvidence(TRAY_TITLES);
                skipToTray(VERDICTS);
              }}
              className="text-[0.875em] px-4 py-2 rounded border-hand-drawn hover:bg-amber-300 transition-colors font-medium"
            >
              Start the tray part (second letter slides in)
            </button>
            <button
              onClick={() => {
                revealAllDates();
                skipToFinale();
              }}
              className="text-[0.875em] px-4 py-2 rounded border-hand-drawn hover:bg-amber-300 transition-colors font-medium"
            >
              Play the closing sequence
            </button>
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded border border-black bg-amber-100 p-6 shadow-2xl">
            <h3 className="text-[1.125em] font-bold text-gray-900 mb-3">
              {t('settings.confirmReset')}
            </h3>
            <p className="text-[0.875em] text-gray-800 mb-6">
              {t('settings.confirmText')}
            </p>
            <div className="flex flex-wrap gap-3 justify-end">
              <button
                onClick={cancelResetGame}
                className="px-4 py-2 rounded border-hand-drawn text-[0.875em] font-medium hover:bg-black/5 transition-colors"
              >
                {t('settings.cancel')}
              </button>
              <button
                onClick={confirmResetGame}
                className="px-4 py-2 border-hand-drawn bg-red-500 text-[0.875em] font-medium hover:bg-red-600 transition-colors"
              >
                {t('settings.confirmReset')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;
