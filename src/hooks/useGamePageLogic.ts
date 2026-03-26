import React from 'react';
import { useAtom, useAtomValue } from 'jotai';
import {
  playersAtom,
  currentRoundIndexAtom,
  gameRoundsAtom,
  activePickerIdAtom,
  currentQuestionAtom,
  devModeAtom,
  experimentalModeAtom,
  gameNumberAtom,
  gameDataAtom,
} from '@/store/game';
import type { GameData } from '@/types/game';
import { themeAtom } from '@/store/ui';
import { useGameLifecycle } from './game/useGameLifecycle';
import { useGameFileOperations } from './game/useGameFileOperations';
import { useGameDevTools } from './game/useGameDevTools';

export const useGamePageLogic = () => {
  // const { t } = useTranslation();
  const [players, setPlayers] = useAtom(playersAtom);
  const rounds = useAtomValue(gameRoundsAtom);
  const activePickerId = useAtomValue(activePickerIdAtom);
  const currentQuestion = useAtomValue(currentQuestionAtom);
  const [devMode, setDevMode] = useAtom(devModeAtom);
  const [experimentalMode, setExperimentalMode] = useAtom(experimentalModeAtom);
  const gameData = useAtomValue(gameDataAtom);
  const theme = useAtomValue(themeAtom);
  const roundIndex = useAtomValue(currentRoundIndexAtom);
  const gameNumber = useAtomValue(gameNumberAtom);
  
  const [showResults, setShowResults] = React.useState(false);
  const [showGameResults, setShowGameResults] = React.useState(false);
  
  const [isEditorOpen, setIsEditorOpen] = React.useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const {
    handleRestartGame,
    handleFinishRound,
    handleNextRound,
    handleFinishGame,
    handleQuestionSelect,
    currentRound
  } = useGameLifecycle(showResults, setShowResults, showGameResults, setShowGameResults);

  const {
    handleExportQuestions,
    handleImportQuestionsFile,
    handleLoadPack,
    handleSaveEditor: handleSaveEditorOp
  } = useGameFileOperations(
    setShowResults,
    setShowGameResults
  );

  const handleSaveEditor = (newData: GameData) => handleSaveEditorOp(newData, setIsEditorOpen);

  const {
    handleNextRoundDev,
    handlePrevRoundDev
  } = useGameDevTools();

  const handleAdjustScore = (playerId: string, delta: number) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, score: p.score + delta } : p))
    );
  };

  return {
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
    showResults, setShowResults,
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
  };
};
