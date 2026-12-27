import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTitleFromId } from '../store/usePersonStore';
import usePersonStore from '../store/usePersonStore';
import { usePopupStore } from '../store/usePopupStore';
import inkIcon from '../assets/images/plus-symbol-brush-stroke-typography-vector.png';
import { useGameStore } from '../store/useGameStore';
import { useCaseStore } from '../store/useCaseStore';
import { useEvidenceStore } from '../store/useEvidenceStore';
import { tallied, tally, track } from '../analytics';
import {
  CROSS_TITLES,
  crossNote,
  FOUR,
  MOTIVES,
  SECRET_QUERY,
  STAMP_SPOTS,
  SUSPECT_IDS,
} from '../constants/reports';
import { useSearchStore } from '../store/useSearchStore';
import { useShowHintCircle } from '../utils/useCanIdentify';
import Enso from '../components/Enso';

const PASTOR_ID = 'pastor-001';
import oxImage from '../assets/images/zodiac-1.png';
import { useT } from '../i18n/strings';
import { useLocaleStore } from '../store/useLocaleStore';
import { personName } from '../i18n/names';
import { crossNoteZh } from '../i18n/ending.zh-TW';

const PositionSummaryCard = ({ person, id }) => {
  const t = useT();
  const locale = useLocaleStore(state => state.locale);
  const shownName = person ? personName(person, locale) : '';
  const {
    photo,
    name,
    nameEn,
    details,
    detailsEn,
    joinYear: personJoinYear,
    joinMonth: personJoinMonth,
    guessedDate = false,
    title,
    titleEn,
  } = person || {};
  const { title: defaultTitle, titleEn: defaultTitleEn } = getTitleFromId(
    person.id
  );
  const { gameStage } = useGameStore();

  const { guessDate } = usePersonStore();

  // Once the chart is marked, the members who joined in the Year of the Ox
  // get a red border and a red ox stamp.
  const chartMarked = useCaseStore(state => state.chartMarked);
  const isSuspect = chartMarked && SUSPECT_IDS.includes(person.id);
  const stampSpot = STAMP_SPOTS[person.id];
  const stampColor = 'rgb(185, 28, 28)';

  // The last puzzle, open as soon as the chart is marked: the four characters
  // of 牛鬼蛇神 are put on four people, anyone on the chart.
  const placed = useCaseStore(state => state.placed);
  const picked = useCaseStore(state => state.picked);
  const sceneOpen = useCaseStore(state => state.sceneOpen);
  const place = useCaseStore(state => state.place);
  const takeBack = useCaseStore(state => state.takeBack);
  const letterRead = useCaseStore(state => state.letterRead);
  const isNaming = chartMarked && letterRead && !sceneOpen;
  const placedChar = FOUR.map(entry => entry.char).find(
    char => placed[char] === person.id
  );
  const { openPopup } = usePopupStore();

  // Clicking a stamp asks for the player's answer on that suspect. The answer
  // is then brushed over the photo: a red 凶 for "the killer", a black cross
  // for "ruled out". It can be changed until all four answers are right.
  const verdict = useCaseStore(state => state.verdicts[person.id]);
  const isAccused = MOTIVES.includes(verdict);
  const isCleared = Boolean(verdict) && !isAccused;
  const accused = useCaseStore(state => state.accused);
  const [joinYear, setJoinYear] = useState('');
  const [joinMonth, setJoinMonth] = useState('');

  // The option in Settings marks the Join Date once the player has the
  // evidence.
  const showHintCircle = useShowHintCircle(person.id);

  const joinYears = Array.from({ length: 21 }, (_, i) => 2002 - i);

  const handleSubmit = (join, month) => {
    const isCorrect = guessDate(person.id, {
      joinMonth: parseInt(month),
      joinYear: parseInt(join),
    });

    const wrongKey = `wrong_date:${person.id}`;
    if (isCorrect) {
      openPopup('date-found', person);
      const persons = Object.values(usePersonStore.getState().persons);
      const datesFound = persons.filter(each => each.guessedDate).length;
      const documentsFound = useEvidenceStore
        .getState()
        .evidences.filter(evidence => evidence.revealed).length;
      track('date_found', {
        person: person.nameEn,
        dates_found: datesFound,
        wrong_guesses_this_visit: tallied(wrongKey),
        documents_found: documentsFound,
      });
      if (datesFound === persons.length) {
        track('all_dates_found', { documents_found: documentsFound });
      }
    } else {
      tally(wrongKey);
      track('date_guess_wrong', {
        person: person.nameEn,
        guess: `${join}-${String(month).padStart(2, '0')}`,
      });
    }
  };

  const handleFieldChange = (field, value) => {
    let newJoinYear = joinYear;
    let newJoinMonth = joinMonth;

    if (field === 'joinYear') {
      setJoinYear(value);
      newJoinYear = value;
    } else if (field === 'joinMonth') {
      setJoinMonth(value);
      newJoinMonth = value;
    }

    // Auto-submit if all fields are now filled
    if (newJoinYear && newJoinMonth) {
      handleSubmit(newJoinYear, newJoinMonth);
    }
  };

  return (
    <div
      id={id}
      data-person-id={person.id}
      className={`w-[570px] min-w-[450px] h-[650px] min-h-[640px] bg-amber-200 relative`}
    >
      {/* A character put on this person, brushed over the photo. While the
          puzzle is open, clicking it takes it back. */}
      {/* The player's verdict, brushed over the photo. It gives way to a
          character of the last puzzle put on the same person. */}
      <AnimatePresence>
        {isSuspect && isAccused && !placedChar && (
          <motion.div
            key="accused"
            initial={{ opacity: 0, scale: 1.3 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-x-0 top-0 h-[470px] z-30 flex items-center justify-center pointer-events-none"
          >
            <span className="font-chinese-handwritten text-[480px] leading-none text-red-600 select-none -rotate-12">
              凶
            </span>
          </motion.div>
        )}
        {isSuspect && isCleared && !placedChar && (
          <motion.div
            key="cleared"
            initial={{ opacity: 0, scale: 1.3 }}
            animate={{ opacity: 0.85, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-x-0 top-0 h-[470px] z-30 flex items-center justify-center pointer-events-none"
          >
            <img
              src={inkIcon}
              alt=""
              className="w-[720px] h-[720px] max-w-none rotate-45"
            />
          </motion.div>
        )}
      </AnimatePresence>
      {/* Once the second letter is read, a small red cross stands above the
          pastor. Clicking it brings out what was hidden in it: the first time
          with a note, and every time as a search in the documents panel. */}
      {person.id === PASTOR_ID && letterRead && (
        <motion.button
          type="button"
          aria-label={t('chart.lookInCross')}
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            const { crossOpened, openCross } = useCaseStore.getState();
            if (!crossOpened) {
              openCross();
              openPopup(
                'message',
                locale === 'zh-TW'
                  ? crossNoteZh(CROSS_TITLES.length)
                  : crossNote(CROSS_TITLES.length)
              );
            }
            useSearchStore.getState().requestSearch(SECRET_QUERY, 'cross');
          }}
          onMouseDown={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute left-1/2 -top-[190px] -translate-x-1/2 w-[90px] h-[140px] z-40 cursor-pointer hover:scale-110 transition-transform"
        >
          <span className="absolute left-1/2 top-0 -translate-x-1/2 w-[18px] h-full bg-red-700" />
          <span className="absolute left-0 top-[36px] w-full h-[18px] bg-red-700" />
        </motion.button>
      )}
      {placedChar && (
        <motion.button
          key={placedChar}
          type="button"
          aria-label={t('chart.takeBack', {
            char: placedChar,
            name: shownName,
          })}
          disabled={!isNaming}
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            takeBack(placedChar);
          }}
          onMouseDown={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-x-0 top-0 h-[470px] z-30 flex items-center justify-center font-chinese-handwritten text-[380px] leading-none text-red-700 select-none cursor-pointer disabled:cursor-default"
        >
          {placedChar}
        </motion.button>
      )}
      {/* With a character in hand, the whole card takes the click. */}
      {isNaming && picked && (
        <button
          type="button"
          aria-label={t('chart.putOn', { char: picked, name: shownName })}
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            place(person.id);
          }}
          onMouseDown={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()}
          className="absolute inset-0 z-[45] cursor-pointer hover:bg-red-700/10 transition-colors"
        />
      )}
      {isSuspect && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute -inset-[30px] border-solid border-hand-drawn-2 pointer-events-none"
            style={{ borderWidth: 22 }}
          />
          <motion.button
            type="button"
            aria-label={t('chart.answerFor', { name: shownName })}
            onClick={e => {
              e.preventDefault();
              e.stopPropagation();
              if (!accused) openPopup('verdict', person);
            }}
            onMouseDown={e => e.stopPropagation()}
            onTouchStart={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 1.9 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{
              duration: 0.22,
              // After the view has moved to hold all four.
              delay: 1.7,
              ease: 'easeIn',
            }}
            className="absolute z-40 w-[210px] h-[210px] rounded-full flex items-center justify-center cursor-pointer mix-blend-multiply"
            style={{
              top: stampSpot.top,
              left: stampSpot.left,
              rotate: stampSpot.rotate,
              filter: 'url(#stamp-worn)',
              border: `10px solid ${stampColor}`,
            }}
          >
            <span
              className="absolute inset-[8px] rounded-full"
              style={{ border: `3px solid ${stampColor}` }}
            />
            <span
              className="w-[66%] h-[66%]"
              style={{
                backgroundColor: stampColor,
                WebkitMaskImage: `url(${oxImage})`,
                maskImage: `url(${oxImage})`,
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
              }}
            />
          </motion.button>
        </>
      )}
      {guessedDate && (
        <button
          className="absolute bottom-[-30px] left-0 w-20 h-20 z-50 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            openPopup('date-found', person);
          }}
          onMouseDown={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()}
        >
          <img
            src={inkIcon}
            alt={t('chart.dateGuessed')}
            className="w-16 h-16 "
          />
        </button>
      )}
      <div className="flex flex-col h-full pointer-events-none">
        {photo && (
          <div
            className={`w-full bg-amber-200 ${guessedDate ? 'opacity-100' : 'opacity-65'}`}
          >
            <img
              src={photo}
              alt={name}
              className="h-[470px] mx-auto object-cover "
            />
          </div>
        )}
        <div className={`flex-1 flex flex-col justify-end}`}>
          <div className={`${guessedDate ? 'opacity-100' : 'opacity-50'}`}>
            <div className="text-3xl text-black">
              <div className="font-chinese mt-4">
                {name} | {nameEn}
              </div>
              <div className={`mt-2 text-lg text-gray-600 font-chinese`}>
                {title || defaultTitle} {details && `。${details}`}
              </div>
              <div className={`text-sm text-gray-600 `}>
                {titleEn || defaultTitleEn} {detailsEn && `. ${detailsEn}`}
              </div>
            </div>
          </div>
          <AnimatePresence>
            {gameStage === '1' && (
              <motion.div
                className="flex justify-end items-center mx-4 m-8 pointer-events-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <AnimatePresence>
                  {showHintCircle && (
                    <Enso className="relative z-10 w-16 h-16 -mr-4" />
                  )}
                </AnimatePresence>
                <div className="flex gap-6 text-gray-500 items-center bg-amber-300 px-4 py-2 pointer-events-auto">
                  <div className="text-xs leading-tight">
                    <p className="font-chinese">加入日期</p>
                    <p>Join Date</p>
                  </div>
                  {guessedDate ? (
                    <div className="text-2xl">
                      {personJoinYear && personJoinMonth
                        ? `${personJoinYear}-${personJoinMonth.toString().padStart(2, '0')}`
                        : '?'}
                    </div>
                  ) : (
                    <div className="flex gap-1 justify-center">
                      <select
                        value={joinYear}
                        onChange={e =>
                          handleFieldChange('joinYear', e.target.value)
                        }
                        onMouseDown={e => e.stopPropagation()}
                        onTouchStart={e => e.stopPropagation()}
                        className="p-1 text-xs bg-gray-100 outline-none cursor-pointer"
                      >
                        <option value="">?</option>
                        {joinYears.map(year => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
                      </select>
                      /
                      <select
                        value={joinMonth}
                        onChange={e =>
                          handleFieldChange('joinMonth', e.target.value)
                        }
                        onMouseDown={e => e.stopPropagation()}
                        onTouchStart={e => e.stopPropagation()}
                        className="p-1 text-sm bg-gray-100 outline-none w-full cursor-pointer"
                      >
                        <option value="">?</option>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(
                          month => (
                            <option key={month} value={month}>
                              {month.toString().padStart(2, '0')}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PositionSummaryCard;
