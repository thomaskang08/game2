import { useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import brownPaper from '../assets/brown-paper-text-space.jpg';
import crossInk from '../assets/plus-symbol-brush-stroke-typography-vector.png';
import PositionCoverCard from './PositionCoverCard';
import { X } from 'lucide-react';

export default function PositionBook({ person, onClose }) {
  const bookRef = useRef();

  const canFlip = person.followed;

  return (
    <div className="h-full flex flex-col items-center justify-center overflow-hidden relative gap-4">
      <HTMLFlipBook
        ref={bookRef}
        width={800}
        height={800}
        size="stretch"
        minWidth={300}
        maxWidth={800}
        minHeight={400}
        maxHeight={1200}
        drawShadow={true}
        flippingTime={1000}
        usePortrait={true}
        startZIndex={20}
        maxShadowOpacity={0.5}
        showCover={true}
        mobileScrollSupport={true}
        className="demo-book"
        clickEventForward={!canFlip}
        swipeDistance={canFlip ? 30 : 0}
        disableFlipByClick={!canFlip}
      >
        {/* Cover Page - Vintage Chinese Personnel File Style */}
        <div className="page p-8 flex flex-col relative overflow-hidden bg-[#d4c4a8]">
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

            {/* Table header */}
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
        </div>

        {/* Page 1 */}
        <div className="page p-8 border-r border-stone-300 shadow-inner bg-amber-50">
          <div>
            <h2 className="text-2xl font-chinese mb-4 text-stone-800">
              基本信息
            </h2>
            <div className="space-y-3 text-stone-700">
              <p className="font-chinese">姓名：{person.name}</p>
              <p className="font-chinese">职位：{person.title}</p>
              <p className="text-sm opacity-70">Position: {person.titleEn}</p>
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="page p-8 border-r border-stone-300 shadow-inner bg-amber-50">
          <div>
            <h2 className="text-2xl font-chinese mb-4 text-stone-800">
              详细资料
            </h2>
            <div className="space-y-2 text-stone-700 text-sm">
              <p className="font-chinese">{person?.details}</p>
            </div>
          </div>
        </div>

        {/* Page 3 */}
        <div className="page p-8 border-r border-stone-300 shadow-inner bg-amber-50">
          <div>
            <h2 className="text-2xl font-chinese mb-4 text-stone-800">备注</h2>
            <div className="text-stone-600 text-sm space-y-4">
              <p className="font-chinese">
                此档案包含该人员的基本信息和相关记录。
              </p>
              <p className="font-chinese">更多信息正在收集中...</p>
            </div>
          </div>
        </div>

        {/* Page 4 */}
        <div className="page p-8 border-r border-stone-300 shadow-inner bg-amber-50">
          <div>
            <h2 className="text-2xl font-chinese mb-4 text-stone-800">
              调查进展
            </h2>
            <div className="space-y-3 text-stone-700 text-sm">
              <div className="border-l-2 border-stone-400 pl-3 font-chinese">
                <p className="font-semibold">初步调查</p>
                <p className="text-xs opacity-70">Status: In Progress</p>
              </div>
              <div className="border-l-2 border-stone-400 pl-3 font-chinese">
                <p className="font-semibold">证据收集</p>
                <p className="text-xs opacity-70">Status: Pending</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back Cover */}
        <div className="page p-8 flex items-center justify-center shadow-2xl relative bg-amber-900">
          <img
            src={brownPaper}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ zIndex: 0 }}
          />
        </div>
      </HTMLFlipBook>
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-2 left-4 z-50 w-10 h-10 bg-stone-700 hover:bg-stone-600 text-white rounded-full flex items-center justify-center text-xl border border-stone-500"
      >
        <X className="w-4 h-4" />
      </button>
      {!person.followed && (
        <PositionCoverCard person={person} className="absolute z-10 left-2" />
      )}
    </div>
  );
}
