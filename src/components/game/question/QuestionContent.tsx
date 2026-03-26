import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Question, Player } from '@/types/game';
import { QuestionMedia } from './QuestionMedia';
import { useSound } from '@/hooks/useSound';

interface QuestionContentProps {
  question: Question;
  theme: 'light' | 'dark';
  answeringPlayer: Player | null;
  showAnswer: boolean;
  specialState: string;
  questionValue: number;
  isSpeaking: boolean;
  onSpeak: () => void;
  t: (key: string) => string;
}

export const QuestionContent: React.FC<QuestionContentProps> = ({
  question,
  theme,
  answeringPlayer,
  showAnswer,
  specialState,
  questionValue,
  isSpeaking,
  onSpeak,
  t
}) => {
  const { playSound } = useSound();
  return (
    <motion.div
      key="question-view"
      className={cn(
        "w-full px-4 transition-all duration-500",
        answeringPlayer ? "space-y-2 md:space-y-4" : "space-y-6 md:space-y-12"
      )}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -20, opacity: 0 }}
    >
      {/* Cost Badge */}
      <div className={cn(
        "flex justify-center transition-all duration-500",
        answeringPlayer ? "opacity-0 h-0 overflow-hidden m-0" : "opacity-100"
      )}>
        <div className={cn(
          "px-6 md:px-8 py-2 md:py-3 rounded-xl md:rounded-2xl border-2 border-b-4 font-black text-lg md:text-2xl shadow-xl transition-all",
          theme === 'light' 
            ? "bg-white border-blue-100 text-blue-600 shadow-blue-500/5" 
            : "bg-slate-900 border-blue-500/20 text-blue-400 shadow-blue-500/10"
        )}>
          {questionValue}
        </div>
      </div>

      {/* Media Content */}
      <QuestionMedia 
        mediaUrl={question.mediaUrl}
        mediaType={question.mediaType}
        isAnswering={!!answeringPlayer}
        theme={theme}
      />

      {/* Question */}
      <h2 className={cn(
        "font-black text-center leading-[1.1] tracking-tight px-2 break-words overflow-y-auto transition-all duration-500",
        theme === 'light' ? "text-slate-900" : "text-white",
        answeringPlayer 
          ? "text-lg sm:text-xl md:text-2xl lg:text-3xl max-h-[15vh]" 
          : "text-2xl sm:text-4xl md:text-5xl lg:text-7xl max-h-[40vh]"
      )}>
        {question.text}
      </h2>

      {/* TTS Button */}
      {specialState === 'normal' && !showAnswer && (
         <button
           onClick={() => {
             playSound('click2');
             onSpeak();
           }}
           className={cn(
             "mt-4 p-3 rounded-full transition-all hover:scale-110 active:scale-95",
             theme === 'light' 
               ? "bg-slate-100 text-slate-400 hover:text-blue-600 hover:bg-white shadow-sm" 
               : "bg-slate-800 text-slate-500 hover:text-blue-400 hover:bg-slate-700 shadow-lg",
             isSpeaking && "text-blue-500 animate-pulse bg-blue-50 dark:bg-blue-900/20"
           )}
           title={isSpeaking ? t('game.stop_reading') : t('game.read_question')}
         >
           {isSpeaking ? <VolumeX size={24} /> : <Volume2 size={24} />}
         </button>
      )}
    </motion.div>
  );
};
