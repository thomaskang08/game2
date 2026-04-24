const PositionSummaryCard = ({
  title,
  titleEn,
  photo,
  name,
  details,
  isLocked = false,
  onClick,
}) => {
  return (
    <div
      onClick={isLocked ? undefined : onClick}
      className={`p-3  flex flex-col min-h-[140px] ${isLocked ? 'opacity-50 border-2' : 'border-hand-drawn opacity-100'} ${!isLocked ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className={`mb-2 ${isLocked ? 'blur-sm' : ''}`}>
        <div className="text-black font-bold text-sm mb-0.5 font-chinese">
          {title}
        </div>
        <div className="text-black text-xs opacity-70">{titleEn}</div>
      </div>

      <div className={`flex gap-3 flex-1 ${isLocked ? 'blur-sm' : ''}`}>
        {photo && (
          <div className="flex-shrink-0">
            <img
              src={photo}
              alt={name}
              className="w-12 h-16 object-cover border border-gray-400"
            />
          </div>
        )}

        <div className="flex-1 text-xs text-black">
          {name && <div className="font-chinese mb-1">{name}</div>}
          {details && (
            <div className="space-y-0.5 opacity-80 font-chinese">
              {details.map((detail, idx) => (
                <div key={idx}>{detail}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PositionSummaryCard;
