import type { Round } from '@/types/game';

/**
 * Проверяет, завершен ли раунд (все вопросы отвечены)
 */
export const isRoundComplete = (round: Round): boolean => {
  return round.categories.every(category => 
    category.questions.every(question => question.isAnswered)
  );
};
