import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { GameHeaderInfo } from './GameHeaderInfo';
import { GameHeaderDevControls } from './GameHeaderDevControls';
import { useSound } from '@/hooks/useSound';

interface GameHeaderProps {
  gameNumber: number;
  roundIndex: number;
  totalRounds: number;
  devMode: boolean;
  onDevModeChange: (val: boolean) => void;
  experimentalMode: boolean;
  onExperimentalModeChange: (val: boolean) => void;
  onPrevRoundDev: () => void;
  onNextRoundDev: () => void;
  onLibraryOpen: () => void;
  onExport: () => void;
  onImportClick: () => void;
  onEditorOpen: () => void;
  onMobileMenuOpen: (handlers: { onTestMotti: () => void }) => void;
  onRestart: () => void;
  onShowGameResults?: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  gameNumber,
  roundIndex,
  totalRounds,
  devMode,
  onDevModeChange,
  experimentalMode,
  onExperimentalModeChange,
  onPrevRoundDev,
  onNextRoundDev,
  onLibraryOpen,
  onExport,
  onImportClick,
  onEditorOpen,
  onMobileMenuOpen,
  onRestart,
  onShowGameResults,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const { playSound } = useSound();

  return (
    <header data-testid="game-header" className={cn(
      "flex justify-between items-center px-4 md:px-8 py-4 border-b-4 backdrop-blur-md z-20",
      theme === 'light' ? "bg-white/80 border-slate-200" : "bg-slate-950/80 border-slate-800"
    )}>
      <div className="flex items-center gap-6">
        {/* Title removed per request */}
      </div>
      
      <div className="flex items-center gap-6">
        <div className={cn(
          "text-xs font-bold uppercase tracking-widest flex items-center gap-4",
          theme === 'light' ? "text-slate-500" : "text-slate-400"
        )}>
          <GameHeaderInfo
            gameNumber={gameNumber}
            roundIndex={roundIndex}
            totalRounds={totalRounds}
            theme={theme}
            t={t}
          />
          
          {devMode && (
            <GameHeaderDevControls
              roundIndex={roundIndex}
              totalRounds={totalRounds}
              experimentalMode={experimentalMode}
              onExperimentalModeChange={onExperimentalModeChange}
              onPrevRound={onPrevRoundDev}
              onNextRound={onNextRoundDev}
              onLibraryOpen={onLibraryOpen}
              onExport={onExport}
              onImportClick={onImportClick}
              onEditorOpen={onEditorOpen}
              onMobileMenuOpen={onMobileMenuOpen}
              onRestart={onRestart}
              onShowGameResults={onShowGameResults}
              theme={theme}
              t={t}
            />
          )}
        </div>
        
        <div className={cn(
          "flex items-center gap-2 p-1 rounded-xl border shadow-sm transition-colors duration-300",
          theme === 'light' ? "bg-slate-100 border-slate-200" : "bg-slate-950 border-slate-800/50"
        )}>
          <button
            type="button"
            onClick={() => {
              playSound('click2');
              onDevModeChange(!devMode);
            }}
            className={cn(
              "h-7 px-3 rounded-lg text-[10px] font-black uppercase tracking-widest border-b-2 transition-all active:border-b-0 active:translate-y-0.5 shadow-sm flex items-center justify-center",
              devMode
                ? "bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600"
                : theme === 'light'
                  ? "bg-slate-200 text-slate-500 border-slate-300 hover:bg-slate-300"
                  : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
            )}
          >
            DEV
          </button>
        </div>
      </div>
    </header>
  );
};
