import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';

interface VignetteProps {
  readonly className?: string;
}

export function Vignette({ className }: VignetteProps): ReactElement {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 z-[10]', className)}
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(8, 8, 8, 0.12) 0%, rgba(8, 8, 8, 0.65) 68%, rgba(8, 8, 8, 0.96) 100%)',
      }}
    />
  );
}
