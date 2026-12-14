import GamePlay from './GamePlay';
import EndingScene from './EndingScene';
import Sidebar from '../components/Sidebar';
import Notebook from '../components/Notebook';
import ZodiacColumn from '../components/ZodiacColumn';

function GameOrchestrator() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Makes a shape look hand-stamped: uneven pressure across it, and small
          specks where the ink did not take. Used by the ox stamps. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="stamp-worn" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012"
            numOctaves="2"
            seed="4"
            result="pressure"
          />
          <feColorMatrix
            in="pressure"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.9 0 0 0 0.05"
            result="pressureAlpha"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.22"
            numOctaves="2"
            seed="9"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  9 0 0 0 -2.5"
            result="specks"
          />
          <feComposite
            in="SourceGraphic"
            in2="pressureAlpha"
            operator="in"
            result="pressed"
          />
          <feComposite in="pressed" in2="specks" operator="in" />
        </filter>
      </svg>
      <GamePlay />
      <ZodiacColumn />
      <Notebook />
      <Sidebar />
      <EndingScene />
    </div>
  );
}

export default GameOrchestrator;
