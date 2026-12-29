import { useEffect, useState, type RefObject } from 'react';

/* ---------- Pure deterministic math helpers for SCROLL = PLAY ---------- */

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function segment(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Lightweight bell/focus curve: peaks at 1 when progress is near `center`
 * within half-width `radius`, tapering smoothly to 0 outside.
 */
export function focusWeight(progress: number, center: number, radius: number): number {
  const dist = Math.abs(progress - center);
  return clamp01(1 - dist / radius);
}

/* ---------- Active Navbar Section Observer ---------- */

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

/* ---------- Reversible GPU-friendly Scroll Progress Hook ---------- */

export function useScrollProgress(ref: RefObject<HTMLElement | null>): {
  progress: number;
  reducedMotion: boolean;
  isDesktop: boolean;
} {
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopMq = window.matchMedia('(min-width: 768px)');

    const syncFlags = () => {
      setReducedMotion(motionMq.matches);
      setIsDesktop(desktopMq.matches);
    };
    syncFlags();

    motionMq.addEventListener?.('change', syncFlags);
    desktopMq.addEventListener?.('change', syncFlags);

    if (motionMq.matches) {
      setProgress(1);
      return () => {
        motionMq.removeEventListener?.('change', syncFlags);
        desktopMq.removeEventListener?.('change', syncFlags);
      };
    }

    let raf = 0;
    const update = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) {
          // Non-pinned mobile view: track entry progress smoothly as element scrolls into view
          const enter = (window.innerHeight * 0.9 - rect.top) / (window.innerHeight * 0.75);
          setProgress(clamp01(enter));
          return;
        }
        setProgress(clamp01(-rect.top / scrollable));
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    return () => {
      motionMq.removeEventListener?.('change', syncFlags);
      desktopMq.removeEventListener?.('change', syncFlags);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [ref]);

  return { progress, reducedMotion, isDesktop };
}
