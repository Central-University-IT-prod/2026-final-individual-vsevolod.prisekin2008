import React from 'react';
import { cn } from '@/utils/cn';
import { useSound } from '@/hooks/useSound';

interface GameDevButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  theme: 'light' | 'dark';
  variant?: 'default' | 'danger' | 'primary';
}

export const GameDevButton: React.FC<GameDevButtonProps> = ({
  theme,
  variant = 'default',
  className,
  children,
  onClick,
  ...props
}) => {
  const { playSound } = useSound();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!props.disabled) {
      playSound('click2');
      onClick?.(e);
    }
  };

  const getVariantClasses = () => {
    if (variant === 'danger') {
      return "bg-rose-500 text-white border-rose-700 hover:bg-rose-600";
    }
    if (variant === 'primary') {
      return "bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600";
    }
    return theme === 'light'
      ? "bg-slate-200 text-slate-500 border-slate-300 hover:bg-slate-300"
      : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700";
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "h-7 px-3 rounded-lg text-[10px] font-black uppercase tracking-widest border-b-2 transition-all active:border-b-0 active:translate-y-0.5 shadow-sm flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed",
        getVariantClasses(),
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
