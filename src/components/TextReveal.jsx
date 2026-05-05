import { motion } from 'framer-motion';

export default function TextReveal({ lines, className = '' }) {
  return (
    <div className={`space-y-6 ${className}`}>
      {lines.map((line, index) => (
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.8,
            delay: index * 4,
            ease: 'easeOut',
          }}
        >
          {line}
        </motion.p>
      ))}
    </div>
  );
}
