import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useSound } from '@/hooks/useSound';
import type { Player } from '@/types/game';

interface QuestionBuzzerProps {
  players: Player[];
  playersWhoAttempted: string[];
  onBuzz: (playerId: string) => void;
  theme: 'light' | 'dark';
}

export const QuestionBuzzer: React.FC<QuestionBuzzerProps> = ({
  players,
  playersWhoAttempted,
  onBuzz,
  theme,
}) => {
  const { t } = useTranslation();
  const { playSound } = useSound();

  return (
    <div className="flex flex-col items-center gap-4 md:gap-6 pt-6 md:pt-12">
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 px-4">
        {players.map(p => (
          <button 
            key={p.id}
            data-testid="buzzer-button"
            onClick={() => {
              if (!playersWhoAttempted.includes(p.id)) {
                playSound('click2');
                onBuzz(p.id);
              }
            }}
            disabled={playersWhoAttempted.includes(p.id)}
            className={cn(
              "min-w-[4rem] md:min-w-[3.5rem] h-14 md:h-14 px-3 md:px-4 rounded-xl md:rounded-2xl border-2 md:border-4 flex items-center justify-center text-sm md:text-xl font-black transition-all duration-300",
              playersWhoAttempted.includes(p.id) 
                ? "opacity-10 grayscale scale-75 cursor-not-allowed" 
                : "opacity-100 scale-100 shadow-lg hover:scale-110 active:scale-95 cursor-pointer"
            )}
            style={{ 
              borderColor: p.color,
              backgroundColor: `${p.color}15`,
              color: p.color,
              boxShadow: playersWhoAttempted.includes(p.id) ? 'none' : `0 10px 20px -5px ${p.color}40`
            }}
          >
            <span className="hidden md:inline">{p.key.toUpperCase()}</span>
            <span className="md:hidden">{p.name}</span>
          </button>
        ))}
      </div>
      <p className={cn(
        "text-[10px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.4em] opacity-30 animate-pulse text-center",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {t('game.who_presses_first')}
      </p>
    </div>
  );
};
