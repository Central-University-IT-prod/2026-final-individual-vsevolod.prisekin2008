import React from 'react';
import { cn } from '@/utils/cn';
import { GameBoard } from '../GameBoard';
import { FinalRound } from '../FinalRound';
import { GameBackground } from './GameBackground';
import type { Round, Question } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface GameMainContentProps {
  roundIndex: number;
  rounds: Round[];
  currentRound: Round;
  selectQuestion: (question: Question) => void;
  activePickerId: string | null;
  devMode: boolean;
  finishRound: () => void;
  setShowGameResults: (show: boolean) => void;
  theme: 'light' | 'dark';
  t: (key: string) => string;
}

export const GameMainContent: React.FC<GameMainContentProps> = ({
  roundIndex,
  rounds,
  currentRound,
  selectQuestion,
  activePickerId,
  devMode,
  finishRound,
  setShowGameResults,
  theme,
  t
}) => {
  const { playSound } = useSound();
  return (
    <main className={cn(
      "flex-1 overflow-auto p-2 md:p-8 flex items-center justify-center relative",
      theme === 'light' ? "bg-white" : "bg-slate-950"
    )}>
      <GameBackground theme={theme} />

      <div className="w-full max-w-5xl relative z-10">
        {roundIndex < rounds.length ? (
          <div className="space-y-8">
            <GameBoard 
              round={currentRound} 
              onQuestionClick={selectQuestion} 
              activePickerId={activePickerId}
            />
            
            {devMode && (
              <div className="flex justify-center">
                <button
                  onClick={() => {
                    playSound('click2');
                    finishRound();
                  }}
                  className={cn(
                    "group relative px-8 py-3 rounded-xl font-black uppercase tracking-widest transition-all",
                    "border-2 overflow-hidden shadow-lg hover:shadow-xl active:scale-95",
                    theme === 'light'
                      ? "bg-white border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      : "bg-slate-900 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-slate-950"
                  )}
                >
                  <span className="relative z-10">{t('game.finish_round')}</span>
                  <div className={cn(
                    "absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300",
                    theme === 'light' ? "bg-blue-600" : "bg-yellow-400"
                  )} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <FinalRound onFinish={() => setShowGameResults(true)} />
        )}
      </div>
    </main>
  );
};
