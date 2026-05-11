import { motion, AnimatePresence } from 'framer-motion';
import useSidebarStore from '../store/useSidebarStore';
import TimelineNotes from './TimelineNotes';

function Sidebar() {
  const { isVisible } = useSidebarStore();

  return (
    <motion.div
      initial={{ x: 320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
      className=" absolute top-0 right-0 h-screen w-[500px] flex flex-col flex-shrink-0 z-40"
    >
      <AnimatePresence mode="wait">
        {isVisible ? (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="bg-amber-200 flex-1 p-4 overflow-y-auto font-chinese"
          >
            <TimelineNotes />
          </motion.div>
        ) : (
          <motion.div
            key="chinese-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="bg-amber-200 flex-1 flex items-center justify-center p-8"
          >
            <div
              className="font-chinese-liu text-5xl leading-loose text-gray-800"
              style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}
            >
              太初有道，道与神同在，道就是神
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Sidebar;
