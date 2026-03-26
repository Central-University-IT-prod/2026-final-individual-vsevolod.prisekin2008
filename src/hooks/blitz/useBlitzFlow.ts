import { useEffect, useCallback } from 'react';
import type { Question } from '../../types/game';
import type { useBlitzState } from './useBlitzState';
import { useMottiReaction } from '@/hooks/useMottiReaction';

export const useBlitzFlow = (
  state: ReturnType<typeof useBlitzState>,
  question: Question
) => {
  const {
    playSound, stopSound,
    setBlitzIndex,
    setBlitzCorrect,
    blitzTime, setBlitzTime,
    setBlitzActive,
    setPlayers,
    activePickerId,
    setAnsweringPlayerId,
    setCurrentQuestion,
    setRounds,
    roundIndex,
    setShowAnswer,
    setTimeLeft,
    setPlayersWhoAttempted,
    blitzPhase, setBlitzPhase,
    activePlayer,
    startListening, stopListening,
    playerInput, setPlayerInput,
    transcript
  } = state;

  const { triggerReaction } = useMottiReaction();

  const closeQuestion = useCallback(() => {
    setRounds(prevRounds => {
      const newRounds = [...prevRounds];
      const currentRound = { ...newRounds[roundIndex] };
      if (!currentRound || !currentRound.categories) return prevRounds;
      
      currentRound.categories = currentRound.categories.map(cat => ({
        ...cat,
        questions: cat.questions.map((q: Question) => 
          q.id === question.id ? { ...q, isAnswered: true } : q
        )
      }));
      newRounds[roundIndex] = currentRound;
      return newRounds;
    });
    
    setCurrentQuestion(null);
    setAnsweringPlayerId(null);
    setShowAnswer(false);
    setTimeLeft(30);
    setPlayersWhoAttempted([]);
  }, [roundIndex, question.id, setCurrentQuestion, setAnsweringPlayerId, setShowAnswer, setTimeLeft, setPlayersWhoAttempted, setRounds]);

  const handleBlitzEnd = useCallback((success: boolean) => {
    setBlitzPhase('result');
    setBlitzActive(false);
    stopListening();
    stopSound('timer_countdown');
    
    if (success) {
      playSound('special');
      triggerReaction('blitzWin');
    } else {
      playSound('timeout');
      triggerReaction('blitzLose');
    }

    if (activePlayer) {
      const reward = success 
        ? question.value * (question.blitzRewardMultiplier || 2) 
        : -question.value;
      
      setPlayers(prev => prev.map(p => 
        p.id === activePlayer.id ? { ...p, score: p.score + reward } : p
      ));
    }

    setTimeout(() => {
      closeQuestion();
    }, 4000);
  }, [activePlayer, closeQuestion, playSound, question.blitzRewardMultiplier, question.value, setBlitzActive, setPlayers, stopListening, stopSound, setBlitzPhase, triggerReaction]);

  useEffect(() => {
    setBlitzIndex(0);
    setBlitzCorrect(0);
    setBlitzTime(question.blitzTimeLimit || 20);
    setBlitzActive(false);

    if (activePickerId) {
      setAnsweringPlayerId(activePickerId);
    }
  }, [question.id, activePickerId, setAnsweringPlayerId, setBlitzActive, setBlitzCorrect, setBlitzIndex, setBlitzTime, question.blitzTimeLimit]);


  useEffect(() => {
    if (blitzPhase === 'playing' && blitzTime > 0) {
      const timer = setInterval(() => {
        setBlitzTime((prev) => {
          if (prev <= 1) {
            handleBlitzEnd(false);
            return 0;
          }
          if (prev <= 6) {
             playSound('timer_countdown');
          }
          return prev - 1;
        });
      }, 1000);
      return () => {
        clearInterval(timer);
        stopSound('timer_countdown');
      };
    }
  }, [blitzPhase, blitzTime, playSound, stopSound, setBlitzTime, handleBlitzEnd]);

  useEffect(() => {
    if (blitzPhase === 'playing' && transcript && playerInput !== transcript) {
      setTimeout(() => setPlayerInput(transcript), 0);
    }
  }, [transcript, blitzPhase, playerInput, setPlayerInput]);

  const handleStartBlitz = () => {
    setBlitzPhase('playing');
    setBlitzActive(true);
    playSound('special');
    triggerReaction('blitz');
    startListening();
  };

  return {
    handleBlitzEnd,
    handleStartBlitz,
    closeQuestion
  };
};
