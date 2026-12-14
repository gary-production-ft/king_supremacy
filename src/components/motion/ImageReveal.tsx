import { motion } from 'framer-motion';
import type { ReactElement, ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { CINEMATIC_EASE, MOTION_DURATION } from '@/lib/motion';

interface ImageRevealProps {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly className?: string;
}

export function ImageReveal({ children, delay = 0, className }: ImageRevealProps): ReactElement {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: MOTION_DURATION.slow, ease: CINEMATIC_EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
