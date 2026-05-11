import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTitleFromId } from '../store/usePersonStore';
import usePersonStore from '../store/usePersonStore';
import useNotificationStore from '../store/useNotificationStore';

const PositionSummaryCard = ({ person, onClick, id, disabled = false }) => {
  const {
    photo,
    name,
    nameEn,
    details,
    detailsEn,
    birthYear: personBirthYear,
    joinYear: personJoinYear,
    joinMonth: personJoinMonth,
    guessedDate = false,
    isLocked = false,
    title,
    titleEn,
  } = person || {};
  const { title: defaultTitle, titleEn: defaultTitleEn } = getTitleFromId(
    person.id
  );

  const { guessDate } = usePersonStore();
  const { notify } = useNotificationStore();
  const dragStartPos = useRef(null);
  const [birthYear, setBirthYear] = useState('');
  const [joinYear, setJoinYear] = useState('');
  const [joinMonth, setJoinMonth] = useState('');

  const years = Array.from({ length: 80 }, (_, i) => 1990 - i);
  const joinYears = Array.from({ length: 30 }, (_, i) => 2000 - i);

  const handleMouseDown = e => {
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleClick = e => {
    if (isLocked || (!guessedDate && person.id === 'groupleader-004')) return;

    if (dragStartPos.current) {
      const deltaX = Math.abs(e.clientX - dragStartPos.current.x);
      const deltaY = Math.abs(e.clientY - dragStartPos.current.y);

      // If movement is less than 5 pixels, consider it a click not a drag
      if (deltaX < 5 && deltaY < 5) {
        onClick?.(e);
      }

      dragStartPos.current = null;
    }
  };

  const handleSubmit = (birth, join, month) => {
    const isCorrect = guessDate(person.id, {
      birthYear: parseInt(birth),
      joinMonth: parseInt(month),
      joinYear: parseInt(join),
    });

    if (isCorrect) {
      notify(`${person.nameEn} unlocked.`, 5000);
    }
  };

  const handleFieldChange = (field, value) => {
    let newBirthYear = birthYear;
    let newJoinYear = joinYear;
    let newJoinMonth = joinMonth;

    if (field === 'birthYear') {
      setBirthYear(value);
      newBirthYear = value;
    } else if (field === 'joinYear') {
      setJoinYear(value);
      newJoinYear = value;
    } else if (field === 'joinMonth') {
      setJoinMonth(value);
      newJoinMonth = value;
    }

    // Auto-submit if all fields are now filled
    if (newBirthYear && newJoinYear && newJoinMonth) {
      handleSubmit(newBirthYear, newJoinYear, newJoinMonth);
    }
  };

  return (
    <div
      id={id}
      className={`w-[450px] min-w-[450px] h-[640px] min-h-[640px] bg-amber-200`}
    >
      <div
        onMouseDown={handleMouseDown}
        onClick={handleClick}
        className={
          guessedDate
            ? 'cursor-pointer hover:bg-white/40 p-3 transition-colors flex flex-col h-full'
            : 'flex flex-col h-full'
        }
      >
        {photo && (
          <div
            className={`w-full bg-amber-200 ${guessedDate ? 'opacity-100' : 'opacity-50'}`}
          >
            <img
              src={photo}
              alt={name}
              className="h-[470px] mx-auto object-cover "
            />
          </div>
        )}
        <div
          className={`flex-1 flex flex-col justify-end ${disabled ? 'pb-8' : ''}`}
        >
          <div className={`${guessedDate ? 'opacity-100' : 'opacity-50'}`}>
            <div className="text-3xl text-black">
              <div className="font-chinese mt-4">
                {name} | {nameEn}
              </div>
              <div className="mt-2 text-lg text-gray-600 font-chinese">
                {title || defaultTitle} {details && `。${details}`}
              </div>
              <div className="text-sm text-gray-600">
                {titleEn || defaultTitleEn} {detailsEn && `. ${detailsEn}`}
              </div>
            </div>
          </div>
          <AnimatePresence>
            {!disabled && (
              <motion.div
                className="flex justify-between m-2 p-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <div className="flex gap-6 text-gray-500 items-center">
                  <div className="text-sm leading-tight">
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
                    <div
                      className="flex gap-1"
                      onClick={e => e.stopPropagation()}
                      onMouseDown={e => e.stopPropagation()}
                    >
                      <select
                        value={joinYear}
                        onChange={e =>
                          handleFieldChange('joinYear', e.target.value)
                        }
                        className="p-1 text-sm bg-gray-100 outline-none w-16"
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
                        className="p-1 text-sm bg-gray-100 outline-none w-16"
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
                <div className="flex gap-6 text-gray-500 items-center">
                  <div className="text-sm leading-tight">
                    <p className="font-chinese">生于</p>
                    <p>Birth Year</p>
                  </div>
                  {guessedDate ? (
                    <div className="text-2xl">
                      {personBirthYear ? personBirthYear : '?'}
                    </div>
                  ) : (
                    <div
                      onClick={e => e.stopPropagation()}
                      onMouseDown={e => e.stopPropagation()}
                    >
                      <select
                        value={birthYear}
                        onChange={e =>
                          handleFieldChange('birthYear', e.target.value)
                        }
                        className="p-1 text-sm bg-gray-100 outline-none"
                      >
                        <option value="">?</option>
                        {years.map(year => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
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
