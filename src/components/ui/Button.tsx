import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'highlight'
  | 'outline'
  | 'brutal-outline'
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#B9E769] text-[#202020] font-semibold border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#242424] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#242424]',
  secondary:
    'bg-[#A8C7FA] text-[#202020] font-semibold border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#242424] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#242424]',
  highlight:
    'bg-[#FFD166] text-[#202020] font-semibold border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#242424] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#242424]',
  outline:
    'bg-[#FFFFFF] text-[#202020] font-medium border border-[#D8D5CB] hover:border-[#242424] hover:bg-[#F8F7F2] shadow-xs',
  'brutal-outline':
    'bg-[#FFFFFF] text-[#202020] font-semibold border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#242424] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#242424]',
  ghost:
    'bg-transparent text-[#202020] font-medium hover:bg-[#202020]/5 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
