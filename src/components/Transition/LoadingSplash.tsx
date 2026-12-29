import { useEffect, useState } from 'react';
import { DoodleStar } from '../Doodle/Doodles';

export function LoadingSplash() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 680);
    const hideTimer = window.setTimeout(() => setVisible(false), 1020);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={() => {
        setFading(true);
        window.setTimeout(() => setVisible(false), 200);
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fcf8f0] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-3 px-6">
        <div className="relative w-28 h-20 flex items-center justify-center">
          <svg viewBox="0 0 120 42" className="w-28 h-10 absolute bottom-2" fill="none" aria-hidden="true">
            <path
              d="M10 28c22-14 36 12 58-2s28-10 42 2"
              stroke="#382e2e"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="120"
              style={{ animation: 'draw-line 0.65s ease-out forwards' }}
            />
          </svg>
          <div className="anim-pencil absolute top-2 left-4">
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
              <path
                d="M10 26l4-14 14-6-6 14-12 6Z"
                fill="#f3c8d4"
                stroke="#382e2e"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path d="M10 26l5-2-3-3-2 5Z" fill="#382e2e" />
              <path d="M22 8l6 6" stroke="#382e2e" strokeWidth="1.6" />
            </svg>
          </div>
          <DoodleStar className="w-4 h-4 absolute top-1 right-4 anim-float" color="#f6e7b2" />
        </div>
        <p className="font-hand text-3xl text-[#382e2e] tracking-wide">
          opening my sketchbook…
        </p>
      </div>
    </div>
  );
}
