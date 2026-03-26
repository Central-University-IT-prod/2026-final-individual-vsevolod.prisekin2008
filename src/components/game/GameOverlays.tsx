import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { QuestionOverlay } from '@/components/game/QuestionOverlay';
import { RoundResults } from '@/components/game/RoundResults';
import { GameResults } from '@/components/game/GameResults';
import { GameEditor } from '@/components/game/editor/GameEditor';
import { PackLibraryModal } from '@/components/game/PackLibraryModal';
import { GameMobileMenu } from '@/components/game/GameMobileMenu';
import type { Question, Player, GameData } from '@/types/game';

interface GameOverlaysProps {
  showGameResults: boolean;
  showResults: boolean;
  currentQuestion: Question | null;
  players: Player[];
  roundIndex: number;
  totalRounds: number;
  onRestart: () => void;
  onNextRound: () => void;
  
  isEditorOpen: boolean;
  onCloseEditor: () => void;
  gameData: GameData;
  onSaveEditor: (data: GameData) => void;
  theme: 'light' | 'dark';
  
  isLibraryOpen: boolean;
  onCloseLibrary: () => void;
  onLoadPack: (data: GameData) => void;
  
  isMobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
  onPrevRound: () => void;
  onNextRoundDev: () => void;
  onOpenLibrary: () => void;
  onOpenEditor: () => void;
  onExport: () => void;
  onImportClick: () => void;
  experimentalMode: boolean;
  setExperimentalMode: (value: boolean) => void;
  onTestMotti?: () => void;
  onTestCredits?: () => void;
}

export const GameOverlays: React.FC<GameOverlaysProps> = ({
  showGameResults,
  showResults,
  currentQuestion,
  players,
  roundIndex,
  totalRounds,
  onRestart,
  onNextRound,
  isEditorOpen,
  onCloseEditor,
  gameData,
  onSaveEditor,
  theme,
  isLibraryOpen,
  onCloseLibrary,
  onLoadPack,
  isMobileMenuOpen,
  onCloseMobileMenu,
  onPrevRound,
  onNextRoundDev,
  onOpenLibrary,
  onOpenEditor,
  onExport,
  onImportClick,
  experimentalMode,
  setExperimentalMode,
  onTestMotti,
  onTestCredits
}) => {
  return (
    <>
      {/* Game Results Overlay */}
      <AnimatePresence>
        {showGameResults && (
          <GameResults 
            players={players} 
            onRestart={onRestart} 
          />
        )}
      </AnimatePresence>

      {/* Round Results Overlay */}
      <AnimatePresence>
        {showResults && (
          <RoundResults 
            players={players} 
            roundIndex={roundIndex} 
            totalRounds={totalRounds}
            onNext={onNextRound}
          />
        )}
      </AnimatePresence>

      {/* Question Overlay */}
      <AnimatePresence>
        {currentQuestion && (
          <QuestionOverlay question={currentQuestion} />
        )}
      </AnimatePresence>

      {/* Editor Modal */}
      <GameEditor
        isOpen={isEditorOpen}
        onClose={onCloseEditor}
        initialData={gameData}
        onSave={onSaveEditor}
        theme={theme}
      />

      {/* Library Modal */}
      <PackLibraryModal 
        isOpen={isLibraryOpen} 
        onClose={onCloseLibrary} 
        onLoadPack={onLoadPack} 
      />

      {/* Mobile Menu */}
      <GameMobileMenu
        isOpen={isMobileMenuOpen}
        onClose={onCloseMobileMenu}
        roundIndex={roundIndex}
        totalRounds={totalRounds}
        onPrevRound={onPrevRound}
        onNextRound={onNextRoundDev}
        onLibraryOpen={onOpenLibrary}
        onOpenEditor={onOpenEditor}
        onExport={onExport}
        onImportClick={onImportClick}
        experimentalMode={experimentalMode}
        setExperimentalMode={setExperimentalMode}
        onRestart={onRestart}
        onTestMotti={onTestMotti}
        onTestCredits={onTestCredits}
      />
    </>
  );
};
