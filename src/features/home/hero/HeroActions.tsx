import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { CINEMATIC_EASE } from '@/lib/motion';
import { HERO_ANIMATION_CONFIG, HERO_TYPOGRAPHY_CONFIG } from '@/features/home/hero/heroConfig';

interface HeroActionsProps {
  readonly onExploreClick: () => void;
}

/**
 * Editorial framing, tagline, and primary documentary CTAs.
 */
export function HeroActions({ onExploreClick }: HeroActionsProps): ReactElement {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative z-[30] flex flex-col items-center text-center">
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.65, delay: HERO_ANIMATION_CONFIG.editorialDelay, ease: CINEMATIC_EASE }
        }
        className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#C5C7CA]"
      >
        <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
        {HERO_TYPOGRAPHY_CONFIG.eyebrow}
      </motion.p>

      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: 0.7,
                delay: HERO_ANIMATION_CONFIG.editorialDelay + 0.1,
                ease: CINEMATIC_EASE,
              }
        }
        className="mt-3 max-w-lg rounded-full border border-[#F2F0EC]/12 bg-[#080808]/55 px-5 py-2 text-sm leading-relaxed tracking-wide text-[#F2F0EC] backdrop-blur-md sm:text-base"
      >
        {HERO_TYPOGRAPHY_CONFIG.tagline}
      </motion.p>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.7, delay: HERO_ANIMATION_CONFIG.ctaDelay, ease: CINEMATIC_EASE }
        }
        className="mt-7 flex flex-wrap items-center justify-center gap-4"
      >
        <Button
          variant="secondary"
          size="lg"
          onClick={onExploreClick}
          className="bg-[#080808]/60 backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span>Explore the journey</span>
          <ArrowDown className="h-4 w-4 text-[#9E2028]" aria-hidden="true" />
        </Button>

        <Link to="/discography">
          <Button
            variant="primary"
            size="lg"
            className="transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span>Enter the discography</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
