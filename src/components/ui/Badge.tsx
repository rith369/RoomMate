import type { ReactNode } from 'react';

export type BadgeVariant = 'lime' | 'blue' | 'highlight' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  brutal?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  lime: 'bg-[#B9E769] text-[#202020]',
  blue: 'bg-[#A8C7FA] text-[#202020]',
  highlight: 'bg-[#FFD166] text-[#202020]',
  neutral: 'bg-[#F8F7F2] text-[#202020]',
};

export function Badge({
  variant = 'neutral',
  brutal = false,
  className = '',
  children,
}: BadgeProps) {
  const borderStyle = brutal
    ? 'border-[1.5px] border-[#242424] shadow-[1.5px_1.5px_0px_#242424]'
    : 'border border-[#242424]/15';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold leading-none ${VARIANT_CLASSES[variant]} ${borderStyle} ${className}`}
    >
      {children}
    </span>
  );
}
