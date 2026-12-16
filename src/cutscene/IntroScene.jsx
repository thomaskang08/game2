import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSceneStore } from '../store/useSceneStore';
import { track } from '../analytics';

const lines = [
  'In 2002, English teacher Bryan Stenburg was reported missing.',
  'His last known location was Beijing Yong Xing Unit 3.',
  'Four years later, an anonymous lead reopened the cold case.',
  'The location was identified in the lead as,',
  'Beijing Eternal Joy House Church.',
];

export default function IntroScene() {
  const cutsceneDone = useSceneStore(state => state.cutsceneDone);

  const handleContinue = () => {
    track('game_started', { returning: false });
    cutsceneDone();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center p-8 font-newspaper text-xl bg-red-800"
    >
      <div className="max-w-4xl flex flex-col items-center gap-24">
        <div className="space-y-6 text-center">
          {lines.map((line, index) => (
            <p key={index} className="leading-relaxed">
              {line}
            </p>
          ))}
        </div>
        <button
          onClick={handleContinue}
          className="px-2 text-black text-sm font-semibold hover:bg-gray-200 transition-colors disabled:cursor-default"
        >
          Click to Continue
        </button>
      </div>
    </motion.div>
  );
}
