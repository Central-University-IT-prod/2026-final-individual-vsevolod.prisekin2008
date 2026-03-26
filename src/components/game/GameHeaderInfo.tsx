import React from 'react';
import { cn } from '@/utils/cn';

interface GameHeaderInfoProps {
  gameNumber: number;
  roundIndex: number;
  totalRounds: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
}

export const GameHeaderInfo: React.FC<GameHeaderInfoProps> = ({
  gameNumber,
  roundIndex,
  totalRounds,
  theme,
  t,
}) => {
  return (
    <>
      <div className={cn(
        "px-3 py-1 rounded-xl border-2 border-b-4 font-black",
        theme === 'light' ? "bg-blue-50 border-blue-100 text-blue-600" : "bg-blue-900/20 border-blue-900/30 text-blue-400"
      )}>
        {t('game.game_label')} {gameNumber + 1}
      </div>
      
      <div className="flex items-center gap-2">
        {roundIndex < totalRounds ? (
          <span>{t('game.round_label')} <span className={theme === 'light' ? "text-slate-900" : "text-white"}>{roundIndex + 1}</span> <span className="opacity-30">/</span> {totalRounds}</span>
        ) : (
          <span className="text-red-500 font-black italic">{t('game.final_round')}</span>
        )}
      </div>
    </>
  );
};
