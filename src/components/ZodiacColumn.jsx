import { motion } from 'framer-motion';
import { useState } from 'react';
import { useCaseStore } from '../store/useCaseStore';
import { useLocaleStore } from '../store/useLocaleStore';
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

const zodiacImages = [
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

// Each animal by its name in either language. The ox goes back to 1949,
// the oldest member's birth year, and the snake to 1977; the rest show only
// the years of the church.
const zodiacData = [
  { name: 'Rat', zh: '鼠', years: [1984, 1996] },
  { name: 'Ox', zh: '牛', years: [1949, 1961, 1973, 1985, 1997] },
  { name: 'Tiger', zh: '虎', years: [1986, 1998] },
  { name: 'Rabbit', zh: '兔', years: [1987, 1999] },
  { name: 'Dragon', zh: '龍', years: [1988, 2000] },
  { name: 'Snake', zh: '蛇', years: [1977, 1989, 2001] },
  { name: 'Horse', zh: '馬', years: [1990, 2002] },
  { name: 'Goat', zh: '羊', years: [1991] },
  { name: 'Monkey', zh: '猴', years: [1992] },
  { name: 'Rooster', zh: '雞', years: [1993] },
  { name: 'Dog', zh: '狗', years: [1982, 1994] },
  { name: 'Pig', zh: '豬', years: [1983, 1995] },
];

export default function ZodiacColumn() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  // Once the chart is marked, the ox shows in its own red and blinks.
  const chartMarked = useCaseStore(state => state.chartMarked);
  const zh = useLocaleStore(state => state.locale) === 'zh-TW';

  return (
    <div className="absolute top-0 left-0 w-[40px] flex flex-col h-screen justify-between py-4 gap-4">
      {zodiacImages.map((zodiacImg, index) => {
        const zodiac = zodiacData[index];
        const showTooltip = hoveredIndex === index;
        const isOxAlert = chartMarked && zodiac.name === 'Ox';
        const label = zh ? zodiac.zh : zodiac.name;

        return (
          <div
            key={index}
            className="relative flex-1"
            style={{ minHeight: 0 }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <motion.img
              src={zodiacImg}
              alt={label}
              className="w-[30px] h-full opacity-50 mx-auto"
              style={{
                objectFit: 'contain',
                filter: isOxAlert ? 'none' : 'grayscale(100%)',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: isOxAlert ? [1, 0.15, 1] : 1 }}
              transition={
                isOxAlert
                  ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 5 }
              }
            />
            {showTooltip && (
              <motion.div
                className="absolute left-[35px] top-0 bg-amber-300 text-black px-2 whitespace-nowrap z-50 font-chinese"
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-bold">{label}</div>
                <div className="text-sm">{zodiac.years.join(', ')}</div>
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}
