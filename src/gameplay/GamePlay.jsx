import { motion } from 'framer-motion'

function GamePlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center min-h-screen"
    >
      <h1 className="text-4xl font-bold text-white">Hello World</h1>
    </motion.div>
  );
}

export default GamePlay;
