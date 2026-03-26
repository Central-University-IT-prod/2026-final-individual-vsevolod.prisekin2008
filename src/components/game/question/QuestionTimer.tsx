import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface QuestionTimerProps {
  timeLeft: number;
  answeringPlayerId: string | null;
  showAnswer: boolean;
  specialState: string;
}

export const QuestionTimer: React.FC<QuestionTimerProps> = ({
  timeLeft,
  answeringPlayerId,
  showAnswer,
  specialState
}) => {
  return (
    <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-100 dark:bg-slate-900 overflow-hidden z-[51]">
      {!answeringPlayerId && !showAnswer && specialState === 'normal' && (
        <motion.div 
          className={cn(
            "h-full",
            timeLeft < 5 ? "bg-red-500" : "bg-blue-600"
          )}
          initial={{ width: `${(timeLeft / 30) * 100}%` }}
          animate={{ width: "0%" }}
          transition={{ 
            duration: timeLeft, 
            ease: "linear" 
          }}
        />
      )}
      {(answeringPlayerId || showAnswer || specialState !== 'normal') && (
        <div 
          className={cn(
            "h-full transition-all duration-300",
            timeLeft < 5 ? "bg-red-500" : "bg-blue-600"
          )}
          style={{ width: `${(timeLeft / 30) * 100}%` }}
        />
      )}
    </div>
  );
};
