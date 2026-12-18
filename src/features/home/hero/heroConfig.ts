import { getMediaById } from '@/data';

/**
 * Centralized configuration for the KING — BEYOND THE CROWN Hero.
 * All asset paths, palette tokens, 3D crown proportions, typography settings,
 * and GSAP entrance timings live here rather than being hardcoded in components.
 */
export const HERO_PALETTE = {
  obsidian: '#080808',
  charcoal: '#151515',
  chrome: '#C5C7CA',
  ivory: '#F2F0EC',
  crimson: '#9E2028',
} as const;

export const HERO_VIDEO_CONFIG = {
  mp4Src: '/videos/king-live-hero.mp4',
  webmSrc: '/videos/king-live-hero.webm',
  /**
   * Approved poster fallback resolved from the canonical asset manifest.
   * When /public/videos/king-live-hero.mp4 is supplied, it plays automatically
   * on top of this poster frame.
   */
  getPosterSrc: (): string => getMediaById('media-hero-portrait')?.src ?? '',
  getPosterAlt: (): string =>
    getMediaById('media-hero-portrait')?.alt ??
    'KING performing live on stage — Beyond the Crown',
} as const;

export const HERO_TYPOGRAPHY_CONFIG = {
  wordmark: 'KING',
  letters: ['K', 'I', 'N', 'G'] as const,
  eyebrow: 'BEYOND THE CROWN',
  tagline: 'An artist. A journey. An evolution.',
  /**
   * Responsive display scale occupying ~70-85% of hero width on desktop.
   */
  fallbackClamp: 'clamp(5.5rem, 22vw, 19.5rem)',
  /**
   * 3D extruded glass geometry proportions.
   */
  glass3D: {
    letterHeight: 1.55,
    letterDepth: 0.24,
    bevelThickness: 0.055,
    bevelSize: 0.032,
    bevelSegments: 5,
    letterSpacing: 0.16,
    transmission: 0.94,
    thickness: 0.72,
    ior: 1.52,
    chromaticAberration: 0.045,
    roughness: 0.055,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  },
} as const;

export const HERO_CROWN_CONFIG = {
  baseRadius: 0.88,
  bandHeight: 0.22,
  primarySpires: 4,
  totalSpires: 8,
  rotationSpeed: 0.24, // radians per second (delta-time based)
  floatAmplitude: 0.045,
  floatFrequency: 0.85,
  tiltAmplitude: 0.035,
  pointerTiltStrength: 0.14,
  positionY: {
    desktop: 1.24,
    tablet: 1.18,
    mobile: 1.06,
  },
  scale: {
    desktop: 0.74,
    tablet: 0.64,
    mobile: 0.54,
  },
} as const;

export const HERO_ANIMATION_CONFIG = {
  crownRevealDelay: 0.1,
  crownRevealDuration: 1.35,
  cameraApproachDuration: 1.65,
  titleStartDelay: 0.45,
  letterStagger: 0.075,
  letterRevealDuration: 1.15,
  editorialDelay: 0.95,
  ctaDelay: 1.12,
  scrollIndicatorDelay: 1.35,
} as const;

export const HERO_RESPONSIVE_CONFIG = {
  maxDprDesktop: 1.75,
  maxDprMobile: 1.25,
  mobileBreakpointPx: 768,
  tabletBreakpointPx: 1024,
} as const;
