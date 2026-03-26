type TFunction = (key: string, params?: Record<string, string | number>) => string;

export const getPlayerTitle = (score: number, rank: number, isWinner: boolean, t: TFunction) => {
  if (isWinner) {
    if (score > 10000) return t('credits.ranks.grandmaster');
    if (score > 5000) return t('credits.ranks.knight');
    return t('credits.ranks.padawan');
  }
  
  // For others
  if (score < 0) return t('credits.ranks.jarjar');
  if (score < 1000) return t('credits.ranks.youngling');
  if (rank === 2) return t('credits.ranks.sith_apprentice');
  return t('credits.ranks.tatooine');
};
