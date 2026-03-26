import React from 'react';
import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface BlitzActiveProps {
  question: Question;
  theme: 'light' | 'dark';
  blitzTime: number;
  blitzIndex: number;
  results: boolean[];
  playerInput: string;
  setPlayerInput: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isListening: boolean;
  startListening: () => void;
  stopListening: () => void;
  lang: string;
  setLang: React.Dispatch<React.SetStateAction<string>>;
  t: (key: string) => string;
}

export const BlitzActive: React.FC<BlitzActiveProps> = ({
  question,
  theme,
  blitzTime,
  blitzIndex,
  results,
  playerInput,
  setPlayerInput,
  onSubmit,
  isListening,
  startListening,
  stopListening,
  lang,
  setLang,
  t
}) => {
  const currentSubQuestion = question.subQuestions?.[blitzIndex];
  const totalQuestions = question.subQuestions?.length || 3;
  const { playSound } = useSound();

  if (!currentSubQuestion) return null;

  return (
    <motion.div
      key="playing"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-4xl z-10 flex flex-col items-center gap-8"
    >
       <div className="w-full h-4 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative mb-8">
         <motion.div 
           className={cn("h-full absolute left-0 top-0 transition-colors", 
              blitzTime < 5 ? "bg-red-500" : "bg-blue-500"
           )}
           initial={{ width: '100%' }}
           animate={{ width: `${(blitzTime / (question.blitzTimeLimit || 20)) * 100}%` }}
           transition={{ ease: "linear", duration: 1 }}
         />
       </div>

       <div className="flex gap-4 mb-4">
         {Array.from({ length: totalQuestions }).map((_, idx) => (
           <div key={idx} className={cn(
             "w-6 h-6 rounded-full border-2 transition-all duration-300",
             idx === blitzIndex ? "scale-125 border-blue-500 bg-blue-500/20" : 
             idx < blitzIndex ? (results[idx] ? "bg-green-500 border-green-500" : "bg-red-500 border-red-500") :
             "border-slate-300 dark:border-slate-700 opacity-30"
           )} />
         ))}
       </div>

       <motion.div 
         key={currentSubQuestion.id}
         initial={{ scale: 0.9, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         className={cn(
           "w-full p-8 md:p-12 rounded-3xl shadow-2xl text-center border-4 min-h-[300px] flex flex-col justify-center",
           theme === 'light' ? "bg-white border-slate-100" : "bg-slate-900 border-slate-800"
         )}
       >
          <h2 className={cn(
            "text-3xl md:text-5xl font-bold leading-tight",
            theme === 'light' ? "text-slate-800" : "text-slate-100"
          )}>
            {currentSubQuestion.text}
          </h2>
       </motion.div>

       <form onSubmit={onSubmit} className="w-full max-w-xl relative group">
          <input
            type="text"
            data-testid="blitz-input"
            autoFocus
            value={playerInput}
            onChange={(e) => setPlayerInput(e.target.value)}
            placeholder={t('game.blitz_enter_answer')}
            className={cn(
              "w-full bg-transparent border-b-4 md:border-b-8 outline-none text-2xl md:text-5xl font-black text-center py-2 md:py-3 transition-all",
              theme === 'light' 
                ? "border-slate-300 text-slate-900 focus:border-blue-500 placeholder:text-slate-400" 
                : "border-slate-700 text-white focus:border-blue-400 placeholder:text-slate-600"
            )}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button 
              type="button" 
              onClick={() => {
                playSound('click2');
                setLang(prev => prev === 'ru-RU' ? 'en-US' : 'ru-RU');
              }}
              className={cn(
                "px-1.5 py-0.5 text-[10px] md:text-xs font-bold transition-colors uppercase border rounded",
                theme === 'light'
                  ? "text-slate-500 hover:text-slate-900 border-slate-300 bg-white"
                  : "text-slate-400 hover:text-white border-slate-700 bg-slate-800/50"
              )}
              title={t('game.switch_language')}
            >
              {lang === 'ru-RU' ? 'RU' : 'EN'}
            </button>
            
            <button 
              type="button" 
              onClick={() => {
                playSound('click2');
                if (isListening) {
                  stopListening();
                } else {
                  startListening();
                }
              }}
              className={cn(
                "p-2 rounded-full transition-all hover:scale-105 active:scale-95 flex items-center justify-center",
                isListening 
                  ? "text-red-500 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 animate-pulse" 
                  : theme === 'light'
                    ? "text-slate-400 hover:text-blue-500 hover:bg-slate-100"
                    : "text-slate-500 hover:text-blue-400 hover:bg-slate-800"
              )}
              title={t('game.voice_input')}
            >
              <Mic className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
       </form>
    </motion.div>
  );
};
