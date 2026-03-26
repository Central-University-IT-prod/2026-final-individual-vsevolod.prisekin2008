import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { type Player } from '@/types/game';
import { QuestionAnswerInputTimer } from './QuestionAnswerInputTimer';
import { QuestionAnswerInputHeader } from './QuestionAnswerInputHeader';
import { QuestionAnswerInputForm } from './QuestionAnswerInputForm';

interface QuestionAnswerInputProps {
  player: Player;
  playerInput: string;
  setPlayerInput: (value: string) => void;
  onSubmit: (e?: React.FormEvent) => void;
  isVerifying: boolean;
  playerTimeLeft: number;
  theme: 'light' | 'dark';
  lang: 'ru' | 'en';
}

export const QuestionAnswerInput: React.FC<QuestionAnswerInputProps> = ({
  player,
  playerInput,
  setPlayerInput,
  onSubmit,
  isVerifying,
  playerTimeLeft,
  theme,
  lang,
}) => {
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "relative p-4 md:p-6 rounded-2xl md:rounded-[3rem] border-4 md:border-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden w-full max-w-2xl mx-auto",
        theme === 'light' ? "bg-white" : "bg-slate-900"
      )}
      style={{ borderColor: player.color }}
    >
      <QuestionAnswerInputTimer 
        player={player} 
        playerTimeLeft={playerTimeLeft} 
      />

      <div className="flex flex-col items-center text-center gap-2 md:gap-4 mb-2 md:mb-6">
        <QuestionAnswerInputHeader 
          player={player} 
          theme={theme} 
        />
        
        <QuestionAnswerInputForm
          player={player}
          playerInput={playerInput}
          setPlayerInput={setPlayerInput}
          onSubmit={onSubmit}
          isVerifying={isVerifying}
          theme={theme}
          lang={lang}
        />
      </div>
    </motion.div>
  );
};
