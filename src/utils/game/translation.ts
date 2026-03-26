import type { GameData, Round, FinalQuestion } from '@/types/game';
import { findQuestionInTarget, findCategoryTitleInTarget } from './translation-helpers';
import { translateGameData } from './translation-data';

export { translateGameData, findQuestionInTarget, findCategoryTitleInTarget };

/**
 * Translates active rounds
 */
export const translateRounds = (rounds: Round[], targetData: GameData): Round[] => {
  return rounds.map(round => ({
    ...round,
    categories: round.categories.map(category => {
      const targetTitle = findCategoryTitleInTarget(category.id, targetData);
      
      const newQuestions = category.questions.map(question => {
        const targetQ = findQuestionInTarget(question.id, targetData);
        if (!targetQ) return question;
        
        const newSubQuestions = question.subQuestions?.map((subQ, idx) => {
          const targetSubQ = targetQ.subQuestions?.[idx];
          if (targetSubQ) {
            return {
              ...subQ,
              text: targetSubQ.text,
              answer: targetSubQ.answer,
            };
          }
          return subQ;
        });

        return {
          ...question,
          text: targetQ.text,
          answer: targetQ.answer,
          subQuestions: newSubQuestions,
        };
      });

      return {
        ...category,
        title: targetTitle || category.title,
        questions: newQuestions,
      };
    })
  }));
};

/**
 * Translates active final questions
 */
export const translateFinalQuestions = (
  finalQuestions: FinalQuestion[], 
  targetData: GameData, 
  sourceData: GameData
): FinalQuestion[] => {
  return finalQuestions.map(finalQ => {
    // Try to find by ID first
    if (finalQ.id) {
      const targetQ = targetData.finalPool.find(q => q.id === finalQ.id);
      if (targetQ) {
        return {
          ...finalQ,
          category: targetQ.category,
          text: targetQ.text,
          answer: targetQ.answer,
        };
      }
    }

    const index = sourceData.finalPool.findIndex(q => q.text === finalQ.text && q.answer === finalQ.answer);
    if (index !== -1 && targetData.finalPool[index]) {
      const targetQ = targetData.finalPool[index];
      return {
        ...finalQ,
        category: targetQ.category,
        text: targetQ.text,
        answer: targetQ.answer,
      };
    }
    return finalQ;
  });
};
