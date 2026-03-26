import React from 'react';
import { motion } from 'framer-motion';
import { type Player } from '@/types/game';

interface QuestionAnswerInputTimerProps {
  player: Player;
  playerTimeLeft: number;
}

export const QuestionAnswerInputTimer: React.FC<QuestionAnswerInputTimerProps> = ({
  player,
  playerTimeLeft,
}) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-2 md:h-4 bg-slate-100 dark:bg-slate-800 overflow-hidden">
      <motion.div 
        className="h-full"
        style={{ backgroundColor: player.color }}
        initial={{ width: `${(playerTimeLeft / 15) * 100}%` }}
        animate={{ width: "0%" }}
        transition={{ 
          duration: playerTimeLeft, 
          ease: "linear" 
        }}
      />
    </div>
  );
};
