import { useMemo, useEffect } from 'react';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  playersAtom,
  gameRoundsAtom,
  currentRoundIndexAtom,
  activePickerIdAtom,
  currentQuestionAtom,
  gameNumberAtom,
  gameDataAtom,
  finalQuestionsAtom
} from '@/store/game';
import { useGameInitialization } from './useGameInitialization';
import { useMottiReaction } from '@/hooks/useMottiReaction';
import type { Question } from '@/types/game';
import { useSound } from '@/hooks/useSound';

export const useGameLifecycle = (
  showResults: boolean,
  setShowResults: (show: boolean) => void,
  showGameResults: boolean,
  setShowGameResults: (show: boolean) => void
) => {
  const [players, setPlayers] = useAtom(playersAtom);
  const [rounds] = useAtom(gameRoundsAtom);
  const [roundIndex, setRoundIndex] = useAtom(currentRoundIndexAtom);
  const [activePickerId, setActivePickerId] = useAtom(activePickerIdAtom);
  const [, setCurrentQuestion] = useAtom(currentQuestionAtom);
  const [gameNumber, setGameNumber] = useAtom(gameNumberAtom);
  const gameData = useAtomValue(gameDataAtom);
  const setFinalQuestions = useSetAtom(finalQuestionsAtom);
  const { triggerReaction } = useMottiReaction();
  const { playSound, stopSound } = useSound();
  void setFinalQuestions; // Prevent unused variable

  const { resetGameState } = useGameInitialization();

  const handleRestartGame = () => {
    // Stop all game end sounds
    stopSound('round_1_end');
    stopSound('round_2_end');
    stopSound('ending');

    // Increase game number or reset if all 3 are done
    const nextGameNumber = (gameNumber + 1) % 3;
    setGameNumber(nextGameNumber);

    // Reset players score
    setPlayers(prev => prev.map(p => ({ ...p, score: 0 })));
    
    // Use reset helper
    resetGameState(gameData, nextGameNumber, players, { setShowResults, setShowGameResults });
  };

  const handleFinishRound = () => {
    setShowResults(true);
    // Play round end sound based on current round
    if (roundIndex === 0) {
      playSound('round_1_end');
    } else if (roundIndex === 1) {
      playSound('round_2_end');
    } else {
      playSound('ending');
    }
  };

  const handleNextRound = () => {
    // Stop round end music when moving to next round
    stopSound('round_1_end');
    stopSound('round_2_end');
    stopSound('ending');

    if (roundIndex < rounds.length - 1) {
      // Переход к следующему раунду
      const nextIndex = roundIndex + 1;
      setRoundIndex(nextIndex);
      setCurrentQuestion(null);
      setShowResults(false);

      triggerReaction('round');

      // Если начался второй раунд (индекс 1), третий (индекс 2) или финал, выбираем игрока с минимальным счетом
      if ((nextIndex === 1 || nextIndex === 2 || nextIndex === rounds.length) && players.length > 0) {
        const minScorePlayer = [...players].sort((a, b) => a.score - b.score)[0];
        setActivePickerId(minScorePlayer.id);
      }
    } else if (roundIndex === rounds.length - 1) {
      const nextIndex = rounds.length;
      setRoundIndex(nextIndex);
      setCurrentQuestion(null);
      setShowResults(false);
      
      triggerReaction('final');

      // Для финала тоже выбираем игрока с минимальным счетом для первого удаления
      if (players.length > 0) {
        const minScorePlayer = [...players].sort((a, b) => a.score - b.score)[0];
        setActivePickerId(minScorePlayer.id);
      }
    } else {
      handleRestartGame();
    }
  };

  const handleFinishGame = () => {
    setShowGameResults(true);
    // playSound('ending'); // Moved to GameResults component to handle lifecycle better
  };

  const handleQuestionSelect = (question: Question) => {
    setCurrentQuestion(question);

    if (question.type === 'auction') {
      triggerReaction('auction', 10000);
    } else if (question.type === 'cat-in-a-bag') {
      triggerReaction('cat', 10000);
    }

    console.log('Selected question:', question);
  };


  // Инициализация данных при первом входе
  useEffect(() => {
    const savedRounds = localStorage.getItem('jeopardy-game-rounds-v3');
    const hasSavedRounds = savedRounds && savedRounds !== '[]';

    if (!hasSavedRounds && rounds.length === 0 && gameData.categoriesPool) {
      resetGameState(gameData, gameNumber, players);
    }
  }, [rounds.length, gameNumber, gameData, players, resetGameState]);

  const currentRound = rounds[roundIndex];

  console.log('useGameLifecycle:', { roundsLength: rounds.length, roundIndex, currentRound });

  // Проверка, завершен ли текущий раунд (все вопросы отвечены)
  const isRoundFinished = useMemo(() => {
    if (!currentRound || roundIndex >= rounds.length) return false;
    return currentRound.categories.every(cat => 
      cat.questions.every(q => q.isAnswered)
    );
  }, [currentRound, roundIndex, rounds.length]);

  // Автоматический показ итогов раунда, когда все вопросы отвечены
  useEffect(() => {
    if (isRoundFinished && !showResults) {
      setShowResults(true);
      // Play round end sound
      if (roundIndex === 0) {
        playSound('round_1_end');
      } else if (roundIndex === 1) {
        playSound('round_2_end');
      } else {
        playSound('ending');
      }
    }
  }, [isRoundFinished, showResults, setShowResults, roundIndex, playSound]);

  // Установка активного игрока
  useEffect(() => {
    const isNormalRound = roundIndex < rounds.length;
    const isShowingAnyResults = showResults || showGameResults || isRoundFinished;
    
    if (isNormalRound && !isShowingAnyResults && !activePickerId && players.length > 0) {
      setActivePickerId(players[0].id);
    } else if (isShowingAnyResults && activePickerId !== null) {
      setActivePickerId(null);
    }
  }, [activePickerId, players, setActivePickerId, roundIndex, rounds.length, showResults, showGameResults, isRoundFinished]);

  return {
    handleRestartGame,
    handleFinishRound,
    handleNextRound,
    handleFinishGame,
    handleQuestionSelect,
    currentRound
  };
};
