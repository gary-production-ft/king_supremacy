import { motion } from 'framer-motion';
import type { ReactElement, ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createPageVariants } from '@/lib/motion';

interface PageTransitionProps {
  readonly children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps): ReactElement {
  const reducedMotion = useReducedMotion();
  const variants = createPageVariants(reducedMotion);

  return (
    <motion.div initial="initial" animate="enter" exit="exit" variants={variants}>
      {children}
    </motion.div>
  );
}
