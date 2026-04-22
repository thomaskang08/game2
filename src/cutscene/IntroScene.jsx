import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useSceneStore } from '../store/useSceneStore'

export default function IntroScene() {
  const cutsceneDone = useSceneStore((state) => state.cutsceneDone)

  useEffect(() => {
    const timer = setTimeout(() => {
      cutsceneDone()
    }, 3000)

    return () => clearTimeout(timer)
  }, [cutsceneDone])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      intro
    </motion.div>
  )
}
