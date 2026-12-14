import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState, type ReactElement } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { FilmGrain } from '@/components/media/FilmGrain';
import { MediaFrame } from '@/components/media/MediaFrame';
import { Vignette } from '@/components/media/Vignette';
import { PageTransition } from '@/components/motion/PageTransition';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { chapters, getMediaById } from '@/data';
import { ChapterCard } from '@/features/timeline/ChapterCard';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';
import { useAppStore } from '@/store/useAppStore';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

export function JourneyPage(): ReactElement {
  usePageMeta({
    title: 'The Journey — KING Documentary',
    description: 'Ten chronological chapters tracing KING from first notes to beyond music.',
    path: '/journey',
  });
  const reducedMotion = useReducedMotion();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const setActiveChapterId = useAppStore((s) => s.setActiveChapterId);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_MEDIA_QUERY).matches : false,
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const pinSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollBoundsRef = useRef<{ start: number; end: number } | null>(null);

  const useHorizontalPin = isDesktop && !reducedMotion;

  // Watch viewport breakpoint for horizontal vs vertical mode
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const update = (): void => {
      setIsDesktop(mq.matches);
    };
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
    };
  }, []);

  // Sync initial hash deep link (e.g. /journey#champagne-talk)
  useEffect(() => {
    if (!hash) return;
    const slug = hash.replace(/^#/, '');
    const index = chapters.findIndex((c) => c.slug === slug);
    if (index >= 0) {
      setActiveIndex(index);
      const targetChapter = chapters[index];
      if (targetChapter) setActiveChapterId(targetChapter.id);

      if (!useHorizontalPin) {
        const el = document.getElementById(slug);
        el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }, [hash, reducedMotion, setActiveChapterId, useHorizontalPin]);

  // GSAP ScrollTrigger horizontal pin on desktop (when !reducedMotion)
  useEffect(() => {
    const pinEl = pinSectionRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !trackEl || !useHorizontalPin) return;

    const ctx = gsap.context(() => {
      const totalScrollWidth = (): number => Math.max(0, trackEl.scrollWidth - window.innerWidth);

      gsap.to(trackEl, {
        x: () => -totalScrollWidth(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          end: () => `+=${String(totalScrollWidth())}`,
          onRefresh: (self) => {
            scrollBoundsRef.current = { start: self.start, end: self.end };
          },
          onUpdate: (self) => {
            scrollBoundsRef.current = { start: self.start, end: self.end };
            const nextIndex = Math.min(
              chapters.length - 1,
              Math.max(0, Math.round(self.progress * (chapters.length - 1))),
            );
            setActiveIndex(nextIndex);
            const ch = chapters[nextIndex];
            if (ch) setActiveChapterId(ch.id);
          },
        },
      });
    }, pinEl);

    return () => {
      scrollBoundsRef.current = null;
      ctx.revert();
    };
  }, [setActiveChapterId, useHorizontalPin]);

  const handleSelectChapter = (index: number): void => {
    const chapter = chapters[index];
    if (!chapter) return;

    setActiveIndex(index);
    setActiveChapterId(chapter.id);
    void navigate(`/journey#${chapter.slug}`, { replace: true });

    if (useHorizontalPin && scrollBoundsRef.current) {
      const bounds = scrollBoundsRef.current;
      const progress = chapters.length > 1 ? index / (chapters.length - 1) : 0;
      const targetY = bounds.start + (bounds.end - bounds.start) * progress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(chapter.slug);
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const backdropMedia =
    getMediaById(activeChapter?.featuredMediaId ?? null) ??
    getMediaById('media-hero-portrait');

  return (
    <PageTransition>
      <section className="bg-[#080808] pt-28 md:pt-32">
        <Container className="pb-10">
          <SectionHeading
            eyebrow="Documentary Timeline"
            title="The Journey"
            description="Ten chapters charting the artistic arc. Chapters without verified primary sources display an editorial research state."
          />

          {/* Direct Keyboard-Accessible Chapter Index */}
          <nav
            aria-label="Chapter navigation"
            className="mt-10 flex flex-wrap gap-2 border-y border-[#BFC1C5]/15 py-4"
          >
            {chapters.map((chapter, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    handleSelectChapter(idx);
                  }}
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    'inline-flex min-h-10 items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer',
                    active
                      ? 'border-[#9E2028] bg-[#151515] text-[#F2F0EC]'
                      : 'border-[#BFC1C5]/15 bg-transparent text-[#BFC1C5] hover:border-[#BFC1C5]/40 hover:text-[#F2F0EC]',
                  )}
                >
                  <span className={active ? 'text-[#F2F0EC]' : 'text-[#BFC1C5]/80'}>
                    {String(chapter.order).padStart(2, '0')}
                  </span>
                  <span>{chapter.title}</span>
                </button>
              );
            })}
          </nav>
        </Container>

        {useHorizontalPin ? (
          <div ref={pinSectionRef} className="relative h-[85dvh] min-h-[560px] w-full overflow-hidden">
            {/* Background crossfade */}
            {backdropMedia ? (
              <div className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-700">
                <MediaFrame
                  media={backdropMedia}
                  className="h-full w-full"
                  showPlaceholderBadge={false}
                />
              </div>
            ) : null}
            <Vignette />
            <FilmGrain />

            <div
              ref={trackRef}
              className="relative z-[30] flex h-full items-center gap-8 px-12 will-change-transform"
            >
              {chapters.map((chapter, idx) => (
                <div key={chapter.id} className="h-[72dvh] w-[78vw] max-w-[68rem] shrink-0">
                  <ChapterCard chapter={chapter} isActive={idx === activeIndex} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Container className="space-y-8 pb-24">
            {chapters.map((chapter, idx) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                isActive={idx === activeIndex}
              />
            ))}
          </Container>
        )}
      </section>
    </PageTransition>
  );
}

export default JourneyPage;
