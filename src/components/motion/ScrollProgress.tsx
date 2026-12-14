import { motion, useScroll } from 'framer-motion';
import type { ReactElement } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ScrollProgress(): ReactElement | null {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[45] h-[2px] bg-transparent"
    >
      <motion.div
        className="h-full origin-left bg-[#9E2028]"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
