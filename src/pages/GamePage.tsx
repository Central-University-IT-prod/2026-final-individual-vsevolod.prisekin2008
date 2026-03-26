import React from 'react';
import { cn } from '@/utils/cn';
import { GameHeader } from '@/components/game/GameHeader';
import { GameSidebar } from '@/components/game/GameSidebar';
import { GameMainArea } from '@/components/game/GameMainArea';
import { GameOverlays } from '@/components/game/GameOverlays';
import { HostReaction } from '@/components/game/HostReaction';
import { useGamePageLogic } from '@/hooks/useGamePageLogic';

export const GamePage: React.FC = () => {
  const {
    players,
    rounds,
    activePickerId,
    currentQuestion,
    devMode, setDevMode,
    experimentalMode, setExperimentalMode,
    gameData,
    theme,
    roundIndex,
    gameNumber,
    showResults,
    showGameResults, setShowGameResults,
    isEditorOpen, setIsEditorOpen,
    isLibraryOpen, setIsLibraryOpen,
    isMobileMenuOpen, setIsMobileMenuOpen,
    handleLoadPack,
    handleRestartGame,
    handleExportQuestions,
    handleImportQuestionsFile,
    handleSaveEditor,
    handleNextRoundDev,
    handlePrevRoundDev,
    handleFinishRound,
    handleNextRound,
    handleFinishGame,
    handleQuestionSelect,
    handleAdjustScore,
    currentRound
  } = useGamePageLogic();

  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const [mobileMenuHandlers, setMobileMenuHandlers] = React.useState<{ onTestMotti: () => void } | null>(null);

  const activePicker = players.find(p => p.id === activePickerId);
  
  // В финале отображаем только игроков с положительным счетом в сайдбаре
  const visiblePlayers = roundIndex >= rounds.length 
    ? players.filter(p => p.score > 0)
    : players;

  return (
    <div className={cn(
      "h-screen flex flex-col overflow-hidden transition-colors duration-500",
      theme === 'light' ? "bg-white text-slate-900" : "bg-slate-950 text-white"
    )}>
      {/* Hidden file input for import */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleImportQuestionsFile}
      />

      <GameHeader
        gameNumber={gameNumber}
        roundIndex={roundIndex}
        totalRounds={rounds.length}
        devMode={devMode}
        onDevModeChange={setDevMode}
        experimentalMode={experimentalMode}
        onExperimentalModeChange={setExperimentalMode}
        onPrevRoundDev={handlePrevRoundDev}
        onNextRoundDev={handleNextRoundDev}
        onLibraryOpen={() => setIsLibraryOpen(true)}
        onExport={handleExportQuestions}
        onImportClick={() => fileInputRef.current?.click()}
        onEditorOpen={() => setIsEditorOpen(true)}
        onMobileMenuOpen={(handlers) => {
          setMobileMenuHandlers(handlers);
          setIsMobileMenuOpen(true);
        }}
        onRestart={handleRestartGame}
        onShowGameResults={() => setShowGameResults(true)}
      />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <GameSidebar
          players={visiblePlayers}
          activePickerId={activePickerId}
          devMode={devMode}
          onAdjustScore={handleAdjustScore}
          activePickerName={activePicker?.name}
        />

        <GameMainArea 
          theme={theme}
          roundIndex={roundIndex}
          totalRounds={rounds.length}
          currentRound={currentRound}
          devMode={devMode}
          activePickerId={activePickerId}
          onQuestionSelect={handleQuestionSelect}
          onFinishRound={handleFinishRound}
          onShowGameResults={handleFinishGame}
        />
      </div>

      <GameOverlays
        showGameResults={showGameResults}
        showResults={showResults}
        currentQuestion={currentQuestion}
        players={players}
        roundIndex={roundIndex}
        totalRounds={rounds.length}
        onRestart={handleRestartGame}
        onNextRound={handleNextRound}
        isEditorOpen={isEditorOpen}
        onCloseEditor={() => setIsEditorOpen(false)}
        gameData={gameData}
        onSaveEditor={handleSaveEditor}
        theme={theme}
        isLibraryOpen={isLibraryOpen}
        onCloseLibrary={() => setIsLibraryOpen(false)}
        onLoadPack={handleLoadPack}
        isMobileMenuOpen={isMobileMenuOpen}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        onPrevRound={handlePrevRoundDev}
        onNextRoundDev={handleNextRoundDev}
        onOpenLibrary={() => setIsLibraryOpen(true)}
        onOpenEditor={() => setIsEditorOpen(true)}
        onExport={handleExportQuestions}
        onImportClick={() => fileInputRef.current?.click()}
        experimentalMode={experimentalMode}
        setExperimentalMode={setExperimentalMode}
        onTestMotti={mobileMenuHandlers?.onTestMotti}
        onTestCredits={() => setShowGameResults(true)}
      />
      <HostReaction />
    </div>
  );
};
