/**
 * Форматирует значение вопроса для отображения
 */
export const formatQuestionValue = (value: number): string => {
  return value.toString();
};

/**
 * Генерирует случайную задержку
 */
export const getRandomDelay = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};
