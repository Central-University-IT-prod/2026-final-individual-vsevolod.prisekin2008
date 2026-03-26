import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { GameBoard } from '@/components/game/GameBoard';
import { FinalRound } from '@/components/game/FinalRound';
import type { Round, Question } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface GameMainAreaProps {
  theme: string;
  roundIndex: number;
  totalRounds: number;
  currentRound?: Round;
  devMode: boolean;
  activePickerId: string | null;
  onQuestionSelect: (question: Question) => void;
  onFinishRound: () => void;
  onShowGameResults: () => void;
}

export const GameMainArea: React.FC<GameMainAreaProps> = ({
  theme,
  roundIndex,
  totalRounds,
  currentRound,
  devMode,
  activePickerId,
  onQuestionSelect,
  onFinishRound,
  onShowGameResults
}) => {
  const { t } = useTranslation();
  const { playSound } = useSound();
  console.log('GameMainArea Render:', { roundIndex, totalRounds, hasCurrentRound: !!currentRound, theme });

  return (
    <section className={cn(
      "flex-1 overflow-auto p-2 md:p-8 flex items-center justify-center relative",
      theme === 'light' ? "bg-white" : "bg-slate-950"
    )}>
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
          <defs>
            <pattern id="game-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path 
                d="M 32 0 L 0 0 0 32" 
                fill="none" 
                stroke={theme === 'light' ? "#2563eb" : "#475569"} 
                strokeWidth="0.8" 
                opacity={theme === 'light' ? "0.4" : "0.6"}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#game-grid)" />
        </svg>
        
        {/* Radial Gradient */}
        <div className={cn(
          "absolute inset-0",
          theme === 'light'
            ? "bg-[radial-gradient(circle_at_center,transparent_20%,white_90%)]"
            : "bg-[radial-gradient(circle_at_center,transparent_20%,#020617_90%)]"
        )} />
      </div>

      <div className="w-full max-w-5xl relative z-10">
        {roundIndex < totalRounds ? (
          <div className="space-y-8">
            {currentRound && (
              <GameBoard 
                round={currentRound} 
                onQuestionClick={onQuestionSelect} 
                activePickerId={activePickerId}
              />
            )}
            
            {devMode && (
              <div className="flex justify-center">
                <button
                  onClick={() => {
                    playSound('click2');
                    onFinishRound();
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
          <FinalRound onFinish={onShowGameResults} />
        )}
      </div>
    </section>
  );
};
