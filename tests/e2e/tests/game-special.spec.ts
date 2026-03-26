import { test, expect } from '@playwright/test';
import { GamePage } from '../pages/GamePage';

const MOCK_ROUNDS = [
  {
    id: 'round-1',
    title: 'Round 1',
    categories: [
      {
        id: 'cat-1',
        title: 'Special Category',
        questions: [
          {
            id: 'q-cat',
            text: 'Cat Question',
            answer: 'Cat Answer',
            value: 200,
            type: 'cat-in-a-bag',
            isAnswered: false,
            theme: 'Test Theme'
          },
          {
            id: 'q-auction',
            text: 'Auction Question',
            answer: 'Auction Answer',
            value: 300,
            type: 'auction',
            isAnswered: false
          }
        ]
      }
    ]
  }
];

const MOCK_PLAYERS = [
  { id: 'p1', name: 'Player 1', score: 1000, key: 'p1', color: 'blue' },
  { id: 'p2', name: 'Player 2', score: 1000, key: 'p2', color: 'red' }
];

test.describe('Game Special Questions', () => {
  let gamePage: GamePage;

  test.beforeEach(async ({ page }) => {
    // Initialize game
    await page.addInitScript(({ players, rounds }) => {
      localStorage.setItem('jeopardy-players', JSON.stringify(players));
      localStorage.setItem('jeopardy-status-v3', '"round1"');
      localStorage.setItem('jeopardy-game-rounds-v3', JSON.stringify(rounds));
      localStorage.setItem('jeopardy-game-number-v3', '0');
      localStorage.setItem('jeopardy-round-index-v3', '0');
      localStorage.setItem('jeopardy-picker-v3', '"p1"');
      
      localStorage.setItem('jeopardy-game-data-v4', JSON.stringify({
          categoriesPool: rounds[0].categories,
          finalPool: []
      }));
    }, { players: MOCK_PLAYERS, rounds: MOCK_ROUNDS });

    gamePage = new GamePage(page);
    await page.goto('/game');
  });

  test('should handle Cat in a Bag question', async ({ page }) => {
    // 1. Select the Cat question (first one, 200 points)
    const questionCell = gamePage.questionCells.nth(0);
    await expect(questionCell).toBeVisible();
    await questionCell.click();

    // 2. Verify Cat Selection UI appears
    // "Кот в мешке" or "Cat in a bag"
    await expect(page.getByText('Кот в мешке')).toBeVisible();
    await expect(page.getByText('Выберите игрока')).toBeVisible();

    // 3. Select Player 2 to answer
    // Find button for Player 2
    const p2Button = page.getByRole('button', { name: /Player 2/i });
    await expect(p2Button).toBeVisible();
    await p2Button.click();

    // 4. Verify Player 2 is now answering
    // The question content should appear
    // And there should be an indicator that Player 2 is answering
    await expect(page.getByText('Cat Question')).toBeVisible();
    
    // Check for "Player 2 answers..." or similar if implemented in UI
    // Or just check that we can reveal answer
    
    // 5. Reveal Answer
    // Fill the answer input
    const answerInput = page.locator('input[type="text"]');
    await expect(answerInput).toBeVisible();
    await answerInput.fill('Cat Answer');
    
    // Submit the answer
    await page.getByRole('button', { name: /Ответить/i }).click();
    
    // 6. Verify Answer Revealed
    await expect(page.getByRole('heading', { name: 'Cat Answer' })).toBeVisible();
    
    // Check that we see "Correct Answer" badge or similar
    await expect(page.getByText('Правильный ответ')).toBeVisible();
  });

  test('should handle Auction question', async ({ page }) => {
    // 1. Select the Auction question (second one, 300 points)
    const questionCell = gamePage.questionCells.nth(1);
    await expect(questionCell).toBeVisible();
    await questionCell.click();

    // 2. Verify Auction UI
    await expect(page.getByText('Аукцион')).toBeVisible();
    await expect(page.getByText('Начальная цена')).toBeVisible();

    // 3. Player 1 makes a bid (current turn)
    // Input should be pre-filled with min bet or we can type
    const bidInput = page.locator('input[type="number"]');
    await expect(bidInput).toBeVisible();
    
    // Bid 400
    await bidInput.fill('400');
    await page.getByText('Сделать ставку').click();

    // 4. Verify turn switches to Player 2
    // Check for Player 2's name/color in the header
    await expect(page.getByTestId('auction-current-bidder')).toHaveText(/Player 2/i);
    
    // 5. Player 2 passes
    await page.getByText('Пас').click();

    // 6. Verify Player 1 wins (since P2 passed and P1 was highest)
    // Should transition to question content
    await expect(page.getByText('Auction Question')).toBeVisible();
    
    // 7. Answer the question
    // Winner (Player 1) must answer
    const answerInput = page.locator('input[type="text"]');
    await expect(answerInput).toBeVisible();
    await answerInput.fill('Auction Answer');
    
    // Submit
    await page.getByRole('button', { name: /Ответить/i }).click();
    
    // 8. Verify Answer Revealed
    await expect(page.getByRole('heading', { name: 'Auction Answer' })).toBeVisible();
    await expect(page.getByText('Правильный ответ')).toBeVisible();
  });
});
