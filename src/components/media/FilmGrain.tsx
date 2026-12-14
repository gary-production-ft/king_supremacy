import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';

interface FilmGrainProps {
  readonly className?: string;
}

/**
 * Subtle, non-animated 35mm-inspired grain texture overlay.
 * Uses inline SVG noise at very low opacity to preserve performance and contrast.
 */
export function FilmGrain({ className }: FilmGrainProps): ReactElement {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-[20] opacity-[0.035] mix-blend-overlay',
        className,
      )}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
