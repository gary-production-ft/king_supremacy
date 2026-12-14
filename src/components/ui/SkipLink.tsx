import type { ReactElement } from 'react';

interface SkipLinkProps {
  readonly targetId?: string;
  readonly label?: string;
}

export function SkipLink({
  targetId = 'main-content',
  label = 'Skip to main content',
}: SkipLinkProps): ReactElement {
  return (
    <a
      href={`#${targetId}`}
      className="fixed left-4 top-4 z-[60] -translate-y-24 bg-[#F2F0EC] px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-transform focus:translate-y-0"
    >
      {label}
    </a>
  );
}
