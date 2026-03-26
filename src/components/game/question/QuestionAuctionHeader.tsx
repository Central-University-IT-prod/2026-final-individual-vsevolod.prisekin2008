import React from 'react';
import { cn } from '@/utils/cn';
import { type Player, type Question } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

interface QuestionAuctionHeaderProps {
  theme: 'light' | 'dark';
  question: Question;
  passedPlayerIds: string[];
  players: Player[];
  getPlayerDisplayName: (player: Player) => string;
}

export const QuestionAuctionHeader: React.FC<QuestionAuctionHeaderProps> = ({
  theme,
  question,
  passedPlayerIds,
  players,
  getPlayerDisplayName,
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-2 md:space-y-4">
      <h2 className={cn(
        "text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter italic",
        theme === 'light' ? "text-yellow-500" : "text-yellow-400"
      )}>
        {t('game.auction')}
      </h2>
      <p className={cn(
        "text-lg sm:text-xl md:text-2xl font-bold opacity-60",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {t('game.starting_price')} {question.value}
      </p>
      
      {/* Passed players visualization */}
      {passedPlayerIds.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mt-2 md:mt-4">
          <span className="text-xs sm:text-sm font-bold opacity-40 uppercase tracking-widest mr-2">{t('game.pass_label')}</span>
          {passedPlayerIds.map(pid => {
            const p = players.find(pl => pl.id === pid);
            if (!p) return null;
            return (
              <div key={pid} className="flex items-center gap-1 px-2 py-1 rounded bg-slate-500/20 text-slate-500 text-xs font-bold uppercase">
                {getPlayerDisplayName(p)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
