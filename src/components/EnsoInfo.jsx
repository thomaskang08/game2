import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEnsoInfoStore } from '../store/useEnsoInfoStore';
import { useT } from '../i18n/strings';

// What the brush circle means, shown at the bottom of the screen when one is
// clicked, in the dark amber of the Information popup's bar. It closes on its own after
// a few seconds, or on any click.
function EnsoNote() {
  const t = useT();
  const close = useEnsoInfoStore(state => state.close);
  useEffect(() => {
    const timer = setTimeout(close, 5000);
    // Wait a tick, so the click that opened it does not close it.
    const listen = setTimeout(
      () => window.addEventListener('pointerdown', close),
      0
    );
    return () => {
      clearTimeout(timer);
      clearTimeout(listen);
      window.removeEventListener('pointerdown', close);
    };
  }, [close]);

  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed bottom-4 left-0 right-[var(--panel-w,0px)] mx-auto z-[70] w-max max-w-[90vw] bg-amber-200 border-hand-drawn font-newspaper"
    >
      <p className="px-6 py-4 text-sm">
        {t('enso.info')}
      </p>
    </motion.div>
  );
}

export default function EnsoInfo() {
  const isOpen = useEnsoInfoStore(state => state.isOpen);
  return <AnimatePresence>{isOpen && <EnsoNote />}</AnimatePresence>;
}
