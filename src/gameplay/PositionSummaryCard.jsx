import { getTitleFromId } from '../store/usePersonStore';

const PositionSummaryCard = ({ person, onClick }) => {
  const {
    photo,
    name,
    nameEn,
    details,
    joinDate = 'N/A',
    isLocked = false,
  } = person || {};
  const { title, titleEn } = getTitleFromId(person.id);

  return (
    <div
      onClick={isLocked ? undefined : onClick}
      className={`p-3  flex flex-col min-h-[140px] ${isLocked ? 'opacity-50 border-2' : 'border-hand-drawn opacity-100'} ${!isLocked ? 'cursor-pointer' : ''}`}
    >
      <div className={`flex gap-3 flex-1 ${isLocked ? 'blur-xs' : ''}`}>
        {photo && (
          <div className="flex-shrink-0">
            <img
              src={photo}
              alt={name}
              className="w-12 h-16 object-cover border border-gray-400"
            />
          </div>
        )}

        <div className="flex-1 text-lg text-black">
          <div className="font-chinese mb-1">
            {name} | {nameEn}
          </div>
          <div className="text-sm text-gray-600">
            <div>加入日期: {joinDate}</div>
            <div>Join Date:</div>
          </div>
        </div>
      </div>
      {details}
    </div>
  );
};

export default PositionSummaryCard;
