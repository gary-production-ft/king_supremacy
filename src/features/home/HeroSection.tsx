import { motion } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import { Container } from '@/components/layout/Container';
import { MediaFrame } from '@/components/media/MediaFrame';
import { Loader } from '@/components/ui/Loader';
import { WebGLErrorBoundary } from '@/components/ui/WebGLErrorBoundary';
import { getMediaById } from '@/data';
import { GlassKingFallback } from '@/features/home/hero/GlassKingTitle';
import { HeroActions } from '@/features/home/hero/HeroActions';
import { HeroVideoBackground } from '@/features/home/hero/HeroVideoBackground';
import { HERO_ANIMATION_CONFIG } from '@/features/home/hero/heroConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { CINEMATIC_EASE } from '@/lib/motion';

const LazyHeroWebGLStage = lazy(() => import('@/features/home/hero/HeroWebGLStage'));

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 2) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function HeroSection(): ReactElement {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true,
  );
  const [supportsWebGL] = useState(() => canUseWebGL());
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null);

  const crownFallbackMedia = getMediaById('media-crown-slot-placeholder');

  // Pause 3D & video when hero scrolls out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Pause when browser tab is backgrounded
  useEffect(() => {
    const onVisibilityChange = (): void => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (reducedMotion || event.pointerType === 'touch') return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    },
    [reducedMotion],
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }, []);

  const handleExploreClick = useCallback((): void => {
    const target = document.getElementById('the-beginning');
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [reducedMotion]);

  const shouldRenderWebGL = !reducedMotion && supportsWebGL;
  const isStageActive = isHeroVisible && isTabVisible;

  const fallbackIdentity = (
    <div className="relative z-[15] flex w-full flex-col items-center justify-center px-4">
      {crownFallbackMedia ? (
        <div className="mb-2 h-24 w-24 opacity-85 sm:h-28 sm:w-28">
          <MediaFrame
            media={crownFallbackMedia}
            className="h-full w-full bg-transparent"
            imgClassName="object-contain"
          />
        </div>
      ) : null}
      <GlassKingFallback />
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-label="KING Documentary Opening"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#080808] pt-20"
    >
      {/* 1. Full-screen live concert video + poster fallback + cinematic grading */}
      <HeroVideoBackground
        pointerRef={pointerRef}
        onVideoElementChange={setVideoElement}
        isHeroVisible={isStageActive}
      />

      {/* 2. Unified WebGL Stage (3D Chrome Crown + 3D Refractive Glass KING) */}
      {shouldRenderWebGL ? (
        <>
          <h1 className="sr-only">KING</h1>
          <div className="pointer-events-none absolute inset-0 z-[15]">
            <WebGLErrorBoundary fallback={fallbackIdentity}>
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <Loader label="Initializing cinematic stage" />
                  </div>
                }
              >
                <LazyHeroWebGLStage
                  isActive={isStageActive}
                  pointerRef={pointerRef}
                  videoElement={videoElement}
                />
              </Suspense>
            </WebGLErrorBoundary>
          </div>
        </>
      ) : (
        <div className="relative z-[15] my-auto flex w-full flex-col items-center justify-center pt-6">
          {fallbackIdentity}
        </div>
      )}

      {/* 3. Foreground Editorial Framing & CTAs */}
      <Container
        className={`relative z-[30] flex flex-col items-center pb-6 ${
          shouldRenderWebGL ? 'mt-auto pt-[44vh] sm:pt-[46vh]' : 'mt-6'
        }`}
      >
        <HeroActions onExploreClick={handleExploreClick} />
      </Container>

      {/* 4. Scroll Indicator */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: 0.7,
                delay: HERO_ANIMATION_CONFIG.scrollIndicatorDelay,
                ease: CINEMATIC_EASE,
              }
        }
        className="relative z-[30] flex flex-col items-center gap-2 pb-5"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#C5C7CA]">
          Scroll
        </span>
        <span aria-hidden="true" className="h-5 w-[1px] bg-[#C5C7CA]/35" />
      </motion.div>
    </section>
  );
}
