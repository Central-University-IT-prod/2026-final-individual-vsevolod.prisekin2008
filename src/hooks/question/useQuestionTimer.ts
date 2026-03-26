import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { questionTimeLeftAtom } from '@/store/game';
import { useMottiReaction } from '@/hooks/useMottiReaction';
import type { SoundType } from '@/hooks/useSound';

interface UseQuestionTimerProps {
  answeringPlayerId: string | null;
  showAnswer: boolean;
  specialState: 'selecting-player' | 'bidding' | 'normal';
  isVerifying: boolean;
  playSound: (sound: SoundType) => void;
  stopSound: (sound: SoundType) => void;
  setShowAnswer: (show: boolean) => void;
  closeQuestion: () => void;
  handleScoreChange: (playerId: string, correct: boolean) => void;
  setPlayerTimeLeft: React.Dispatch<React.SetStateAction<number>>;
  playerTimeLeft: number;
}

export const useQuestionTimer = ({
  answeringPlayerId,
  showAnswer,
  specialState,
  isVerifying,
  playSound,
  stopSound,
  setShowAnswer,
  closeQuestion,
  handleScoreChange,
  setPlayerTimeLeft,
  playerTimeLeft
}: UseQuestionTimerProps) => {
  const [timeLeft, setTimeLeft] = useAtom(questionTimeLeftAtom);
  const { triggerReaction } = useMottiReaction();

  // Motti Waiting Reaction
  useEffect(() => {
    if (specialState === 'normal' && !answeringPlayerId && !showAnswer && !isVerifying && timeLeft === 15) {
      triggerReaction('waiting');
    }
  }, [timeLeft, specialState, answeringPlayerId, showAnswer, isVerifying, triggerReaction]);


  // Question total time timer
  useEffect(() => {
    if (showAnswer || answeringPlayerId || specialState !== 'normal') {
      stopSound('thinking');
      return;
    }
    
    // Play thinking sound when question is active and no one is answering
    playSound('thinking');
    
    // Use timeLeft from atom as initial duration, but we need to track it via ref to avoid re-renders
    // Actually, we can just use the current timeLeft value from scope, and rely on the fact that
    // this effect only runs when answeringPlayerId/specialState changes (pausing/resuming).
    // When it resumes, timeLeft has the remaining time.
    
    const startTime = Date.now();
    // Use a ref to store initial duration? No, we need it in the closure.
    // However, we must NOT depend on timeLeft updates.
    // So we read timeLeft once here.
    const initialTimeLeft = timeLeft;
    
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const newTimeLeft = Math.max(0, initialTimeLeft - elapsed);
      
      setTimeLeft(prev => {
        // If we drifted significantly, snap to calculated time
        // But prev should match newTimeLeft roughly.
        // We use newTimeLeft for logic triggers to be precise with wall clock.
        
        // Triggers based on WALL CLOCK time (newTimeLeft)
        if (newTimeLeft === 4 && prev > 4) {
           stopSound('thinking');
           playSound('timer_countdown');
        }
        
        if (newTimeLeft <= 0) {
           clearInterval(timer);
           stopSound('timer_countdown');
           stopSound('thinking');
           setShowAnswer(true);
           playSound('timeout');
           setTimeout(() => {
             closeQuestion();
           }, 3000);
           return 0;
        }
        
        return newTimeLeft;
      });
    }, 200); // Check more frequently (5 times a second) for smoothness/responsiveness

    return () => {
      clearInterval(timer);
      stopSound('thinking');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answeringPlayerId, showAnswer, closeQuestion, specialState, playSound, stopSound, setShowAnswer, setTimeLeft]); // removed timeLeft dependency explicitly

  // Player answer timer
  useEffect(() => {
    if (!answeringPlayerId || showAnswer || isVerifying) {
      stopSound('timer_tick');
      return;
    }

    // Play tick sound when player is answering
    playSound('timer_tick');

    const startTime = Date.now();
    const initialPlayerTime = playerTimeLeft;

    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const newTimeLeft = Math.max(0, initialPlayerTime - elapsed);

      setPlayerTimeLeft(prev => {
        // Triggers based on WALL CLOCK time
        if (newTimeLeft === 5 && prev > 5) {
          stopSound('timer_tick');
          playSound('timer_countdown');
        }

        if (newTimeLeft <= 0) {
          clearInterval(timer);
          stopSound('timer_countdown');
          stopSound('timer_tick');
          if (answeringPlayerId) {
             handleScoreChange(answeringPlayerId, false);
          }
          return 0;
        }
        return newTimeLeft;
      });
    }, 200);

    return () => {
      clearInterval(timer);
      stopSound('timer_tick');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answeringPlayerId, showAnswer, isVerifying, handleScoreChange, playSound, stopSound, setPlayerTimeLeft]); // removed playerTimeLeft dependency

  return {
    timeLeft,
    setTimeLeft
  };
};
