import { useState, useCallback } from 'react';
import { useMottiReaction } from '@/hooks/useMottiReaction';
import type { Question } from '@/types/game';
import { useQuestionAnswer } from './useQuestionAnswer';

interface UseQuestionSubmissionProps {
  playerInput: string;
  question: Question;
  answeringPlayerId: string | null;
  handleScoreChange: (playerId: string, isCorrect: boolean) => void;
}

export const useQuestionSubmission = ({
  playerInput,
  question,
  answeringPlayerId,
  handleScoreChange,
}: UseQuestionSubmissionProps) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const { isAnswerCorrectFuzzy } = useQuestionAnswer();
  const { triggerReaction } = useMottiReaction();

  const handleVerifyingEffect = useCallback(() => {
    setIsVerifying(true);
    // Simulate async verification
    setTimeout(() => {
      const isCorrect = isAnswerCorrectFuzzy(playerInput, question);
      setIsVerifying(false);

      if (isCorrect) {
        triggerReaction('correct');
      } else {
        triggerReaction('wrong');
      }

      if (answeringPlayerId) {
        handleScoreChange(answeringPlayerId, isCorrect);
      }
    }, 1000);
  }, [playerInput, question, answeringPlayerId, handleScoreChange, isAnswerCorrectFuzzy, triggerReaction]);

  const handleSubmitAnswer = useCallback((e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!answeringPlayerId || isVerifying) return;
    handleVerifyingEffect();
  }, [answeringPlayerId, isVerifying, handleVerifyingEffect]);

  return {
    isVerifying,
    handleSubmitAnswer,
  };
};
