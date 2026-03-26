import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';

interface StatsHistoryTableHeaderProps {
  isDark: boolean;
}

export const StatsHistoryTableHeader: React.FC<StatsHistoryTableHeaderProps> = ({ isDark }) => {
  const { t } = useTranslation();

  return (
    <thead
      className={cn(
        'sticky top-0 z-10',
        isDark ? 'bg-slate-900/95 backdrop-blur-sm' : 'bg-slate-50/95 backdrop-blur-sm'
      )}
    >
      <tr>
        <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.16em]">
          {t('stats.col_game')}
        </th>
        <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.16em]">
          {t('stats.col_date')}
        </th>
        <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.16em]">
          {t('stats.col_players')}
        </th>
        <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.16em]">
          {t('stats.col_winner')}
        </th>
      </tr>
    </thead>
  );
};
