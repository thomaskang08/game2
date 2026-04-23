import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSceneStore } from '../store/useSceneStore';
import missingPoster from '../assets/missing_poster.png';

export default function IntroScene() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const cutsceneDone = useSceneStore(state => state.cutsceneDone);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setCurrentSlide(1);
    }, 10000); // TODO: add can we tear down audio

    return () => {
      clearTimeout(timer1);
    };
  }, [cutsceneDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center"
    >
      <AnimatePresence mode="wait">
        {currentSlide === 0 ? (
          <motion.img
            key="poster"
            src={missingPoster}
            alt="Missing person poster"
            className="h-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: 'easeInOut' }}
          />
        ) : (
          <motion.div
            key="email"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, delay: 1, ease: 'easeInOut' }}
            className="w-full max-w-4xl mx-8"
          >
            <div className="bg-white overflow-hidden">
              <div className="p-8">
                <div className="border-b-2 border-neutral-300 pb-4 mb-6 font-sans">
                  <div className="space-y-3 text-sm">
                    <div className="flex gap-2">
                      <div className="font-semibold text-neutral-600 w-16">
                        From:
                      </div>
                      <div className="text-neutral-900">
                        Brother Xu &lt;bruce-1964@89.cn&gt;
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="font-semibold text-neutral-600 w-16">
                        To:
                      </div>
                      <div className="text-neutral-900">
                        U.S. Embassy Beijing
                        &lt;consular@usembassy-china.gov&gt;
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="font-semibold text-neutral-600 w-16">
                        Subject:
                      </div>
                      <div className="text-neutral-900">
                        Confession (1987-1996)
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="font-semibold text-neutral-600 w-16">
                        Date:
                      </div>
                      <div className="text-neutral-900">2000-06-04</div>
                    </div>
                  </div>
                </div>

                <div className="text-neutral-900 leading-relaxed mb-6 space-y-4 font-mono text-sm">
                  <p>
                    "Therefore confess your sins to each other and pray for each
                    other so that you may be healed." — James 5:16
                  </p>
                  <p>I wish to be healed. And so I confess.</p>
                  <p>
                    You are the only one to whom these documents can be brought
                    without bringing harm upon myself. May what I offer in
                    honesty become the balm my soul has long sought.
                  </p>
                  <p className="mt-6">
                    In faith,
                    <br />
                    Brother Xu
                    <br />
                    <span className="text-sm text-gray-500 italic">
                      (translated with the assistance of Brother Zhao)
                    </span>
                  </p>
                </div>

                <div className="border-t-2 border-black pt-4 mt-6">
                  <div
                    onClick={cutsceneDone}
                    className="flex items-center gap-3 p-3 bg-neutral-100 border-2 border-black cursor-pointer hover:bg-neutral-200 transition-colors"
                  >
                    <svg
                      className="w-8 h-8 text-neutral-900"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                      />
                    </svg>
                    <div className="flex-1 font-mono">
                      <div className="font-bold text-neutral-900">
                        ATTACHMENT: BEIJING_LIGHTNING_CHURCH_1987-1996.exe
                      </div>
                      <div className="text-sm text-neutral-700">10.4 GB</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
