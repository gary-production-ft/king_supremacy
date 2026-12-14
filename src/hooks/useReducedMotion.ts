import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

/**
 * Unified reduced-motion hook.
 * Guarantees a strict boolean across Framer Motion, GSAP, and R3F consumers.
 */
export function useReducedMotion(): boolean {
  return Boolean(useFramerReducedMotion());
}
