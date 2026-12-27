import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import enso from '../assets/images/enso.png';
import { track } from '../analytics';
import { useEnsoInfoStore } from '../store/useEnsoInfoStore';
import { useT } from '../i18n/strings';

// An ensō (圆相), a circle made in one stroke of the brush, beside something
// the player can now work out. The first time it is on screen it is painted
// round in the brush's own direction: from the heavy start at the lower left,
// up and over, to the dry tail. The reveal is a turning mask over the image.
// On the chart, a click on it says what it means (EnsoInfo). With explain off,
// as in the notebook, it is just part of what it sits in, and a click goes on
// to that.
function Enso({ className = '', explain = true }) {
  const t = useT();
  const sweep = useMotionValue(0);
  const feather = useTransform(sweep, value => value + 10);
  const mask = useMotionTemplate`conic-gradient(from 215deg, #000 ${sweep}deg, transparent ${feather}deg)`;
  return (
    <motion.img
      src={enso}
      alt={explain ? t('enso.alt') : ''}
      role={explain ? 'button' : undefined}
      draggable={false}
      className={`select-none ${explain ? 'cursor-pointer' : ''} ${className}`}
      onClick={
        explain
          ? event => {
              // Only the note: the card around it does nothing.
              event.stopPropagation();
              if (!useEnsoInfoStore.getState().isOpen) {
                track('hint_circle_clicked');
              }
              useEnsoInfoStore.getState().open();
            }
          : undefined
      }
      // The chart's zoom library turns off the mouse on every image in it;
      // the circle takes it back, to be clicked.
      style={{ maskImage: mask, WebkitMaskImage: mask, pointerEvents: 'auto' }}
      viewport={{ once: true, amount: 0.6 }}
      onViewportEnter={() =>
        animate(sweep, 360, { duration: 1.1, ease: [0.45, 0, 0.25, 1] })
      }
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    />
  );
}

export default Enso;
