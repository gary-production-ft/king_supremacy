import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, type ReactElement, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  readonly children: ReactNode;
  readonly speed?: number;
  readonly className?: string;
}

/**
 * Scroll-scrubbed parallax container owned exclusively by GSAP + ScrollTrigger.
 * Do not attach Framer Motion transforms to the inner scrubbed element.
 */
export function ParallaxImage({
  children,
  speed = 12,
  className,
}: ParallaxImageProps): ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: -speed * 0.5 },
        {
          yPercent: speed * 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, container);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, speed]);

  return (
    <div ref={containerRef} className={cn('overflow-hidden', className)}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
