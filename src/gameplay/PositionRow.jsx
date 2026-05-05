const PositionRow = ({ title, titleEn, children, className }) => {
  return (
    <div className={`flex flex-col items-center gap-4 mb-[250px] ${className}`}>
      {title && (
        <div className="flex-shrink-0 text-center mb-10">
          <div className={`text-2xl font-bold text-black`}>{title}</div>
          <div className={`text-xl text-black opacity-75`}>{titleEn}</div>
        </div>
      )}
      <div className="flex-1 flex justify-center">{children}</div>
    </div>
  );
};

export default PositionRow;
