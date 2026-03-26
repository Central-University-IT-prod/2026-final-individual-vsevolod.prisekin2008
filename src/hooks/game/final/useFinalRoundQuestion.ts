import { useState, useEffect, useCallback } from 'react';
import type { Player, FinalQuestion } from '@/types/game';

export const useFinalRoundQuestion = (
  step: string,
  finalPlayers: Player[],
  selectedQuestion: FinalQuestion | null,
  bets: Record<string, number>,
  setPlayers: (updater: (prev: Player[]) => Player[]) => void,
  onQuestionComplete: () => void
) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isReady, setIsReady] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);

  // Question timer
  useEffect(() => {
    if (step === 'question' && isReady && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsTimeUp(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, isReady, timeLeft]);

  const handleAnswer = useCallback((playerId: string, text: string) => {
    setAnswers(prev => ({ ...prev, [playerId]: text }));
  }, []);

  const adjustFinalScore = useCallback((playerId: string, isCorrect: boolean) => {
    setPlayers(prev => prev.map(p => {
      if (p.id !== playerId) return p;
      const bet = bets[playerId] || 0;
      const delta = isCorrect ? bet : -bet;
      return { ...p, score: p.score + delta };
    }));
  }, [bets, setPlayers]);

  const handleAutoCheck = useCallback(() => {
    finalPlayers.forEach(p => {
      const userAnswer = (answers[p.id] || '').trim().toLowerCase();
      const correctAnswer = (selectedQuestion?.answer || '').trim().toLowerCase();
      const isCorrect = userAnswer === correctAnswer;
      adjustFinalScore(p.id, isCorrect);
    });
    onQuestionComplete();
  }, [finalPlayers, answers, selectedQuestion, adjustFinalScore, onQuestionComplete]);

  const nextPlayer = useCallback(() => {
    if (activePlayerIndex < finalPlayers.length - 1) {
      setActivePlayerIndex(prev => prev + 1);
      setIsReady(false);
      setTimeLeft(60);
      setIsTimeUp(false);
    } else {
      handleAutoCheck();
    }
  }, [activePlayerIndex, finalPlayers.length, handleAutoCheck]);

  return {
    answers,
    isReady,
    setIsReady,
    timeLeft,
    isTimeUp,
    activePlayerIndex,
    setActivePlayerIndex,
    handleAnswer,
    nextPlayer
  };
};
