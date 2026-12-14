import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';

export function SiteFooter(): ReactElement {
  return (
    <footer className="border-t border-[#BFC1C5]/15 bg-[#080808] py-12">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-base tracking-[0.24em] text-[#F2F0EC]">KING</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5]">
            Artist Documentary Archive
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            to="/credits"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5] underline decoration-[#BFC1C5]/40 underline-offset-4 hover:text-[#F2F0EC]"
          >
            Credits &amp; Legal
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BFC1C5]">
            Verified-source architecture
          </p>
        </div>
      </Container>
    </footer>
  );
}
