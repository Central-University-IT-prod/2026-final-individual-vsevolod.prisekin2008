import React from 'react';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import { type Player } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

interface QuestionAnswerInputHeaderProps {
  player: Player;
  theme: 'light' | 'dark';
}

export const QuestionAnswerInputHeader: React.FC<QuestionAnswerInputHeaderProps> = ({
  player,
  theme,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-2 md:gap-4">
      <PlayerAvatar 
        profileId={player.profileId} 
        name={player.name} 
        color={player.color} 
        size="lg"
        className="md:w-20 md:h-20 md:text-3xl"
      />
      <span className={cn(
        "text-xs md:text-lg font-black uppercase tracking-[0.2em] md:tracking-[0.4em]",
        theme === 'light' ? "text-slate-400" : "text-slate-500"
      )}>
        {player.name} {t('game.answering')}
      </span>
    </div>
  );
};
