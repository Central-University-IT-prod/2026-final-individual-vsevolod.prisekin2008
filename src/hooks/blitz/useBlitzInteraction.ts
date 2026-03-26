import type { Question } from '../../types/game';
import type { useBlitzState } from './useBlitzState';
import type { useBlitzFlow } from './useBlitzFlow';

export const useBlitzInteraction = (
  state: ReturnType<typeof useBlitzState>,
  flow: ReturnType<typeof useBlitzFlow>,
  question: Question
) => {
  const {
    playerInput, setPlayerInput,
    blitzIndex, setBlitzIndex,
    setBlitzCorrect,
    setResults,
    playSound
  } = state;
  
  const { handleBlitzEnd } = flow;

  const normalizeAnswer = (value: string) => {
    return value.trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
  };

  const checkAnswer = (input: string, expected: string) => {
    const normInput = normalizeAnswer(input);
    const normExpected = normalizeAnswer(expected);
    return normInput.includes(normExpected) || normExpected.includes(normInput);
  };

  const handleBlitzAnswer = (inputRaw: string) => {
    if (!question.subQuestions) return;
    
    const currentSubQ = question.subQuestions[blitzIndex];
    if (!currentSubQ) return;

    const isCorrect = checkAnswer(inputRaw, currentSubQ.answer);
    
    setResults(prev => {
      const newResults = [...prev];
      newResults[blitzIndex] = isCorrect;
      return newResults;
    });

    if (isCorrect) {
      playSound('correct');
      setBlitzCorrect(prev => prev + 1);
      
      if (blitzIndex + 1 >= question.subQuestions.length) {
        handleBlitzEnd(true);
      } else {
        setBlitzIndex(prev => prev + 1);
        setPlayerInput('');
      }
    } else {
      playSound('wrong');
      handleBlitzEnd(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleBlitzAnswer(playerInput);
  };

  return {
    handleSubmit,
    handleBlitzAnswer
  };
};
