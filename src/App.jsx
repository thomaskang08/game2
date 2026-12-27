import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLocaleStore } from './store/useLocaleStore';
import { setLocaleProperty } from './analytics';
import { useSceneStore } from './store/useSceneStore';
import CutscenePlayer from './cutscene/CutscenePlayer';
import GameOrchestrator from './gameplay/GameOrchestrator';
import PopupContainer from './components/PopupContainer';
import SelectionMenu from './components/SelectionMenu';
import EnsoInfo from './components/EnsoInfo';
import StorageNotice from './components/StorageNotice';
import { Tooltip } from 'react-tooltip';

export default function App() {
  const stage = useSceneStore(s => s.stage);
  const locale = useLocaleStore(s => s.locale);
  // The page's language, for fonts and screen readers, and for analytics.
  useEffect(() => {
    document.documentElement.lang = locale;
    setLocaleProperty(locale);
  }, [locale]);
  // return <MissingPoster />;
  return (
    <div className="min-h-screen bg-amber-100">
      <AnimatePresence mode="wait">
        {stage === 'cutscene' && <CutscenePlayer key="cutscene" />}
        {stage === 'game' && <GameOrchestrator key="game" />}
      </AnimatePresence>
      <PopupContainer />
      <SelectionMenu />
      <EnsoInfo />
      <StorageNotice />
      {/* The hover notes in documents and popups, written [words](<note>).
          Kept out here, outside the zoom of the text size option, so it is
          placed where the words are on screen. */}
      <Tooltip
        id="link-tooltip"
        positionStrategy="fixed"
        style={{ maxWidth: 'min(32rem, 90vw)', width: 'auto', zIndex: 80 }}
      />
    </div>
  );
}
