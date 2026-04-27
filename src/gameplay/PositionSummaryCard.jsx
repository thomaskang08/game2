import { useRef } from 'react';
import { getTitleFromId } from '../store/usePersonStore';

const PositionSummaryCard = ({ person, onClick }) => {
  const {
    photo,
    name,
    nameEn,
    details,
    detailsEn,
    joinDate = 'N/A',
    // birthDate = 'N/A',
    isLocked = false,
    title,
    titleEn,
  } = person || {};
  const { title: defaultTitle, titleEn: defaultTitleEn } = getTitleFromId(
    person.id
  );

  const dragStartPos = useRef(null);

  const handleMouseDown = e => {
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleClick = e => {
    if (isLocked) return;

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

  return (
    <div
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      className={`p-3 w-[400px] min-w-[400px] flex flex-col min-h-[140px] ${isLocked ? 'opacity-50 border-hand-drawn' : 'border-hand-drawn opacity-100'} ${!isLocked ? 'cursor-pointer' : ''}`}
    >
      <div
        className={`flex items-center gap-3 flex-1 ${isLocked ? 'blur-xs' : ''}`}
      >
        {photo && (
          <div className="flex-shrink-0">
            <img
              src={photo}
              alt={name}
              className="w-24 h-32 object-cover border border-gray-400"
            />
          </div>
        )}

        <div className="flex-1 text-xl text-black">
          <div className="font-chinese mb-1">
            {name} | {nameEn}
          </div>
          <div className="mt-2 text-lg text-gray-600 font-chinese">
            {title || defaultTitle}。 {details && `${details}`}
          </div>
          <div className="text-sm text-gray-600">
            {titleEn || defaultTitleEn}. {detailsEn && `${detailsEn}`}
          </div>
        </div>
      </div>

      <div className="flex gap-4 text-gray-500 items-center mt-2 blur-sm">
        <div className="text-lg">
          <div className="font-chinese">加入日期</div>
          <div>Join Date</div>
        </div>
        <div className="text-2xl">{joinDate}</div>
      </div>
    </div>
  );
};

export default PositionSummaryCard;
