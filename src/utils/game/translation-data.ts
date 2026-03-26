import type { GameData } from '@/types/game';

/**
 * Translates the entire GameData structure
 */
export const translateGameData = (currentData: GameData, targetData: GameData, sourceData: GameData): GameData => {
  const newCategoriesPool = currentData.categoriesPool.map(category => {
    const targetCategory = targetData.categoriesPool.find(c => c.id === category.id);
    if (!targetCategory) return category;

    const newQuestions = category.questions.map(question => {
      const targetQuestion = targetCategory.questions.find(q => q.id === question.id);
      if (!targetQuestion) return question;

      const newSubQuestions = question.subQuestions?.map((subQ, idx) => {
        const targetSubQ = targetQuestion.subQuestions?.[idx];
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
        text: targetQuestion.text,
        answer: targetQuestion.answer,
        subQuestions: newSubQuestions,
      };
    });

    return {
      ...category,
      title: targetCategory.title,
      questions: newQuestions,
    };
  });

  const newFinalPool = currentData.finalPool.map(finalQ => {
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

    // Fallback to index in sourceData if ID is missing or not found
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
  
  return {
    ...currentData,
    categoriesPool: newCategoriesPool,
    finalPool: newFinalPool
  };
};
