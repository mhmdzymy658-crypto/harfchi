import React from 'react';
import { soundEngine } from '../../utils/sound';

type ButtonVariant = 'emerald' | 'amber' | 'sky' | 'violet' | 'rose' | 'cream';

interface Button3DProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg' | 'icon';
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  emerald:
    'bg-gradient-to-b from-emerald-400 to-emerald-600 border-b-4 border-emerald-800 text-white shadow-[0_6px_14px_rgba(16,185,129,0.32)] hover:brightness-105',
  amber:
    'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-b-4 border-amber-700 text-amber-950 shadow-[0_6px_14px_rgba(245,158,11,0.34)] hover:brightness-105',
  sky:
    'bg-gradient-to-b from-sky-400 to-sky-600 border-b-4 border-sky-800 text-white shadow-[0_6px_14px_rgba(14,165,233,0.3)] hover:brightness-105',
  violet:
    'bg-gradient-to-b from-violet-400 to-violet-600 border-b-4 border-violet-800 text-white shadow-[0_6px_14px_rgba(139,92,246,0.3)] hover:brightness-105',
  rose:
    'bg-gradient-to-b from-rose-400 to-rose-600 border-b-4 border-rose-800 text-white shadow-[0_6px_14px_rgba(244,63,94,0.3)] hover:brightness-105',
  cream:
    'bg-gradient-to-b from-[#FFFDF7] to-[#F7E7C4] border-b-4 border-[#C89B54] text-[#4A2C16] shadow-[0_4px_10px_rgba(120,53,15,0.14)] hover:brightness-[1.02]',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs sm:text-sm rounded-xl gap-1.5 min-h-[38px]',
  md: 'px-5 py-2.5 text-sm sm:text-base rounded-2xl gap-2 min-h-[44px]',
  lg: 'px-7 py-3.5 text-base sm:text-lg rounded-2xl gap-2.5 min-h-[54px]',
  icon: 'w-11 h-11 rounded-2xl p-0 flex items-center justify-center',
};

export const Button3D: React.FC<Button3DProps> = ({
  variant = 'amber',
  size = 'md',
  className = '',
  onClick,
  disabled,
  children,
  ...rest
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      soundEngine.playClick();
    }
    onClick?.(e);
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center font-bold whitespace-nowrap select-none transition-transform duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 active:translate-y-[3px] active:border-b-0 disabled:opacity-55 disabled:cursor-not-allowed disabled:active:translate-y-0 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {/* Subtle glossy top edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-1 h-1.5 rounded-full bg-white/30"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
