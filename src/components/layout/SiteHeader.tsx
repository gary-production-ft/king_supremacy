import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, type ReactElement } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';
import { CINEMATIC_EASE } from '@/lib/motion';
import { useAppStore } from '@/store/useAppStore';

const NAV_ITEMS = [
  { label: 'JOURNEY', to: '/journey' },
  { label: 'DISCOGRAPHY', to: '/discography' },
  { label: 'COLLABORATIONS', to: '/collaborations' },
  { label: 'VISUALS', to: '/visuals' },
  { label: 'LEGACY', to: '/legacy' },
] as const;

const SOCIAL_ITEMS = [
  {
    label: 'IG',
    name: 'KING on Instagram',
    href: 'https://www.instagram.com/ifeelking/',
  },
  {
    label: 'YT',
    name: 'KING on YouTube',
    href: 'https://www.youtube.com/channel/UCrtOnzd9dWH9lXTAB-64Hfg',
  },
  {
    label: 'SP',
    name: 'KING on Spotify',
    href: 'https://open.spotify.com/artist/5NHm4TU5Twz7owibYxJfFU',
  },
] as const;

export function SiteHeader(): ReactElement {
  const { isMobileMenuOpen, isScrolled, setMobileMenuOpen, setScrolled } = useAppStore();
  const reducedMotion = useReducedMotion();
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Sync scroll state
  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [setScrolled]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  // Focus trap, ESC key, and body scroll lock for mobile menu
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, setMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={reducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.7, delay: 0.9, ease: CINEMATIC_EASE }}
        className={cn(
          'fixed left-0 right-0 top-0 z-[40] transition-colors duration-300',
          isScrolled
            ? 'border-b border-[#BFC1C5]/15 bg-[#080808]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-16 items-center justify-between md:h-20">
          <Link
            to="/"
            className="font-display text-xl tracking-[0.28em] text-[#F2F0EC] transition-colors hover:text-[#BFC1C5] md:text-2xl"
          >
            KING
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 font-sans text-xs font-medium tracking-[0.22em] transition-colors',
                    isActive ? 'text-[#F2F0EC]' : 'text-[#BFC1C5] hover:text-[#F2F0EC]',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#9E2028]"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex" aria-label="Social channels">
            {SOCIAL_ITEMS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="inline-flex min-h-9 min-w-9 items-center justify-center font-mono text-[11px] tracking-[0.18em] text-[#BFC1C5]/80 transition-colors hover:text-[#F2F0EC]"
              >
                {social.label}
              </a>
            ))}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => {
              setMobileMenuOpen(true);
            }}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-[#F2F0EC] md:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.25, ease: CINEMATIC_EASE }}
            className="fixed inset-0 z-[50] flex flex-col justify-between bg-[#080808] px-6 py-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={() => {
                  setMobileMenuOpen(false);
                }}
                className="font-display text-xl tracking-[0.28em] text-[#F2F0EC]"
              >
                KING
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-[#F2F0EC] cursor-pointer"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="flex flex-col gap-6">
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => {
                    setMobileMenuOpen(false);
                  }}
                  className={({ isActive }) =>
                    cn(
                      'flex items-baseline gap-4 border-b border-[#BFC1C5]/12 pb-4 font-display text-3xl tracking-[0.12em] transition-colors',
                      isActive ? 'text-[#F2F0EC]' : 'text-[#BFC1C5] hover:text-[#F2F0EC]',
                    )
                  }
                >
                  <span className="font-mono text-xs text-[#9E2028]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[#BFC1C5]/15 pt-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#BFC1C5]/70">
                Channels
              </span>
              <div className="flex items-center gap-4">
                {SOCIAL_ITEMS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center font-mono text-xs tracking-[0.18em] text-[#BFC1C5] hover:text-[#F2F0EC]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
