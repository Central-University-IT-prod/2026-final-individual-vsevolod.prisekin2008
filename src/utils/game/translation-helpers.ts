import type { GameData, Question } from '@/types/game';

/**
 * Helper to find a question in the target game data by ID
 */
export const findQuestionInTarget = (id: string, targetData: GameData): Question | null => {
  for (const cat of targetData.categoriesPool) {
    const q = cat.questions.find(q => q.id === id);
    if (q) return q as Question;
  }
  return null;
};

/**
 * Helper to find a category title in the target game data by ID
 */
export const findCategoryTitleInTarget = (id: string, targetData: GameData): string | null => {
  const cat = targetData.categoriesPool.find(c => c.id === id);
  return cat ? cat.title : null;
};
