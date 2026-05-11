function SearchEvidence() {
  return (
    <div className="mb-6 text-center">
      <p className="mb-3 text-md text-gray-600 flex items-center justify-center gap-2">
        <input
          type="text"
          maxLength="2"
          className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <input
          type="text"
          maxLength="2"
          className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <span>—</span>
        <input
          type="text"
          maxLength="2"
          className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <input
          type="text"
          maxLength="2"
          className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <span>—</span>
        <input
          type="text"
          maxLength="2"
          className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <input
          type="text"
          maxLength="2"
          className="w-8 h-8 text-center border-hand-drawn focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
      </p>
      <p className="text-sm text-gray-500">Year - Month - Initials.</p>
    </div>
  );
}

export default SearchEvidence;
