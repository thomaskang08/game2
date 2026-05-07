import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getTitleFromId } from '../store/usePersonStore';
import usePersonStore from '../store/usePersonStore';
import { CheckIcon } from 'lucide-react';
import { useNotification } from '../hooks/useNotification';

const PositionSummaryCard = ({ person, onClick, id }) => {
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
  const { notify } = useNotification();
  const dragStartPos = useRef(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [birthYear, setBirthYear] = useState('');
  const [joinYear, setJoinYear] = useState('');
  const [joinMonth, setJoinMonth] = useState('');

  const years = Array.from({ length: 80 }, (_, i) => 1990 - i);
  const joinYears = Array.from({ length: 30 }, (_, i) => 2000 - i);
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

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

  const handleBottomClick = e => {
    if (isLocked || guessedDate) return;
    e.stopPropagation();

    if (dragStartPos.current) {
      const deltaX = Math.abs(e.clientX - dragStartPos.current.x);
      const deltaY = Math.abs(e.clientY - dragStartPos.current.y);

      // If movement is less than 5 pixels, consider it a click not a drag
      if (deltaX < 5 && deltaY < 5) {
        setIsDialogOpen(true);
      }

      dragStartPos.current = null;
    }
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
  };

  const handleSubmit = () => {
    const isCorrect = guessDate(person.id, {
      birthYear: parseInt(birthYear),
      joinMonth: parseInt(joinMonth),
      joinYear: parseInt(joinYear),
    });

    if (isCorrect) {
      notify(`Click to view ${person.name} for more details.`, 'success', 5000);
    }

    setIsDialogOpen(false);
  };

  return (
    <div
      id={id}
      className={`w-[450px] min-w-[450px] h-[640px] min-h-[640px] bg-amber-200 ${isLocked ? 'opacity-70' : 'opacity-100'}`}
    >
      <div
        onMouseDown={handleMouseDown}
        onClick={handleClick}
        className={
          !isLocked && (guessedDate || person.id !== 'groupleader-004')
            ? 'cursor-pointer hover:bg-white/40 p-3 transition-colors flex flex-col h-full'
            : 'blur-xs flex flex-col h-full'
        }
      >
        {photo && (
          <div className={`w-full bg-amber-200`}>
            <img
              src={photo}
              alt={name}
              className="h-[470px] mx-auto object-cover "
            />
          </div>
        )}
        <div className="flex-1 flex flex-col justify-end">
          <div>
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
          <div
            onMouseDown={handleMouseDown}
            onClick={handleBottomClick}
            className={`flex justify-between m-2 p-1 ${isLocked ? 'blur-xs' : ''} ${!isLocked && !guessedDate ? 'cursor-pointer hover:bg-amber-100' : ''}`}
          >
            <div className="flex gap-6 text-gray-500 items-center">
              <div className="text-sm leading-tight">
                <p className="font-chinese">加入日期</p>
                <p>Join Date</p>
              </div>
              <div className="text-2xl">
                {guessedDate && personJoinYear && personJoinMonth
                  ? `${personJoinYear}-${personJoinMonth.toString().padStart(2, '0')}`
                  : '?'}
              </div>
            </div>
            <div className="flex gap-6 text-gray-500 items-center">
              <div className="text-sm leading-tight">
                <p className="font-chinese">生于</p>
                <p>Birth Date</p>
              </div>
              <div className="text-2xl">
                {guessedDate && personBirthYear ? personBirthYear : '?'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isDialogOpen &&
        createPortal(
          <div
            className="fixed font-newspaper inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={handleDialogClose}
          >
            <div
              className="bg-white p-6 rounded-lg"
              onClick={e => e.stopPropagation()}
            >
              <div className="mb-6 text-lg flex flex-wrap items-center gap-2">
                <span>{nameEn}</span>
                <span>was born on</span>
                <select
                  value={birthYear}
                  onChange={e => setBirthYear(e.target.value)}
                  className="p-2 border border-gray-300 rounded"
                  required
                >
                  <option value="">Year</option>
                  {years.map(year => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <span>, and became a member on</span>
                <select
                  value={joinYear}
                  onChange={e => setJoinYear(e.target.value)}
                  className="p-2 border border-gray-300 rounded"
                  required
                >
                  <option value="">Year</option>
                  {joinYears.map(year => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <span>-</span>
                <select
                  value={joinMonth}
                  onChange={e => setJoinMonth(e.target.value)}
                  className="p-2 border border-gray-300 rounded"
                  required
                >
                  <option value="">Month</option>
                  {months.map((month, index) => (
                    <option key={month} value={index + 1}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>
              {birthYear && joinYear && joinMonth && (
                <div className="flex gap-2 justify-end">
                  <button type="submit" onClick={handleSubmit}>
                    <CheckIcon />
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default PositionSummaryCard;
