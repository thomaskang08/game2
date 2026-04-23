const PositionCard = ({
  title,
  titleEn,
  photo,
  name,
  details,
  variant = 'default',
  isLocked = false,
}) => {
  const bgColors = {
    default: 'bg-amber-50',
    president: 'bg-amber-100',
    blue: 'bg-blue-100',
  };

  return (
    <div
      className={`${bgColors[variant]} border-4 border-amber-900 p-3 flex flex-col min-h-[140px] ${isLocked ? 'opacity-100' : 'opacity-100'}`}
    >
      <div className="mb-2">
        <div className="text-black font-bold text-sm mb-0.5">{title}</div>
        <div className="text-black text-xs opacity-70">{titleEn}</div>
      </div>

      <div className="flex gap-3 flex-1">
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
          {name && <div className="font-semibold mb-1">{name}</div>}
          {details && (
            <div className="space-y-0.5 opacity-80">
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

export default PositionCard;
