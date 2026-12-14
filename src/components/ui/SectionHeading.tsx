import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly align?: 'left' | 'center';
  readonly className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps): ReactElement {
  return (
    <header
      className={cn(
        'space-y-4',
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className,
      )}
    >
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#BFC1C5]">
          <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-normal tracking-tight text-[#F2F0EC] md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-sm leading-relaxed text-[#BFC1C5] md:text-base">{description}</p>
      ) : null}
    </header>
  );
}
