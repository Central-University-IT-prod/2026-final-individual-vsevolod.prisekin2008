import React from 'react';
import { useAtomValue } from 'jotai';
import { experimentalModeAtom } from '@/store/game';
import type { Question } from '@/types/game';

import { BlitzOverlay } from './BlitzOverlay';
import { StandardQuestionOverlay } from './question/StandardQuestionOverlay';

interface QuestionOverlayProps {
  question: Question;
}

export const QuestionOverlay: React.FC<QuestionOverlayProps> = ({ question: originalQuestion }) => {
  const experimentalMode = useAtomValue(experimentalModeAtom);
  const question = React.useMemo(() => {
    if (originalQuestion.type === 'blitz' && !experimentalMode && originalQuestion.subQuestions && originalQuestion.subQuestions.length > 0) {
      return {
        ...originalQuestion,
        text: originalQuestion.subQuestions[0].text,
        answer: originalQuestion.subQuestions[0].answer,
        type: 'normal' as const
      };
    }
    return originalQuestion;
  }, [originalQuestion, experimentalMode]);

  if (originalQuestion.type === 'blitz' && experimentalMode) {
    return <BlitzOverlay question={originalQuestion} key={originalQuestion.id} />;
  }

  return <StandardQuestionOverlay question={question} />;
};
