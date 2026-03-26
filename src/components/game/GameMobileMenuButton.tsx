import React from 'react';
import { cn } from '@/utils/cn';
import { useSound } from '@/hooks/useSound';

interface GameMobileMenuButtonProps {
  onClick: () => void;
  disabled?: boolean;
  theme: 'light' | 'dark';
  children: React.ReactNode;
  isActive?: boolean;
  className?: string;
}

export const GameMobileMenuButton: React.FC<GameMobileMenuButtonProps> = ({
  onClick,
  disabled,
  theme,
  children,
  isActive,
  className,
}) => {
  const { playSound } = useSound();

  const handleClick = () => {
    if (!disabled) {
      playSound('click2');
      onClick();
    }
  };

  if (isActive !== undefined) {
    // Toggle button style (e.g. experimental mode)
     return (
        <button
          onClick={handleClick}
          className={cn(
            "h-12 px-4 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-b-4 transition-all active:scale-95 active:border-b-2 active:translate-y-0.5 flex items-center justify-center gap-2",
            isActive
              ? "bg-purple-900 text-white border-purple-800"
              : "bg-slate-800 text-slate-400 border-slate-700",
            className
          )}
        >
          {children}
        </button>
     );
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        "h-12 px-4 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-b-4 transition-all active:scale-95 active:border-b-2 active:translate-y-0.5 disabled:opacity-50",
        theme === 'light'
          ? "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
          : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:border-slate-700",
        className
      )}
    >
      {children}
    </button>
  );
};
