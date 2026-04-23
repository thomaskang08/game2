import { useRef, useEffect, useState } from 'react';

export function PaintBorder({
  children,
  strokeWidth = 3,
  seed = 2,
  className,
  style,
}) {
  const id = `paint-${seed}`;
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const pad = 4;
  const w = size.width - pad * 2;
  const h = size.height - pad * 2;

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '1.5rem',
        ...style,
      }}
    >
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id={id}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9 0.1"
              numOctaves="1"
              seed={seed}
            />
            <feDisplacementMap
              in="SourceGraphic"
              scale={strokeWidth * 0.6}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {w > 0 && h > 0 && (
          <>
            <rect
              x={pad}
              y={pad}
              width={w}
              height={h}
              fill="none"
              stroke="#111"
              strokeWidth={strokeWidth}
              strokeLinecap="square"
            />
            <rect
              x={pad}
              y={pad}
              width={w}
              height={h}
              fill="none"
              stroke="#111"
              strokeWidth={strokeWidth * 0.4}
              strokeLinecap="square"
              opacity="0.5"
              filter={`url(#${id})`}
            />
          </>
        )}
      </svg>

      {children}
    </div>
  );
}
