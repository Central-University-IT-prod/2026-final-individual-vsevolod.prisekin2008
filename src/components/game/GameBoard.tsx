import React from 'react';
import { useAtomValue } from 'jotai';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { devModeAtom, experimentalModeAtom } from '@/store/game';
import { themeAtom } from '@/store/ui';
import { useSound } from '@/hooks/useSound';
import { useTranslation } from '@/hooks/useTranslation';
import type { Round, Question } from '@/types/game';

interface GameBoardProps {
  round: Round;
  onQuestionClick: (question: Question) => void;
  activePickerId?: string | null;
}

export const GameBoard: React.FC<GameBoardProps> = ({ round, onQuestionClick, activePickerId }) => {
  const devMode = useAtomValue(devModeAtom);
  const experimentalMode = useAtomValue(experimentalModeAtom);
  const theme = useAtomValue(themeAtom);
  const { playSound } = useSound();
  const { t } = useTranslation();

  const handleQuestionClick = (question: Question) => {
    if (!question.isAnswered && activePickerId) {
      playSound('select_question'); 
      onQuestionClick(question);
    }
  };

  return (
    <div data-testid="game-board" className="flex-1 w-full max-w-6xl mx-auto flex flex-col justify-center py-2 md:py-4 px-2 md:px-0 overflow-y-auto">
      <div className="flex flex-col gap-3 md:gap-4">
        {round.categories.map((category, catIndex) => (
          <div key={category.id} className="flex flex-col md:grid md:grid-cols-[220px_1fr] gap-2 md:gap-4">
            {/* Category title */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: catIndex * 0.1 }}
              className={cn(
                "p-3 md:p-4 flex items-center justify-center md:justify-start text-center md:text-left font-bold rounded-lg md:rounded-xl border-2 md:border-b-4 shadow-sm min-h-[40px] md:min-h-[100px] transition-all",
                theme === 'light'
                  ? "bg-slate-50 border-slate-200 text-slate-900"
                  : "bg-slate-900/80 border-slate-800 text-white"
              )}
            >
              <span className="text-xs md:text-base leading-tight uppercase tracking-wide drop-shadow-sm w-full">
                {(!experimentalMode && category.id === 'pool_blitz') 
                   ? t('game.web_development')
                   : category.title}
              </span>
            </motion.div>

            {/* Category questions */}
            <div className="grid grid-cols-5 gap-1 md:gap-4">
              {category.questions.map((question, qIndex) => (
                <motion.button
                  key={question.id}
                  onClick={() => handleQuestionClick(question)}
                  data-testid="question-cell"
                  disabled={question.isAnswered || !activePickerId}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (catIndex * 0.1) + (qIndex * 0.05) }}
                  whileHover={(!question.isAnswered && activePickerId) ? { 
                    scale: 1.05, 
                  } : {}}
                  whileTap={(!question.isAnswered && activePickerId) ? { scale: 0.95 } : {}}
                  className={cn(
                    "relative group flex items-center justify-center rounded-lg md:rounded-xl text-base md:text-3xl font-black font-mono transition-all duration-300 min-h-[40px] md:min-h-[100px] border-2 md:border-2 border-b-2 md:border-b-4 shadow-sm overflow-hidden active:border-b-0 active:translate-y-1",
                    question.isAnswered 
                      ? theme === 'light'
                        ? "bg-slate-50/50 border-slate-100 text-transparent cursor-default shadow-none border-b-2 translate-y-0.5"
                        : "bg-transparent border-slate-800/50 text-transparent cursor-default shadow-none border-b-2 translate-y-0.5"
                      : !activePickerId
                        ? theme === 'light'
                          ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-60"
                          : "bg-slate-900/40 border-slate-800 text-slate-600 cursor-not-allowed opacity-40"
                        : theme === 'light'
                          ? "!bg-blue-600 text-white border-blue-700 hover:bg-blue-500 hover:border-blue-600 hover:shadow-blue-500/20 cursor-pointer shadow-blue-900/20"
                          : "!bg-slate-800 text-yellow-400 border-slate-950 hover:text-yellow-300 hover:bg-slate-700 hover:border-slate-900 hover:shadow-yellow-400/10 cursor-pointer shadow-black/40"
                  )}
                >
                  {!question.isAnswered && (
                    <>
                      <span className="relative z-10 drop-shadow-md">
                        {question.value}
                      </span>
                      
                      {question.type === 'blitz' && experimentalMode && (
                        <div className={cn(
                          "absolute bottom-1 right-1 px-1.5 py-0.5 rounded border text-[10px] font-bold uppercase tracking-tighter z-20",
                          theme === 'light'
                            ? "bg-blue-50 border-blue-100 text-blue-400"
                            : "bg-black/60 border-white/10 text-white"
                        )}>
                          {t('game.blitz_title')}
                        </div>
                      )}

                      {/* DevMode Labels (Cat, Auction) and Answers */}
                      {devMode && (
                        <>
                          {question.type !== 'normal' && question.type !== 'blitz' && (
                            <div className={cn(
                              "absolute bottom-1 right-1 px-1.5 py-0.5 rounded border text-[10px] font-bold uppercase tracking-tighter z-20",
                              theme === 'light'
                                ? "bg-blue-50 border-blue-100 text-blue-400"
                                : "bg-black/60 border-white/10 text-white"
                            )}>
                              {question.type === 'cat-in-a-bag' ? t('game.cat_short') : t('game.auction_short')}
                            </div>
                          )}
                          
                          <div className={cn(
                            "absolute inset-x-0 bottom-0 py-1 text-[10px] font-bold text-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 text-white truncate px-1 z-20",
                            theme === 'light' ? "bg-blue-900/40" : ""
                          )}>
                            {(question.type === 'blitz' && !experimentalMode && question.subQuestions?.[0]) 
                              ? question.subQuestions[0].answer 
                              : question.answer}
                          </div>
                        </>
                      )}
                      
                      {/* Декоративный глянец */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                    </>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
