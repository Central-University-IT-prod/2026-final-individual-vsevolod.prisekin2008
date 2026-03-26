import { test, expect } from '@playwright/test';
import { GamePage } from '../pages/GamePage';

const MOCK_ROUNDS = [
  {
    id: 'round-1',
    title: 'Round 1',
    categories: [
      {
        id: 'cat-1',
        title: 'Test Category',
        questions: [
          {
            id: 'q-1',
            text: 'Question 100',
            answer: 'Correct Answer',
            value: 100,
            type: 'normal',
            isAnswered: false
          },
          {
            id: 'q-2',
            text: 'Question 200',
            answer: 'Another Answer',
            value: 200,
            type: 'normal',
            isAnswered: false
          }
        ]
      }
    ]
  }
];

const MOCK_PLAYERS = [
  { id: 'p1', name: 'Player 1', score: 0, key: 'p1', color: 'blue' },
  { id: 'p2', name: 'Player 2', score: 0, key: 'p2', color: 'red' }
];

test.describe('Game Mechanics', () => {
  let gamePage: GamePage;

  test.beforeEach(async ({ page }) => {
    // Capture browser console logs
    page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));

    // Initialize game state with players and rounds
    // We navigate to lobby first to ensure storage is set correctly in the context
    await page.goto('/');
    
    await page.evaluate(({ players, rounds }) => {
      localStorage.setItem('jeopardy-players', JSON.stringify(players));
      localStorage.setItem('jeopardy-status-v3', '"round1"');
      localStorage.setItem('jeopardy-game-rounds-v3', JSON.stringify(rounds));
      localStorage.setItem('jeopardy-game-number-v3', '0');
      localStorage.setItem('jeopardy-round-index-v3', '0');
      localStorage.setItem('jeopardy-picker-v3', '"p1"'); // Set active picker
      
      // Add game data to prevent reset
      localStorage.setItem('jeopardy-game-data-v4', JSON.stringify({
          categoriesPool: rounds[0].categories,
          finalPool: []
      }));
    }, { players: MOCK_PLAYERS, rounds: MOCK_ROUNDS });

    // Now navigate to game
    gamePage = new GamePage(page);
    await page.goto('/game');
    
    // Check if we are redirected to lobby
    if (page.url().includes('lobby')) {
      console.log('Redirected to lobby! Players:', await page.evaluate(() => localStorage.getItem('jeopardy-players')));
      console.log('Status:', await page.evaluate(() => localStorage.getItem('jeopardy-status-v3')));
    }
    
    await expect(page).toHaveURL(/\/game/);
    await expect(page.locator('[data-testid="game-board"]')).toBeVisible({ timeout: 10000 });
  });

  test('should handle correct answer scoring', async () => {
    // Initial score check
    expect(await gamePage.getPlayerScore('Player 1')).toBe(0);

    // Select question (100 points)
    await gamePage.selectQuestion(0);
    
    // Buzz Player 1
    // Note: In actual game, we might need to simulate key press or use dev tools
    // The GamePage POM has buzz method?
    await gamePage.buzz(0);
    
    // Answer Correctly
    await gamePage.answerQuestion('Correct Answer');
    
    // Verify score update
    await expect(async () => {
      const score = await gamePage.getPlayerScore('Player 1');
      expect(score).toBe(100);
    }).toPass();

    // Verify question closes
    await expect(gamePage.answerInput).not.toBeVisible({ timeout: 5000 });
  });

  test('should handle incorrect answer and buzzer blocking', async () => {
    // Select question (200 points)
    // We expect 2 questions in the category. 
    // Wait for questions to be ready
    await expect(gamePage.questionCells).toHaveCount(2);
    
    await gamePage.selectQuestion(1);
    
    // Buzz Player 1
    await gamePage.buzz(0);
    
    // Answer Incorrectly
    await gamePage.answerQuestion('Wrong Answer');
    
    // Verify score deduction
    await expect(async () => {
      const score = await gamePage.getPlayerScore('Player 1');
      expect(score).toBe(-200);
    }).toPass();
    
    // Verify Player 1 cannot buzz again (input closed for them)
    // And input should be hidden until someone else buzzes
    await expect(gamePage.answerInput).not.toBeVisible();
    
    // Buzz Player 2 (should work)
    await gamePage.buzz(1);
    await expect(gamePage.answerInput).toBeVisible();
  });
});
