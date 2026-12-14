import { lazy, Suspense, useEffect, useRef, useState, type ReactElement } from 'react';
import { MediaFrame } from '@/components/media/MediaFrame';
import { Loader } from '@/components/ui/Loader';
import { WebGLErrorBoundary } from '@/components/ui/WebGLErrorBoundary';
import { getMediaById } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const LazyCrown3DScene = lazy(() => import('@/features/home/Crown3DScene'));

function canUse3DCrown(): boolean {
  if (typeof window === 'undefined') return false;
  // Mobile / coarse pointer or low-power device fallback
  if (window.matchMedia('(max-width: 767px)').matches) return false;
  if (typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 2) return false;

  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Lazy-loaded signature 3D crown slot with IntersectionObserver, tab-visibility pause,
 * reduced-motion / mobile / low-power / no-WebGL fallbacks, and ErrorBoundary.
 */
export function CrownStageSlot(): ReactElement | null {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true,
  );
  const [supports3D] = useState(() => canUse3DCrown());

  const crownMedia = getMediaById('media-crown-slot-placeholder');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || !supports3D) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasIntersected(true);
        }
      },
      { rootMargin: '160px', threshold: 0.05 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [reducedMotion, supports3D]);

  useEffect(() => {
    const onVisibilityChange = (): void => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  if (!crownMedia) return null;

  const staticFallback = (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <MediaFrame
        media={crownMedia}
        className="h-full w-full bg-transparent"
        imgClassName="object-contain"
        showPlaceholderBadge={false}
      />
      <span className="pointer-events-none absolute bottom-3 left-3 right-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC1C5]">
        Crown Emblem · Static
      </span>
    </div>
  );

  const shouldRender3D = !reducedMotion && supports3D && hasIntersected;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Signature Crown Stage"
      className="relative mx-auto flex aspect-square w-full max-w-[16rem] items-center justify-center border border-[#BFC1C5]/15 bg-[#151515]/55 sm:max-w-[18rem]"
    >
      {shouldRender3D ? (
        <WebGLErrorBoundary fallback={staticFallback}>
          <Suspense fallback={<Loader label="Loading 3D crown" className="py-4" />}>
            <div className="h-full w-full">
              <LazyCrown3DScene isActive={isVisible && isTabVisible} />
            </div>
            <span className="pointer-events-none absolute bottom-2 left-2 right-2 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-[#BFC1C5]">
              Procedural Stand-In · R3F
            </span>
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        staticFallback
      )}
    </div>
  );
}

export default CrownStageSlot;
