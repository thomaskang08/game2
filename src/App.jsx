import { AnimatePresence } from 'framer-motion'
import { useSceneStore } from './store/useSceneStore'
import CutscenePlayer from './cutscene/CutscenePlayer'
import GamePlay from './gameplay/GamePlay'
export default function App() {
  const stage = useSceneStore(s => s.stage)

  return (
    <div className="min-h-screen bg-[#333]">
      <AnimatePresence mode="wait">
        {stage === 'cutscene' && <CutscenePlayer key="cutscene" />}
        {stage === 'game'     && <GamePlay    key="game"     />}
      </AnimatePresence>
    </div>
  )
}