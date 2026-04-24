import brownPaper from '../assets/brown-paper-text-space.jpg';
import crossInk from '../assets/plus-symbol-brush-stroke-typography-vector.png';
import tape from '../assets/tape.png';
import PositionCoverCard from './PositionCoverCard';
import { ALL_EVIDENCES } from '../store/useEvidenceStore';
import Book from '../components/Book';
import BookPage from '../components/BookPage';

export default function PositionBook({ person, onClose }) {
  const evidences = ALL_EVIDENCES[person.id] || [];

  const canFlip = person.followed;

  // Group evidences into pairs (2 per page)
  const evidencePages = [];
  for (let i = 0; i < evidences.length; i += 2) {
    evidencePages.push(evidences.slice(i, i + 2));
  }

  // Build all pages as an array
  const pages = [
    // Cover Page - Vintage Chinese Personnel File Style
    <div
      key="cover"
      className="w-full h-full p-8 flex flex-col relative overflow-hidden bg-[#d4c4a8]"
    >
      <img
        src={brownPaper}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      />
      {/* Top field - Number */}
      <div className="flex items-center mb-6 relative z-10">
        <span className="text-red-700 font-chinese text-sm">编号：</span>
        <div className="flex-1 border-b-2 border-red-700 ml-2 h-6"></div>
      </div>

      {/* Main title */}
      <div className="flex-1 flex items-center justify-center relative z-10 mb-6">
        <h1 className="text-red-700 font-chinese text-6xl font-bold tracking-wider text-center leading-tight">
          记事本
        </h1>
      </div>

      {/* Name field */}
      <div className="mb-8 relative z-10">
        <div className="flex items-center mb-6">
          <span className="text-red-700 font-chinese text-sm">姓名：</span>
          <div className="flex-1 border-b-2 border-red-700 ml-2 h-6 flex items-end">
            <span className="text-stone-800 text-3xl ml-2 font-chinese-zhi mb-[-8px]">
              {person.name}
            </span>
            <span className="text-2xl opacity-70 ml-2 mb-[-4px]">
              (Pastoral Staff)
            </span>
          </div>
        </div>
      </div>

      {/* Cross ink image */}
      <div className="absolute bottom-4 right-4 z-10">
        <img
          src={crossInk}
          alt=""
          className="w-32 h-32 object-contain opacity-90"
          style={{
            transform: person.followed ? 'rotate(0deg)' : 'rotate(45deg)',
            filter: person.followed
              ? 'brightness(0) saturate(100%) invert(15%) sepia(95%) saturate(1000%) hue-rotate(357deg) brightness(100%) contrast(120%)'
              : 'none',
          }}
        />
      </div>
    </div>,

    // Evidence Pages - 2 evidence items per page
    ...evidencePages.map((pagePair, pageIndex) => (
      <BookPage key={`evidence-page-${pageIndex}`}>
        <div className="h-full flex flex-col gap-20">
          {pagePair.map(evidence => (
            <div
              key={evidence.id}
              className={evidence.type === 'text' ? 'flex-1' : 'relative'}
            >
              {evidence.type === 'image' && evidence.imageUrl && (
                <>
                  <img
                    src={evidence.imageUrl}
                    alt={evidence.name}
                    className="w-full h-auto object-contain rotate-[1deg]"
                  />
                  <img
                    src={tape}
                    alt=""
                    className="absolute rotate-[-5deg] top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-auto object-contain z-10"
                    style={{
                      filter: 'sepia(0.4) saturate(0.2) brightness(0.5)',
                    }}
                  />
                </>
              )}
              {evidence.type === 'text' && evidence.text && (
                <div className="h-full ttext-stone-600 text-3xl italic rotate-[-2deg] border-stone-300 p-8">
                  {evidence.text}
                </div>
              )}
            </div>
          ))}
        </div>
      </BookPage>
    )),

    // Back Cover
    <div
      key="back-cover"
      className="w-full h-full p-8 flex items-center justify-center shadow-2xl relative bg-amber-900"
    >
      <img
        src={brownPaper}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      />
    </div>,
  ];

  return (
    <div className="relative w-full h-full">
      <Book
        pages={pages}
        canFlip={canFlip}
        onBackdropClick={onClose}
        width={800}
        height={800}
      />
      {!person.followed && (
        <PositionCoverCard person={person} className="absolute z-10 left-20" />
      )}
    </div>
  );
}
