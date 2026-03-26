import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '../PlayerAvatar';
import { type Player } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';
import { useSound } from '@/hooks/useSound';

interface QuestionCatSelectionProps {
  players: Player[];
  onSelectPlayer: (playerId: string) => void;
  theme: 'light' | 'dark';
  getPlayerDisplayName: (player: Player) => string;
}

export const QuestionCatSelection: React.FC<QuestionCatSelectionProps> = ({
  players,
  onSelectPlayer,
  theme,
  getPlayerDisplayName,
}) => {
  const { t } = useTranslation();
  const { playSound } = useSound();

  return (
    <motion.div
      key="cat-select"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.1, opacity: 0 }}
      className="flex flex-col items-center gap-6 md:gap-12 text-center"
    >
      <div className="space-y-2 md:space-y-4">
        <h2 className={cn(
          "text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter italic",
          theme === 'light' ? "text-orange-500" : "text-orange-400"
        )}>
          {t('game.cat_in_a_bag')}
        </h2>
        <p className={cn(
          "text-lg md:text-2xl font-bold opacity-60",
          theme === 'light' ? "text-slate-900" : "text-white"
        )}>
          {t('game.cat_select_player')}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 md:gap-6">
        {players.map(p => {
          const displayName = getPlayerDisplayName(p);
          
          return (
            <button
              key={p.id}
              onClick={() => {
                playSound('click2');
                onSelectPlayer(p.id);
              }}
              className={cn(
                "group relative flex flex-col items-center gap-2 md:gap-4 p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border-4 transition-all hover:scale-105 active:scale-95",
                theme === 'light' ? "bg-white" : "bg-slate-900"
              )}
              style={{ borderColor: p.color }}
            >
              <PlayerAvatar 
                profileId={p.profileId} 
                name={p.name} 
                color={p.color} 
                size="lg" 
                className="transition-transform group-hover:rotate-12"
              />
              <div className="space-y-1">
                <span className={cn(
                  "block text-xl font-black",
                  theme === 'light' ? "text-slate-900" : "text-white"
                )}>
                  {displayName}
                </span>
                <span className="block text-sm font-bold opacity-40 uppercase tracking-widest">
                  {p.score} {t('game.points')}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};
