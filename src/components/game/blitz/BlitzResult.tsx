import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';

interface BlitzResultProps {
  question: Question;
  blitzCorrect: number;
  totalQuestions: number;
  t: (key: string, params?: Record<string, string | number>) => string;
}

export const BlitzResult: React.FC<BlitzResultProps> = ({
  question,
  blitzCorrect,
  totalQuestions,
  t
}) => {
  return (
     <motion.div
       key="result"
       initial={{ scale: 0.8, opacity: 0 }}
       animate={{ scale: 1, opacity: 1 }}
       className="text-center space-y-8 z-10"
     >
        <div className="relative">
           {blitzCorrect === totalQuestions ? (
             <CheckCircle2 size={150} className="text-green-500 drop-shadow-2xl mx-auto" />
           ) : (
             <XCircle size={150} className="text-red-500 drop-shadow-2xl mx-auto" />
           )}
        </div>

        <h2 className="text-6xl font-black uppercase">
          {blitzCorrect === totalQuestions ? t('game.blitz_victory') : t('game.blitz_failure')}
        </h2>

        <div className="text-2xl font-bold opacity-80">
           {t('game.blitz_correct_out_of', { correct: blitzCorrect, total: totalQuestions })}
        </div>

        <div className={cn(
          "text-4xl font-black",
          blitzCorrect === totalQuestions ? "text-green-500" : "text-red-500"
        )}>
           {blitzCorrect === totalQuestions 
             ? `+${question.value * (question.blitzRewardMultiplier || 2)}` 
             : `-${question.value}`}
        </div>
     </motion.div>
  );
};
