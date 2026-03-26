import React from 'react';
import { cn } from '@/utils/cn';

interface StatsEmptyStateProps {
  t: (key: string) => string;
  isDark: boolean;
}

export const StatsEmptyState: React.FC<StatsEmptyStateProps> = ({ t, isDark }) => {
  return (
    <div
      className={cn(
        'mt-8 rounded-[2.5rem] border-4 border-b-[8px] px-8 py-16 flex flex-col items-center justify-center text-center shadow-xl',
        isDark
          ? 'bg-slate-900/60 border-slate-800'
          : 'bg-white border-slate-200'
      )}
    >
      <p className="text-sm md:text-base font-medium mb-2">
        {t('stats.empty_title')}
      </p>
      <p
        className={cn(
          'text-xs md:text-sm mb-4',
          isDark ? 'text-slate-400' : 'text-slate-500'
        )}
      >
        {t('stats.empty_desc')}
      </p>
    </div>
  );
};
