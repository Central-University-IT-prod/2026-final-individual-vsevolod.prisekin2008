import React from 'react';
import { Menu } from 'lucide-react';
import { useSetAtom, useAtomValue } from 'jotai';
import { hostReactionAtom, playersAtom, gameStatusAtom } from '@/store/game';
import { languageAtom } from '@/store/language';
import { getRandomPhrase } from '@/utils/mottiPhrases';
import { cn } from '@/utils/cn';
import { GameDevButton } from './GameDevButton';
import { useSound } from '@/hooks/useSound';

interface GameHeaderDevControlsProps {
  roundIndex: number;
  totalRounds: number;
  experimentalMode: boolean;
  onExperimentalModeChange: (value: boolean) => void;
  onPrevRound: () => void;
  onNextRound: () => void;
  onLibraryOpen: () => void;
  onExport: () => void;
  onImportClick: () => void;
  onEditorOpen: () => void;
  onMobileMenuOpen: (handlers: { onTestMotti: () => void }) => void;
  onRestart: () => void;
  onShowGameResults?: () => void;
  theme: 'light' | 'dark';
  t: (key: string, params?: Record<string, string | number>) => string;
}

export const GameHeaderDevControls: React.FC<GameHeaderDevControlsProps> = ({
  roundIndex,
  totalRounds,
  experimentalMode,
  onExperimentalModeChange,
  onPrevRound,
  onNextRound,
  onLibraryOpen,
  onExport,
  onImportClick,
  onEditorOpen,
  onMobileMenuOpen,
  onRestart,
  onShowGameResults,
  theme,
  t,
}) => {
  const setHostReaction = useSetAtom(hostReactionAtom);
  const lang = useAtomValue(languageAtom);
  const { playSound } = useSound();
  const setPlayers = useSetAtom(playersAtom);
  const setGameStatus = useSetAtom(gameStatusAtom);

  const handleTestMotti = () => {
    const types = ['start', 'correct', 'wrong', 'waiting', 'auction', 'cat', 'round', 'final'] as const;
    const randomType = types[Math.floor(Math.random() * types.length)];
    setHostReaction({
      type: randomType,
      message: getRandomPhrase(randomType, lang),
      isVisible: true
    });
    setTimeout(() => setHostReaction(prev => ({ ...prev, isVisible: false })), 10000);
  };

  const handleTestMottiClick = () => {
    handleTestMotti();
  };

  const handleAddCoins = () => {
    setPlayers(prev => prev.map(p => ({
      ...p,
      score: Math.floor(Math.random() * 5000) + 100 // Random score between 100 and 5100
    })));
    setGameStatus('results');
  };

  return (
    <>
      {/* Desktop Controls */}
      <div className="hidden md:flex items-center gap-2 ml-4">
        <div className="flex gap-1">
          <GameDevButton onClick={onPrevRound} disabled={roundIndex === 0} theme={theme}>
            {t('game.prev_round_short')}
          </GameDevButton>
          <GameDevButton onClick={onNextRound} disabled={roundIndex === totalRounds} theme={theme}>
            {t('game.next_round_short')}
          </GameDevButton>
          <GameDevButton onClick={onRestart} theme={theme} variant="danger" className="ml-2">
            {t('game.restart')}
          </GameDevButton>
          {onShowGameResults && (
            <GameDevButton onClick={onShowGameResults} theme={theme} className="ml-2">
              Test Credits
            </GameDevButton>
          )}
          <GameDevButton onClick={handleAddCoins} theme={theme} className="ml-2">
            Test Coins
          </GameDevButton>
          <GameDevButton onClick={handleTestMotti} theme={theme} className="ml-2">
            Test Motti
          </GameDevButton>
        </div>
        
        <div className="w-px h-6 bg-slate-500/20 mx-1" />
        
        <div className="flex gap-1">
          <GameDevButton onClick={onLibraryOpen} theme={theme}>
            {t('game.library')}
          </GameDevButton>
          <GameDevButton onClick={onExport} theme={theme}>
            {t('game.export')}
          </GameDevButton>
          <GameDevButton onClick={onImportClick} theme={theme}>
            {t('game.import')}
          </GameDevButton>
        </div>
        
        <div className="w-px h-6 bg-slate-500/20 mx-1" />
        
        <div className="flex gap-1">
          <GameDevButton onClick={onEditorOpen} theme={theme} data-testid="open-editor-btn">
            {t('game.editor')}
          </GameDevButton>
        </div>

        <div className="w-px h-6 bg-slate-500/20 mx-1" />

        <button
          onClick={() => {
            playSound('click2');
            onExperimentalModeChange(!experimentalMode);
          }}
          className={cn(
            "px-3 py-1 rounded-lg text-[10px] font-black border-2 transition-all active:scale-95 shadow-md flex items-center gap-1.5",
            experimentalMode
              ? theme === 'light'
                ? "bg-purple-100 text-purple-700 border-purple-200 shadow-purple-200/50"
                : "bg-purple-900 text-white border-purple-800 shadow-purple-900/20"
              : theme === 'light'
                ? "bg-white text-slate-400 border-slate-200 hover:bg-slate-50 hover:text-slate-600"
                : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white"
          )}
        >
          {experimentalMode ? 'EXP ON' : 'EXP OFF'}
        </button>
      </div>

      {/* Mobile Menu Trigger */}
      <GameDevButton 
        onClick={() => onMobileMenuOpen({ onTestMotti: handleTestMottiClick })} 
        theme={theme}
        className="md:hidden ml-2 w-8 px-0 flex items-center justify-center"
      >
        <Menu className="w-4 h-4" />
      </GameDevButton>
    </>
  );
};
