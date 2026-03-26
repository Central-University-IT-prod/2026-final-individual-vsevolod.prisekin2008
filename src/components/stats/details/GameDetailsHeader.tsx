import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import type { GameHistoryEntry } from '@/types/game';

interface GameDetailsHeaderProps {
  game: GameHistoryEntry;
  isDark: boolean;
  lang: string;
}

export const GameDetailsHeader: React.FC<GameDetailsHeaderProps> = ({ game, isDark, lang }) => {
  const { t } = useTranslation();

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex items-center gap-4 mb-8">
      <div>
        <h3 className="text-2xl font-black tracking-tight leading-none mb-2 uppercase">{t('stats.game_details')}</h3>
        <div className="flex items-center gap-2">
          <span className={cn(
            "text-[10px] font-black uppercase tracking-[0.1em] px-2 py-1 rounded-lg border-2",
            isDark ? "bg-slate-950 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"
          )}>
            #{game.gameNumber}
          </span>
          <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-1", isDark ? "text-slate-500" : "text-slate-400")}>
            {formatDate(game.date)}
          </span>
        </div>
      </div>
    </div>
  );
};
