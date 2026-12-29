import { useEffect, useRef, useState } from 'react';

/**
 * Subtle desktop-only tiny pencil/star cursor indicator.
 * Uses GPU translate3d only and automatically disables on touch devices
 * or when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setActive(true);
    document.documentElement.classList.add('has-custom-cursor');

    let raf = 0;
    let x = -100;
    let y = -100;

    const updatePosition = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      raf = 0;
    };

    const handleMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = window.requestAnimationFrame(updatePosition);
      }
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], [data-interactive="true"]'),
      );
      setHovering(interactive);
    };

    const handleLeave = () => {
      x = -100;
      y = -100;
      if (cursorRef.current) {
        cursorRef.current.style.transform = 'translate3d(-100px, -100px, 0)';
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[100] pointer-events-none will-change-transform"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      <div
        className="transition-transform duration-150 ease-out"
        style={{
          transform: `translate(-6px, -6px) scale(${hovering ? 1.28 : 1})`,
        }}
      >
        {hovering ? (
          <svg viewBox="0 0 28 28" className="w-6 h-6 drop-shadow-xs" fill="none">
            <path
              d="M14 2c.9 5.7 3.1 8.4 10 11.2-6.9 2.8-9.1 5.5-10 11.2-.9-5.7-3.1-8.4-10-11.2C10.9 10.4 13.1 7.7 14 2Z"
              fill="#f9e8a8"
              stroke="#3b2f2f"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path
              d="M4 4l6.5 16 2.6-6.2L19.5 11 4 4Z"
              fill="#f6c3d0"
              stroke="#3b2f2f"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
