import { useEffect } from 'react';
import { motion } from 'framer-motion';
import usePersonStore from '../store/usePersonStore';
import { FULL_TIMELINE } from '../constants/timeline';
import { imageUrl } from '../utils/imageUrl';
import discordLogo from '../assets/images/Discord-Logo-Blurple.svg';
import zodiac0 from '../assets/images/zodiac-0.png';
import zodiac1 from '../assets/images/zodiac-1.png';
import zodiac2 from '../assets/images/zodiac-2.png';
import zodiac3 from '../assets/images/zodiac-3.png';
import zodiac4 from '../assets/images/zodiac-4.png';
import zodiac5 from '../assets/images/zodiac-5.png';
import zodiac6 from '../assets/images/zodiac-6.png';
import zodiac7 from '../assets/images/zodiac-7.png';
import zodiac8 from '../assets/images/zodiac-8.png';
import zodiac9 from '../assets/images/zodiac-9.png';
import zodiac10 from '../assets/images/zodiac-10.png';
import zodiac11 from '../assets/images/zodiac-11.png';

// The whole case, year by year, on the paper of the chart: shown after the
// ending. Each year carries its animal from the chart's zodiac column, and
// members appear with their photos in the month they joined, and the
// documents' pictures under the entries they belong to.

// Rat first, as in the zodiac column; 1984 was a Rat year.
const ZODIAC = [
  zodiac0,
  zodiac1,
  zodiac2,
  zodiac3,
  zodiac4,
  zodiac5,
  zodiac6,
  zodiac7,
  zodiac8,
  zodiac9,
  zodiac10,
  zodiac11,
];
const zodiacOf = year => ZODIAC[(((year - 1984) % 12) + 12) % 12];

const YEARS = FULL_TIMELINE.reduce((years, entry) => {
  const last = years[years.length - 1];
  if (last?.year === entry.year) last.entries.push(entry);
  else years.push({ year: entry.year, entries: [entry] });
  return years;
}, []);

const appear = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, ease: 'easeOut' },
};

const linkClass =
  'text-black text-base underline underline-offset-4 decoration-1 px-1 hover:bg-amber-300 transition-colors';

function Joiner({ person }) {
  return (
    <figure className="w-24 shrink-0 text-center">
      <img
        src={person.photo}
        alt={person.nameEn}
        className="w-24 aspect-[4/5] object-cover sepia-[.35] mix-blend-multiply"
      />
      <figcaption className="mt-1 text-xs leading-tight text-gray-700">
        <span className="font-chinese">{person.name}</span>
        <br />
        {person.nameEn}
      </figcaption>
    </figure>
  );
}

function FullTimeline({ onBack, onDone }) {
  const persons = usePersonStore(state => state.persons);

  useEffect(() => {
    const onKey = event => event.key === 'Escape' && onBack();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 z-[95] bg-amber-200 p-4 font-newspaper text-black"
    >
      <div className="h-full overflow-y-auto overscroll-contain border-hand-drawn bg-amber-100">
        <button
          type="button"
          onClick={onBack}
          className={`sticky top-4 left-4 ml-4 mt-4 z-10 ${linkClass}`}
        >
          ← Back
        </button>

        <header className="text-center pt-6 pb-16">
          <p className="font-chinese text-4xl tracking-[0.5em]">
            北京永兴家庭教会
          </p>
          <p className="mt-3 text-lg tracking-[0.3em] uppercase">
            Beijing Eternal Joy House Church
          </p>
          <p className="mt-6 text-sm tracking-widest text-gray-600">
            1982 – 2006
          </p>
        </header>

        <div className="max-w-3xl mx-auto px-8 pb-24">
          {YEARS.map(({ year, entries }) => (
            <section key={year} className="mb-14">
              <motion.div
                {...appear}
                className="flex items-center gap-4 border-b border-black pb-2 mb-6"
              >
                <img src={zodiacOf(year)} alt="" className="w-10 h-10" />
                <h2 className="text-3xl tracking-widest">{year}</h2>
              </motion.div>
              {entries.map((entry, index) => (
                <motion.div key={index} {...appear} className="flex gap-6 mb-8">
                  <p className="w-24 shrink-0 pt-0.5 text-sm uppercase tracking-widest text-gray-600">
                    {entry.when}
                  </p>
                  <div className="flex-1 flex gap-5 items-start">
                    {entry.joined.length > 0 && (
                      <div className="flex gap-3">
                        {entry.joined.map(id =>
                          persons[id] ? (
                            <Joiner key={id} person={persons[id]} />
                          ) : null
                        )}
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="text-lg leading-relaxed">{entry.text}</p>
                      {entry.images.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-start gap-4">
                          {entry.images.map(src => (
                            <img
                              key={src}
                              src={imageUrl(src)}
                              alt=""
                              loading="lazy"
                              className="max-h-64 max-w-full w-auto object-contain mix-blend-multiply"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </section>
          ))}

          <motion.div
            {...appear}
            className="mt-24 flex flex-col items-center gap-6 text-center"
          >
            <p className="text-lg italic">
              Not everything in this file has been told.
            </p>
            <a
              href="https://discord.gg/mQTVCgmABg"
              target="_blank"
              rel="noreferrer"
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <img src={discordLogo} alt="Discord" className="h-4" />
            </a>
            <button
              type="button"
              onClick={onDone}
              className="text-black text-base underline underline-offset-4 decoration-1 px-1 hover:bg-amber-300 transition-colors"
            >
              Return to Archive
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default FullTimeline;
