import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';

interface LoaderProps {
  readonly label?: string;
  readonly fullScreen?: boolean;
  readonly className?: string;
}

export function Loader({
  label = 'Loading documentary frame',
  fullScreen = false,
  className,
}: LoaderProps): ReactElement {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-4 bg-[#080808] text-[#BFC1C5]',
        fullScreen ? 'min-h-[60dvh] w-full' : 'py-12',
        className,
      )}
    >
      <div className="relative h-8 w-8" aria-hidden="true">
        <span className="absolute inset-0 rounded-full border border-[#BFC1C5]/20" />
        <span className="absolute inset-0 animate-spin rounded-full border-t border-[#9E2028]" />
      </div>
      <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]">
        {label}
      </span>
    </div>
  );
}
