import { useEffect, type ReactElement } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { SkipLink } from '@/components/ui/SkipLink';

export function RootLayout(): ReactElement {
  const { pathname } = useLocation();

  // Scroll restoration on route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-[#080808] text-[#F2F0EC]">
      <CustomCursor />
      <SkipLink />
      <ScrollProgress />
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
