import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import { type UserProfile, type GameHistoryEntry } from '@/types/game';
import { StatsHistoryRow } from './StatsHistoryRow';
import { StatsHistoryTableHeader } from './StatsHistoryTableHeader';

interface StatsHistoryTableProps {
  isDark: boolean;
  displayHistory: GameHistoryEntry[];
  profiles: UserProfile[];
  formatDate: (iso: string) => string;
  onSelectGame: (game: GameHistoryEntry) => void;
}

export const StatsHistoryTable: React.FC<StatsHistoryTableProps> = ({
  isDark,
  displayHistory,
  profiles,
  formatDate,
  onSelectGame
}) => {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        'rounded-[2.5rem] border-4 border-b-[8px] overflow-hidden shadow-2xl',
        isDark
          ? 'bg-slate-900/60 border-slate-800'
          : 'bg-white border-slate-200'
      )}
    >
      <div className="px-6 py-4 border-b-2 border-slate-800/40 flex items-center justify-between">
        <span
          className={cn(
            'text-[10px] font-black uppercase tracking-[0.2em]',
            isDark ? 'text-slate-500' : 'text-slate-500'
          )}
        >
          {t('stats.history_title')}
        </span>
        <span
          className={cn(
            'text-[10px] font-medium',
            isDark ? 'text-slate-500' : 'text-slate-400'
          )}
        >
          {t('stats.history_shown', { count: displayHistory.length })}
        </span>
      </div>
      <div className="max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <StatsHistoryTableHeader isDark={isDark} />
            <tbody className={cn(
              "divide-y",
              isDark ? "divide-slate-800/40" : "divide-slate-200"
            )}>
              {displayHistory.map((entry, index) => {
                const gameNum = displayHistory.length - index;
                return (
                  <StatsHistoryRow
                    key={entry.id}
                    entry={entry}
                    gameNum={gameNum}
                    isDark={isDark}
                    profiles={profiles}
                    formatDate={formatDate}
                    onSelectGame={onSelectGame}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
