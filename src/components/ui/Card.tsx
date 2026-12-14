import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant =
  | 'clean'
  | 'featured'
  | 'tinted-lime'
  | 'tinted-blue'
  | 'tinted-highlight';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  clean: 'bg-[#FFFFFF] rounded-2xl border border-[#E5E3DA] shadow-[0_2px_12px_rgba(32,32,32,0.04)]',
  featured: 'bg-[#FFFFFF] rounded-2xl border-2 border-[#242424] shadow-[4px_4px_0px_#242424]',
  'tinted-lime': 'bg-[#B9E769]/25 rounded-2xl border-2 border-[#242424] shadow-[3px_3px_0px_#242424]',
  'tinted-blue': 'bg-[#A8C7FA]/25 rounded-2xl border-2 border-[#242424] shadow-[3px_3px_0px_#242424]',
  'tinted-highlight': 'bg-[#FFD166]/25 rounded-2xl border-2 border-[#242424] shadow-[3px_3px_0px_#242424]',
};

const PADDING_CLASSES: Record<NonNullable<CardProps['padding']>, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  variant = 'clean',
  padding = 'md',
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={`${VARIANT_CLASSES[variant]} ${PADDING_CLASSES[padding]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
