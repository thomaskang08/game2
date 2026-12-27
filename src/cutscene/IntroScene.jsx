import { motion } from 'framer-motion';
import { useSceneStore } from '../store/useSceneStore';
import { track } from '../analytics';
import { translate } from '../i18n/strings';

// The opening lines, in i18n/strings as intro.1 to intro.5. The language is
// not chosen yet (that happens at the letter), so each line is shown in
// English with the Chinese beneath.
const LINE_KEYS = ['intro.1', 'intro.2', 'intro.3', 'intro.4', 'intro.5'];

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
          {LINE_KEYS.map(key => (
            <div key={key} className="leading-relaxed">
              <p>{translate('en', key)}</p>
              <p
                lang="zh-TW"
                className="text-black/60 font-chinese mt-1"
              >
                {translate('zh-TW', key)}
              </p>
            </div>
          ))}
        </div>
        <button
          onClick={handleContinue}
          className="px-2 text-black text-sm font-semibold hover:bg-gray-200 transition-colors disabled:cursor-default"
        >
          {translate('en', 'intro.continue')} ·{' '}
          <span lang="zh-TW">{translate('zh-TW', 'intro.continue')}</span>
        </button>
      </div>
    </motion.div>
  );
}
