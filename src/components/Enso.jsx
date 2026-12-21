import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import enso from '../assets/enso.png';

// An ensō (圆相), a circle made in one stroke of the brush, beside something
// the player can now work out. The first time it is on screen it is painted
// round in the brush's own direction: from the heavy start at the lower left,
// up and over, to the dry tail. The reveal is a turning mask over the image.
function Enso({ className = '' }) {
  const sweep = useMotionValue(0);
  const feather = useTransform(sweep, value => value + 10);
  const mask = useMotionTemplate`conic-gradient(from 215deg, #000 ${sweep}deg, transparent ${feather}deg)`;
  return (
    <motion.img
      src={enso}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`pointer-events-none select-none ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
      viewport={{ once: true, amount: 0.6 }}
      onViewportEnter={() =>
        animate(sweep, 360, { duration: 1.1, ease: [0.45, 0, 0.25, 1] })
      }
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    />
  );
}

export default Enso;
