import * as React from 'react';
import { cn } from '@/utils/cn';
import { useSound } from '@/hooks/useSound';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

/**
 * Basic button component with variant and state support.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, onClick, ...props }, ref) => {
    const { playSound } = useSound();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled && !isLoading) {
        playSound('click2');
        onClick?.(e);
      }
    };

    const variants = {
      primary: cn(
        'bg-[var(--accent-color)] border-b-4 border-[var(--accent-hover-color)] shadow-sm active:border-b-0 active:translate-y-[2px]',
        'data-[theme=light]:text-white data-[theme=dark]:text-slate-950',
        'hover:bg-[var(--accent-hover-color)]'
      ),
      secondary: 'bg-[var(--border-color)] border-b-4 border-slate-400/20 text-[var(--text-color)] hover:opacity-80 active:border-b-0 active:translate-y-[2px]',
      outline: 'border-2 border-b-4 border-[var(--border-color)] bg-transparent hover:bg-[var(--border-color)] active:border-b-2 active:translate-y-[2px]',
      ghost: 'bg-transparent hover:bg-[var(--border-color)] text-[var(--text-color)]',
      danger: 'bg-red-500 border-b-4 border-red-700 text-white hover:bg-red-600 shadow-sm active:border-b-0 active:translate-y-[2px]',
    };

    const sizes = {
      sm: 'h-8 px-3 text-sm rounded-xl',
      md: 'h-12 px-6 py-2 rounded-2xl text-base font-bold uppercase tracking-wider',
      lg: 'h-14 px-10 text-lg rounded-[20px] font-black uppercase tracking-widest',
      icon: 'h-10 w-10 rounded-full',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        onClick={handleClick}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
