import notepaperBg from '../assets/images/yellow-notepaper.jpg';
import { useBookContext } from './BookContext';

/**
 * Generic book page component with notepaper background
 * @param {Object} props
 * @param {React.ReactNode} props.children - Page content
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.bgImage - Background image (defaults to yellow notepaper)
 */
export default function BookPage({
  children,
  className = '',
  bgImage = notepaperBg,
}) {
  const bookContext = useBookContext();

  const handleClick = direction => {
    if (direction === 'prev') {
      bookContext.prevPage();
    } else {
      bookContext.nextPage();
    }
  };

  return (
    <div
      className={`w-full h-full p-8 px-20 border-r border-stone-300 shadow-inner relative overflow-hidden bg-amber-50 ${className}`}
    >
      {bgImage && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: '100% auto',
            backgroundRepeat: 'repeat-y',
            backgroundPosition: 'top center',
            zIndex: 0,
          }}
        />
      )}

      <div className="h-full">{children}</div>

      {bookContext?.canFlip && (
        <>
          {bookContext.currentPage > 0 && (
            <div
              className="absolute left-0 top-0 bottom-0 w-1/2 z-20 cursor-left"
              onClick={() => handleClick('prev')}
            />
          )}
          {bookContext.currentPage < bookContext.totalPages - 1 && (
            <div
              className="absolute right-0 top-0 bottom-0 w-1/2 z-20 cursor-right"
              onClick={() => handleClick('next')}
            />
          )}
        </>
      )}
    </div>
  );
}
