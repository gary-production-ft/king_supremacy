import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { lazy, Suspense, type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { FilmGrain } from '@/components/media/FilmGrain';
import { MediaFrame } from '@/components/media/MediaFrame';
import { Vignette } from '@/components/media/Vignette';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { getMediaById } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { CINEMATIC_EASE } from '@/lib/motion';

const LazyCrownSlot = lazy(() => import('@/features/home/CrownStageSlot'));

const WORDMARK_LETTERS = ['K', 'I', 'N', 'G'] as const;

export function HeroSection(): ReactElement {
  const reducedMotion = useReducedMotion();
  const heroPortrait = getMediaById('media-hero-portrait');

  const handleExploreClick = (): void => {
    const target = document.getElementById('the-beginning');
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      aria-label="KING Documentary Opening"
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#080808] pt-20"
    >
      {/* 1. Black screen -> 2. Masked background portrait reveal */}
      {heroPortrait ? (
        <motion.div
          aria-hidden="false"
          initial={
            reducedMotion
              ? false
              : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.15, scale: 1.04 }
          }
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.72, scale: 1 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 1.15, delay: 0.15, ease: CINEMATIC_EASE }
          }
          className="absolute inset-0 z-[0]"
        >
          <MediaFrame
            media={heroPortrait}
            priority
            className="h-full w-full"
            imgClassName="object-cover object-center"
          />
        </motion.div>
      ) : null}

      <Vignette />
      <FilmGrain />

      {/* Center Editorial Framing */}
      <Container className="relative z-[30] my-auto flex flex-col items-center py-12 text-center">
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion ? { duration: 0 } : { duration: 0.6, delay: 0.75, ease: CINEMATIC_EASE }
          }
          className="mb-4 font-mono text-[11px] uppercase tracking-[0.32em] text-[#BFC1C5]"
        >
          <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
          BEYOND THE CROWN
        </motion.p>

        {/* 3. Staggered KING letter animation */}
        <h1 className="font-[family-name:var(--font-hero)] text-[clamp(4.5rem,18vw,13rem)] font-normal leading-[0.88] tracking-[0.16em] text-[#F2F0EC]">
          <span className="sr-only">KING</span>
          {WORDMARK_LETTERS.map((letter, index) => (
            <motion.span
              key={letter}
              aria-hidden="true"
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.75,
                      delay: 0.42 + index * 0.09,
                      ease: CINEMATIC_EASE,
                    }
              }
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        {/* 4. Subtitle */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion ? { duration: 0 } : { duration: 0.7, delay: 0.85, ease: CINEMATIC_EASE }
          }
          className="mt-6 max-w-lg text-sm leading-relaxed tracking-wide text-[#BFC1C5] sm:text-base"
        >
          An artist. A journey. An evolution.
        </motion.p>

        {/* Two Blueprint CTAs + Reserved 3D Crown Lazy Slot */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion ? { duration: 0 } : { duration: 0.7, delay: 1.0, ease: CINEMATIC_EASE }
          }
          className="mt-10 flex flex-col items-center gap-10"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="secondary" size="lg" onClick={handleExploreClick}>
              <span>Explore the journey</span>
              <ArrowDown className="h-4 w-4 text-[#9E2028]" aria-hidden="true" />
            </Button>
            <Link to="/discography">
              <Button variant="primary" size="lg">
                <span>Enter the discography</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <Suspense fallback={<Loader label="Preparing crown stage" className="py-4" />}>
            <LazyCrownSlot />
          </Suspense>
        </motion.div>
      </Container>

      {/* 6. Scroll indicator */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          reducedMotion ? { duration: 0 } : { duration: 0.7, delay: 1.15, ease: CINEMATIC_EASE }
        }
        className="relative z-[30] flex flex-col items-center gap-2 pb-6"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#BFC1C5]/75">
          Scroll
        </span>
        <span aria-hidden="true" className="h-6 w-[1px] bg-[#BFC1C5]/35" />
      </motion.div>
    </section>
  );
}
