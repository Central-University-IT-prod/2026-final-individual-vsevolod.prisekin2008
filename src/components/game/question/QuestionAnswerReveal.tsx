import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { type Question } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

interface QuestionAnswerRevealProps {
  question: Question;
  theme: 'light' | 'dark';
}

export const QuestionAnswerReveal: React.FC<QuestionAnswerRevealProps> = ({
  question,
  theme,
}) => {
  const { t } = useTranslation();

  return (
    <motion.div
      key="answer-reveal"
      className="flex flex-col items-center gap-4 md:gap-10 px-4"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <div className={cn(
        "px-4 md:px-10 py-2 md:py-3 rounded-full text-xs md:text-base font-black uppercase tracking-[0.2em] md:tracking-[0.5em] border-2 md:border-4",
        theme === 'light' 
          ? "bg-emerald-50 border-emerald-100 text-emerald-600" 
          : "bg-emerald-900/20 border-emerald-500/20 text-emerald-400"
      )}>
        {t('game.correct_answer')}
      </div>
      <h3 className={cn(
        "text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black text-center leading-tight tracking-tighter drop-shadow-2xl break-words max-w-full",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {question.answer}
      </h3>
      <motion.div 
        className="w-16 md:w-32 h-1 md:h-2 bg-blue-600 rounded-full mt-4 md:mt-8"
        initial={{ width: 0 }}
        animate={{ width: 128 }}
      />
    </motion.div>
  );
};
