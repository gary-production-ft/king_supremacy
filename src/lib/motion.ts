import type { Transition, Variants } from 'framer-motion';

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.28,
  base: 0.65,
  slow: 1.05,
  curtain: 1.2,
} as const;

export const CINEMATIC_TRANSITION: Transition = {
  duration: MOTION_DURATION.base,
  ease: CINEMATIC_EASE,
};

export function createRevealVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }

  return {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: CINEMATIC_TRANSITION,
    },
  };
}

export function createPageVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      initial: { opacity: 1 },
      enter: { opacity: 1, transition: { duration: 0 } },
      exit: { opacity: 1, transition: { duration: 0 } },
    };
  }

  return {
    initial: { opacity: 0 },
    enter: {
      opacity: 1,
      transition: { duration: 0.45, ease: CINEMATIC_EASE },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.25, ease: CINEMATIC_EASE },
    },
  };
}
