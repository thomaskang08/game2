import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTitleFromId } from '../store/usePersonStore';
import usePersonStore from '../store/usePersonStore';
import { usePopupStore } from '../store/usePopupStore';
import inkIcon from '../assets/plus-symbol-brush-stroke-typography-vector.png';
import { useGameStore } from '../store/useGameStore';

const PositionSummaryCard = ({ person, id }) => {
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
  const { openPopup } = usePopupStore();
  const [joinYear, setJoinYear] = useState('');
  const [joinMonth, setJoinMonth] = useState('');

  const joinYears = Array.from({ length: 21 }, (_, i) => 2002 - i);

  const handleSubmit = (join, month) => {
    const isCorrect = guessDate(person.id, {
      joinMonth: parseInt(month),
      joinYear: parseInt(join),
    });

    if (isCorrect) {
      openPopup('date-found', person);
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
      className={`w-[570px] min-w-[450px] h-[650px] min-h-[640px] bg-amber-200 relative`}
    >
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
          <img src={inkIcon} alt="Date guessed" className="w-16 h-16 " />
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
              <div
                className={`mt-2 text-lg text-gray-600 font-chinese`}
              >
                {title || defaultTitle} {details && `。${details}`}
              </div>
              <div
                className={`text-sm text-gray-600 `}
              >
                {titleEn || defaultTitleEn} {detailsEn && `. ${detailsEn}`}
              </div>
            </div>
          </div>
          <AnimatePresence>
            {gameStage === '1' && (<motion.div
              className="flex justify-end mx-4 m-8 pointer-events-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >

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
            </motion.div>)}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PositionSummaryCard;
