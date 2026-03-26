import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import type { GameHistoryEntry } from '@/types/game';

interface StatsGameDetailHeaderProps {
  selectedGame: GameHistoryEntry;
  isDark: boolean;
  formatDate: (iso: string) => string;
}

export const StatsGameDetailHeader: React.FC<StatsGameDetailHeaderProps> = ({
  selectedGame,
  isDark,
  formatDate
}) => {
  const { t } = useTranslation();

  return (
    <div className="mb-8">
      <span className={cn(
        "inline-block px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] mb-3 border",
        isDark 
          ? "bg-slate-800/50 text-slate-400 border-slate-700" 
          : "bg-slate-100 text-slate-500 border-slate-200"
      )}>
        {t('stats.modal_game_info')}
      </span>
      <h3 className="text-2xl font-black tracking-tight mb-2">
        {t('stats.game_number', { number: selectedGame.gameNumber })}
      </h3>
      <p className={cn(
        "text-sm font-medium",
        isDark ? "text-slate-400" : "text-slate-500"
      )}>
        {formatDate(selectedGame.date)}
      </p>
    </div>
  );
};