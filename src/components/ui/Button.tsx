import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'crimson';
type ButtonSize = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-[#F2F0EC]/30 bg-[#F2F0EC] text-[#080808] hover:bg-[#BFC1C5] hover:border-[#BFC1C5]',
  secondary:
    'border border-[#BFC1C5]/35 bg-transparent text-[#F2F0EC] hover:border-[#F2F0EC] hover:bg-[#151515]',
  ghost:
    'border border-transparent bg-transparent text-[#BFC1C5] hover:text-[#F2F0EC]',
  crimson:
    'border border-[#9E2028] bg-[#9E2028] text-[#F2F0EC] hover:bg-[#82181f] hover:border-[#82181f]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-11 px-6 py-2.5 text-xs tracking-[0.2em]',
  lg: 'min-h-12 px-8 py-3.5 text-xs tracking-[0.22em]',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps): ReactElement {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-3 font-sans font-medium uppercase transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40 cursor-pointer',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
