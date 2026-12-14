import type { ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly as?: 'div' | 'section' | 'article';
}

export function Container({
  children,
  className,
  as: Component = 'div',
}: ContainerProps): ReactElement {
  return (
    <Component className={cn('mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12', className)}>
      {children}
    </Component>
  );
}
