import GamePlay from './GamePlay';
import NotificationContainer from '../components/Notification';
import Sidebar from '../components/Sidebar';
import ZodiacColumn from '../components/ZodiacColumn';

function GameOrchestrator() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <GamePlay />
      <NotificationContainer />
      <ZodiacColumn />
      <Sidebar />
    </div>
  );
}

export default GameOrchestrator;
