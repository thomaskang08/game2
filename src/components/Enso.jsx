import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import enso from '../assets/enso.png';
import { track } from '../analytics';
import { useEnsoInfoStore } from '../store/useEnsoInfoStore';

// An ensō (圆相), a circle made in one stroke of the brush, beside something
// the player can now work out. The first time it is on screen it is painted
// round in the brush's own direction: from the heavy start at the lower left,
// up and over, to the dry tail. The reveal is a turning mask over the image.
// A click on it says what it means (EnsoInfo).
function Enso({ className = '' }) {
  const sweep = useMotionValue(0);
  const feather = useTransform(sweep, value => value + 10);
  const mask = useMotionTemplate`conic-gradient(from 215deg, #000 ${sweep}deg, transparent ${feather}deg)`;
  return (
    <motion.img
      src={enso}
      alt="What this circle means"
      role="button"
      draggable={false}
      className={`select-none cursor-pointer ${className}`}
      onClick={event => {
        // In the notebook the circle sits inside the member's button.
        event.stopPropagation();
        if (!useEnsoInfoStore.getState().isOpen) {
          track('hint_circle_clicked');
        }
        useEnsoInfoStore.getState().open();
      }}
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
