import { motion } from 'framer-motion';
import type { ReactElement, ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createRevealVariants } from '@/lib/motion';

interface TextRevealProps {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly className?: string;
}

export function TextReveal({ children, delay = 0, className }: TextRevealProps): ReactElement {
  const reducedMotion = useReducedMotion();
  const variants = createRevealVariants(reducedMotion);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={variants}
      transition={reducedMotion ? { duration: 0 } : { delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
