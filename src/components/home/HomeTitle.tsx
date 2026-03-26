import React from 'react';
import { cn } from '@/utils/cn';

interface HomeTitleProps {
  t: (key: string) => string;
  theme: 'light' | 'dark';
}

export const HomeTitle: React.FC<HomeTitleProps> = ({ t, theme }) => {
  return (
    <div className="text-center space-y-2 sm:space-y-4">
      <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase leading-none">
        {t('home.title_part1')} <span className={cn(
          theme === 'dark' 
            ? "text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-600" 
            : "text-[var(--brand-color)]"
        )}>{t('home.title_part2')}</span>
      </h1>
      <p className="text-xl sm:text-2xl font-medium opacity-80 max-w-2xl mx-auto">
        {t('home.subtitle')}
      </p>
    </div>
  );
};
