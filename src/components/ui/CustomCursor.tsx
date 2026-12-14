import { useEffect, useRef, useState, type ReactElement } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CustomCursor(): ReactElement | null {
  const reducedMotion = useReducedMotion();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(pointer: fine)');
    setEnabled(mq.matches);

    const onChange = (e: MediaQueryListEvent): void => {
      setEnabled(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent): void => {
      const el = cursorRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${String(e.clientX)}px, ${String(e.clientY)}px, 0)`;
      el.style.opacity = '1';
    };

    const onMouseLeave = (): void => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] -ml-3 -mt-3 h-6 w-6 rounded-full border border-[#BFC1C5]/50 opacity-0 transition-opacity duration-200"
    >
      <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9E2028]" />
    </div>
  );
}
