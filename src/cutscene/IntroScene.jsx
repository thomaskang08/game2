import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSceneStore } from '../store/useSceneStore';
import { useAudioStore } from '../store/useAudioStore';
import TextReveal from '../components/TextReveal';

const lines = [
  'In 2002, English teacher Bryan Stenburg was reported missing.',
  'His last known location was Beijing Yong Xing Unit 3.',
  'Four years later, an anonymous lead reopened the cold case.',
  'The location was identified in the lead as,',
  'Beijing Eternal Joy House Church.',
];

export default function IntroScene() {
  const cutsceneDone = useSceneStore(state => state.cutsceneDone);
  const [showButton, setShowButton] = useState(false);
  const playBGM = useAudioStore(state => state.playBGM);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        setShowButton(true);
      },
      lines.length * 3000 + 1000
    );

    const handleKeyPress = e => {
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        playBGM();
        cutsceneDone();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [cutsceneDone, playBGM]);

  const handleContinue = () => {
    playBGM();
    cutsceneDone();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center p-8 font-newspaper text-xl bg-red-800"
    >
      <div className="max-w-4xl flex flex-col items-center gap-12">
        <TextReveal lines={lines} />
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: showButton ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 3 }}
          onClick={handleContinue}
          disabled={!showButton}
          className="px-2 text-black text-lg font-semibold hover:bg-gray-200 transition-colors disabled:cursor-default"
        >
          Click to Continue
        </motion.button>
      </div>
    </motion.div>
  );
}
