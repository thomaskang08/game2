import notepaperBg from '../assets/yellow-notepaper.jpg';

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
  return (
    <div
      className={`w-full h-full p-8 px-20 border-r border-stone-300 shadow-inner relative overflow-hidden bg-amber-50 ${className}`}
    >
      {bgImage && (
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: '100% auto',
            backgroundRepeat: 'repeat-y',
            backgroundPosition: 'top center',
            zIndex: 0,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
