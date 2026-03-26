import { useCallback } from 'react';
import { useSetAtom } from 'jotai';
import { 
  gameRoundsAtom, 
  finalQuestionsAtom, 
  currentRoundIndexAtom, 
  currentQuestionAtom, 
  activePickerIdAtom,
} from '@/store/game';
import { initializeGameFromPool } from '@/utils/game/initialization';
import type { Category, FinalQuestion, GameData, Player } from '@/types/game';

export const useGameInitialization = () => {
  const setRounds = useSetAtom(gameRoundsAtom);
  const setFinalQuestions = useSetAtom(finalQuestionsAtom);
  const setRoundIndex = useSetAtom(currentRoundIndexAtom);
  const setCurrentQuestion = useSetAtom(currentQuestionAtom);
  const setActivePickerId = useSetAtom(activePickerIdAtom);

  const resetGameState = useCallback((
    data: GameData, 
    gameNumber: number,
    players: Player[],
    callbacks?: {
      setShowResults: (show: boolean) => void;
      setShowGameResults: (show: boolean) => void;
    }
  ) => {
    const { rounds: newRounds, finalQuestions: newFinals } = initializeGameFromPool(
      data.categoriesPool as Category[],
      data.finalPool as FinalQuestion[],
      gameNumber
    );
    setRounds(newRounds);
    setFinalQuestions(newFinals);
    setRoundIndex(0);
    setCurrentQuestion(null);
    
    if (callbacks) {
      callbacks.setShowResults(false);
      callbacks.setShowGameResults(false);
    }
    
    if (players.length > 0) {
      setActivePickerId(players[0].id);
    }
  }, [setRounds, setFinalQuestions, setRoundIndex, setCurrentQuestion, setActivePickerId]);

  return { resetGameState };
};
