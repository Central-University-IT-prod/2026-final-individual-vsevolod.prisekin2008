import { useState, useEffect } from 'react';
import { useAtom, useAtomValue } from 'jotai';
import { playersAtom, finalQuestionsAtom, activePickerIdAtom } from '@/store/game';
import { useFinalRoundElimination } from './final/useFinalRoundElimination';
import { useFinalRoundBetting } from './final/useFinalRoundBetting';
import { useFinalRoundQuestion } from './final/useFinalRoundQuestion';

export const useFinalRoundLogic = (onFinish: () => void) => {
  void onFinish; // Prevent unused variable
  const [players, setPlayers] = useAtom(playersAtom);
  const finalQuestionsPool = useAtomValue(finalQuestionsAtom);
  const [activePickerId, setActivePickerId] = useAtom(activePickerIdAtom);

  // Filter players: only those with score > 0 participate
  const finalPlayers = players.filter(p => p.score > 0);
  
  const [step, setStep] = useState<'elimination' | 'betting' | 'question' | 'reveal'>('elimination');
  
  const [activePlayerIndex, setActivePlayerIndex] = useState(() => {
    const index = finalPlayers.findIndex(p => p.id === activePickerId);
    return index !== -1 ? index : 0;
  });

  const {
    categories,
    selectedQuestion,
    handleEliminate
  } = useFinalRoundElimination(
    finalQuestionsPool,
    finalPlayers,
    setActivePlayerIndex,
    (selected) => {
      void selected;
      setTimeout(() => {
        // Reset player index for betting/question phase
        setActivePlayerIndex(0);
        setStep('betting');
      }, 1000);
    }
  );

  const {
    bets,
    bettingPlayerIndex,
    currentBetInput,
    setCurrentBetInput,
    betError,
    setBetError,
    currentBetPlayer,
    handleConfirmBet,
    validateBet
  } = useFinalRoundBetting(
    players,
    finalPlayers,
    () => setStep('question')
  );

  const {
    answers,
    isReady,
    setIsReady,
    timeLeft,
    isTimeUp,
    activePlayerIndex: questionPlayerIndex,
    handleAnswer,
    nextPlayer
  } = useFinalRoundQuestion(
    step,
    finalPlayers,
    selectedQuestion,
    bets,
    setPlayers,
    () => setStep('reveal')
  );

  // Sync global activePickerId when player changes in final
  useEffect(() => {
    if (step === 'elimination') {
      const currentPlayerId = finalPlayers[activePlayerIndex]?.id;
      if (currentPlayerId && activePickerId !== currentPlayerId) {
        setActivePickerId(currentPlayerId);
      }
    } else if (step === 'betting' || step === 'reveal' || step === 'question') {
      // Reset active picker on stages where no one picks from board
      if (activePickerId !== null) {
        setActivePickerId(null);
      }
    }
  }, [activePlayerIndex, finalPlayers, setActivePickerId, step, activePickerId]);

  const currentPlayer = finalPlayers[activePlayerIndex];
  
  // Determine which active player index to expose
  const exposedActivePlayerIndex = step === 'elimination' ? activePlayerIndex : questionPlayerIndex;
  const exposedCurrentPlayer = step === 'elimination' ? currentPlayer : finalPlayers[exposedActivePlayerIndex];

  return {
    step,
    finalPlayers,
    categories,
    selectedQuestion,
    currentPlayer: exposedCurrentPlayer,
    currentBetPlayer,
    bettingPlayerIndex,
    currentBetInput,
    betError,
    isReady,
    timeLeft,
    isTimeUp,
    answers,
    activePlayerIndex: exposedActivePlayerIndex,
    setCurrentBetInput,
    setBetError,
    setIsReady,
    handleEliminate,
    handleConfirmBet,
    handleAnswer,
    nextPlayer,
    validateBet
  };
};
