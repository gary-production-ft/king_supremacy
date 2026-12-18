import { Volume2, VolumeX } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type RefObject,
} from 'react';
import { FilmGrain } from '@/components/media/FilmGrain';
import { Vignette } from '@/components/media/Vignette';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HERO_VIDEO_CONFIG } from '@/features/home/hero/heroConfig';

interface HeroVideoBackgroundProps {
  /**
   * Optional pointer offset (-1..1) for subtle cinematic parallax.
   */
  readonly pointerRef: RefObject<{ x: number; y: number }>;
  /**
   * Called when the underlying <video> element is ready to supply frames
   * (readyState >= 2) or falls back to null when unavailable/paused.
   */
  readonly onVideoElementChange?: (video: HTMLVideoElement | null) => void;
  /**
   * Whether the hero section is currently in the viewport.
   */
  readonly isHeroVisible: boolean;
}

/**
 * Full-screen edge-to-edge live concert video layer.
 * - Autoplays muted, looped, playsInline with preload="metadata".
 * - Renders a high-craft poster fallback while loading, when reduced-motion is enabled,
 *   or when /public/videos/king-live-hero.mp4 has not yet been supplied.
 * - Exposes explicit user-triggered audio toggle if the video has an audio stream.
 */
export function HeroVideoBackground({
  pointerRef,
  onVideoElementChange,
  isHeroVisible,
}: HeroVideoBackgroundProps): ReactElement {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const posterSrc = HERO_VIDEO_CONFIG.getPosterSrc();
  const posterAlt = HERO_VIDEO_CONFIG.getPosterAlt();

  const shouldPlayVideo = !reducedMotion && !videoFailed;

  // Sync video playback with hero visibility & tab visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldPlayVideo) return;

    if (isHeroVisible && document.visibilityState === 'visible') {
      void video.play().catch(() => {
        // Autoplay blocked by browser policy — poster remains gracefully visible
      });
    } else {
      video.pause();
    }
  }, [isHeroVisible, shouldPlayVideo]);

  // Subtle GPU-composited pointer parallax (disabled under reducedMotion)
  useEffect(() => {
    if (reducedMotion || !isHeroVisible) return;

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = (): void => {
      const target = pointerRef.current;
      currentX += (target.x * -12 - currentX) * 0.05;
      currentY += (target.y * -8 - currentY) * 0.05;

      if (parallaxLayerRef.current) {
        parallaxLayerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.04)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isHeroVisible, pointerRef, reducedMotion]);

  // Clean up video resource on unmount
  useEffect(() => {
    const video = videoRef.current;
    return () => {
      onVideoElementChange?.(null);
      if (video) {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
    };
  }, [onVideoElementChange]);

  const handleLoadedData = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setVideoReady(true);
    setVideoFailed(false);
    onVideoElementChange?.(video);
  }, [onVideoElementChange]);

  const handleVideoError = useCallback(() => {
    setVideoReady(false);
    setVideoFailed(true);
    onVideoElementChange?.(null);
  }, [onVideoElementChange]);

  const handleToggleSound = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().catch(() => {});
    }
  }, [isMuted]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[0] overflow-hidden bg-[#080808]"
      >
        <div
          ref={parallaxLayerRef}
          className="h-full w-full transition-opacity duration-700 will-change-transform"
          style={{ transform: 'scale(1.04)' }}
        >
          {/* Poster Fallback Layer — always present beneath video for zero layout shift */}
          {posterSrc ? (
            <img
              src={posterSrc}
              alt={posterAlt}
              decoding="sync"
              loading="eager"
              className={`h-full w-full object-cover object-[50%_24%] transition-opacity duration-700 ${
                videoReady && shouldPlayVideo ? 'opacity-0' : 'opacity-80'
              } contrast-[1.08] brightness-[0.82] saturate-[0.88]`}
            />
          ) : null}

          {/* Full-screen Concert Video Layer */}
          {shouldPlayVideo ? (
            <video
              ref={videoRef}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              poster={posterSrc}
              onLoadedData={handleLoadedData}
              onCanPlay={handleLoadedData}
              onError={handleVideoError}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                videoReady ? 'opacity-90' : 'opacity-0'
              } contrast-[1.08] brightness-[0.84] saturate-[0.92]`}
            >
              <source src={HERO_VIDEO_CONFIG.webmSrc} type="video/webm" />
              <source src={HERO_VIDEO_CONFIG.mp4Src} type="video/mp4" />
            </video>
          ) : null}
        </div>

        {/* Controlled cinematic atmospheric grading — keeps concert performance clearly visible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,8,0.68) 0%, rgba(8,8,8,0.18) 28%, rgba(8,8,8,0.22) 64%, rgba(8,8,8,0.88) 100%)',
          }}
        />
        {/* Subtle crimson stage-light edge depth */}
        <div
          className="absolute inset-0 opacity-30 mix-blend-screen"
          style={{
            background:
              'radial-gradient(ellipse 60% 45% at 50% 42%, rgba(158,32,40,0.22) 0%, transparent 72%)',
          }}
        />
      </div>

      <Vignette />
      <FilmGrain />

      {/* Explicit user-authorized audio toggle — only rendered when live video is active */}
      {videoReady && shouldPlayVideo ? (
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={isMuted ? 'Unmute concert audio' : 'Mute concert audio'}
          aria-pressed={!isMuted}
          className="fixed bottom-6 right-6 z-[35] inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C5C7CA]/25 bg-[#080808]/65 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2F0EC] backdrop-blur-md transition-colors hover:border-[#F2F0EC]/60 hover:bg-[#151515]/80 cursor-pointer"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#C5C7CA]" aria-hidden="true" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#9E2028]" aria-hidden="true" />
              <span>Sound On</span>
            </>
          )}
        </button>
      ) : null}
    </>
  );
}
