import type { Question, Category, FinalQuestion, Round } from '@/types/game';

/**
 * Shuffles an array (Fisher-Yates)
 */
export const shuffle = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

/**
 * Initializes game data from the category pool
 * Selects 12 random categories (6 for round 1, 6 for round 2)
 * And 1 pool of questions for the final
 */
export const initializeGameFromPool = (
  categoriesPool: Category[],
  finalPool: FinalQuestion[],
  gameNumber: number = 0 // 0, 1, 2 for three games
): { rounds: Round[]; finalQuestions: FinalQuestion[] } => {
  // To ensure games are absolutely unique (no overlap between sessions),
  // we first select a fixed set of categories for this game number,
  // and then shuffle them for variety within the game itself.
  const categoriesPerGame = 12;
  const startIndex = (gameNumber % 3) * categoriesPerGame;
  let gameCategoriesPool = categoriesPool.slice(startIndex, startIndex + categoriesPerGame);
  
  // Always add Blitz category if it exists in the full pool but wasn't selected
  const blitzCategory = categoriesPool.find(c => c.id === 'pool_blitz');
  if (blitzCategory && !gameCategoriesPool.find(c => c.id === 'pool_blitz')) {
    // Replace the last category with Blitz
    if (gameCategoriesPool.length > 0) {
      gameCategoriesPool = [...gameCategoriesPool.slice(0, -1), blitzCategory];
    } else {
      gameCategoriesPool = [blitzCategory];
    }
  }
  
  // Shuffle the selected 12 categories
  const shuffledGameCategories = shuffle(gameCategoriesPool);
  
  const round1Categories = shuffledGameCategories.slice(0, 6);
  const round2Categories = shuffledGameCategories.slice(6, 12);

  const rounds: Round[] = [
    { id: 'round-1', title: 'game.round_1', categories: round1Categories },
    { id: 'round-2', title: 'game.round_2', categories: round2Categories },
  ].filter(r => r.categories.length === 6);

  // Distribute special questions (Cats in a bag and Auctions)
  const processedRounds = rounds.map(round => {
    const allQuestions: { catIdx: number; qIdx: number }[] = [];
    round.categories.forEach((cat, catIdx) => {
      cat.questions.forEach((_, qIdx) => {
        allQuestions.push({ catIdx, qIdx });
      });
    });

    const shuffledQuestions = shuffle(allQuestions);
    // 1 cat and 1 auction per round (or more if needed)
    const catInBagIndices = shuffledQuestions.slice(0, 2);
    const auctionIndices = shuffledQuestions.slice(2, 4);

    return {
      ...round,
      categories: round.categories.map((category, catIdx) => ({
        ...category,
        questions: category.questions.map((question, qIdx) => {
          // Preserve original type if it's special (like blitz)
          let type: Question['type'] = question.type || 'normal';

          // Only assign random special types if the question is normal
          if (type === 'normal') {
            if (catInBagIndices.some(idx => idx.catIdx === catIdx && idx.qIdx === qIdx)) {
              type = 'cat-in-a-bag';
            } else if (auctionIndices.some(idx => idx.catIdx === catIdx && idx.qIdx === qIdx)) {
              type = 'auction';
            }
          }

          return {
            ...question,
            type,
            value: round.id === 'round-2' ? question.value * 2 : question.value,
            isAnswered: false,
          };
        }),
      })),
    };
  });

  // Select 3 unique themes for the final of the current game (per requirements)
  const finalPerGame = 3;
  const finalStartIndex = (gameNumber % 3) * finalPerGame;
  const gameFinalPool = finalPool.slice(finalStartIndex, finalStartIndex + finalPerGame);
  
  return {
    rounds: processedRounds,
    finalQuestions: gameFinalPool,
  };
};
