import { AnimatePresence } from 'framer-motion';
import { useSceneStore } from './store/useSceneStore';
import CutscenePlayer from './cutscene/CutscenePlayer';
import GameOrchestrator from './gameplay/GameOrchestrator';
import PopupContainer from './components/PopupContainer';
import SelectionMenu from './components/SelectionMenu';

export default function App() {
  const stage = useSceneStore(s => s.stage);
  // return <MissingPoster />;
  return (
    <div className="min-h-screen bg-amber-100">
      <AnimatePresence mode="wait">
        {stage === 'cutscene' && <CutscenePlayer key="cutscene" />}
        {stage === 'game' && <GameOrchestrator key="game" />}
      </AnimatePresence>
      <PopupContainer />
      <SelectionMenu />
    </div>
  );
}
