import { AnimatePresence, motion } from 'framer-motion';
import { useStorageNoticeStore } from '../store/useStorageNoticeStore';

// Tells the player, once, that the browser will not keep their progress,
// in the style of the brush circle's note. A click closes it.
export default function StorageNotice() {
  const isOpen = useStorageNoticeStore(state => state.isOpen);
  const close = useStorageNoticeStore(state => state.close);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.button
          type="button"
          role="alert"
          onClick={close}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-4 inset-x-0 mx-auto z-[80] w-max max-w-[90vw] px-6 py-4 bg-amber-200 border-hand-drawn font-newspaper text-sm text-left"
        >
          Your browser&apos;s storage is full, so your progress won&apos;t be
          saved.
          <span className="block text-xs text-gray-700 mt-1">
            Clearing site data and refreshing will fix this.
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
