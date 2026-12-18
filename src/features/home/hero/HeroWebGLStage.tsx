import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useState, type ReactElement, type RefObject } from 'react';
import * as THREE from 'three';
import { Crown3D } from '@/features/home/hero/Crown3D';
import { GlassKing3D } from '@/features/home/hero/GlassKingTitle';
import { HeroLighting } from '@/features/home/hero/HeroLighting';
import {
  HERO_ANIMATION_CONFIG,
  HERO_CROWN_CONFIG,
  HERO_RESPONSIVE_CONFIG,
  HERO_VIDEO_CONFIG,
} from '@/features/home/hero/heroConfig';

type ViewportTier = 'mobile' | 'tablet' | 'desktop';

function getViewportTier(): ViewportTier {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < HERO_RESPONSIVE_CONFIG.mobileBreakpointPx) return 'mobile';
  if (w < HERO_RESPONSIVE_CONFIG.tabletBreakpointPx) return 'tablet';
  return 'desktop';
}

interface CameraRigProps {
  readonly tier: ViewportTier;
}

function CameraRig({ tier }: CameraRigProps): null {
  const { camera } = useThree();

  useEffect(() => {
    const targetZ = tier === 'mobile' ? 6.6 : tier === 'tablet' ? 5.6 : 4.85;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        camera.position,
        { z: targetZ + 1.15, y: 0.45 },
        {
          z: targetZ,
          y: 0.18,
          duration: HERO_ANIMATION_CONFIG.cameraApproachDuration,
          ease: 'power2.out',
        },
      );
    });

    return () => {
      ctx.revert();
    };
  }, [camera, tier]);

  return null;
}

interface HeroWebGLStageProps {
  readonly isActive: boolean;
  readonly pointerRef: RefObject<{ x: number; y: number }>;
  readonly videoElement: HTMLVideoElement | null;
}

/**
 * Single unified WebGL canvas rendering both the 3D Chrome Crown and the
 * 3D Refractive Glass KING wordmark, synchronized with the live concert video.
 */
export function HeroWebGLStage({
  isActive,
  pointerRef,
  videoElement,
}: HeroWebGLStageProps): ReactElement {
  const [tier, setTier] = useState<ViewportTier>(() => getViewportTier());
  const [posterTexture, setPosterTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const onResize = (): void => {
      setTier(getViewportTier());
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Load poster texture for glass refraction fallback when video is not yet active
  useEffect(() => {
    const posterSrc = HERO_VIDEO_CONFIG.getPosterSrc();
    if (!posterSrc) return;

    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.load(posterSrc, (tex) => {
      if (cancelled) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      setPosterTexture(tex);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      posterTexture?.dispose();
    };
  }, [posterTexture]);

  // Bind live HTML5 <video> to a THREE.VideoTexture when available
  const videoTexture = useMemo(() => {
    if (!videoElement) return null;
    const tex = new THREE.VideoTexture(videoElement);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    return tex;
  }, [videoElement]);

  useEffect(() => {
    return () => {
      videoTexture?.dispose();
    };
  }, [videoTexture]);

  const refractionTexture = videoTexture ?? posterTexture;

  const crownY = HERO_CROWN_CONFIG.positionY[tier];
  const crownScale = HERO_CROWN_CONFIG.scale[tier];
  const titleY = tier === 'mobile' ? -0.1 : -0.16;
  const titleScale = tier === 'mobile' ? 0.68 : tier === 'tablet' ? 0.88 : 1.06;
  const maxDpr =
    tier === 'mobile'
      ? HERO_RESPONSIVE_CONFIG.maxDprMobile
      : HERO_RESPONSIVE_CONFIG.maxDprDesktop;

  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={isActive ? 'always' : 'demand'}
      camera={{ position: [0, 0.18, 4.85], fov: 38, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      aria-label="3D Chrome Crown and Refractive Glass KING Identity"
    >
      <CameraRig tier={tier} />
      <HeroLighting isActive={isActive} />
      <Crown3D
        isActive={isActive}
        pointerRef={pointerRef}
        positionY={crownY}
        targetScale={crownScale}
      />
      <GlassKing3D
        isActive={isActive}
        pointerRef={pointerRef}
        refractionTexture={refractionTexture}
        positionY={titleY}
        targetScale={titleScale}
      />
    </Canvas>
  );
}

export default HeroWebGLStage;
