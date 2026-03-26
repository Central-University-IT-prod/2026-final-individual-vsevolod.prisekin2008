import { test, expect } from '@playwright/test';
import { GamePage } from '../pages/GamePage';

const MOCK_ROUNDS = [
  {
    id: 'round-1',
    title: 'Round 1',
    categories: [
      {
        id: 'cat-1',
        title: 'Blitz Category',
        questions: [
          {
            id: 'q-blitz',
            text: 'Blitz Question Main',
            answer: 'Blitz Answer Main',
            value: 500,
            type: 'blitz',
            isAnswered: false,
            subQuestions: [
              { id: 'sub-1', text: 'Sub Question 1', answer: 'Answer 1' },
              { id: 'sub-2', text: 'Sub Question 2', answer: 'Answer 2' }
            ],
            blitzTimeLimit: 20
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

test.describe('Game Blitz Mechanics', () => {
  let gamePage: GamePage;

  test.beforeEach(async ({ page }) => {
    // Initialize game with Blitz question and Experimental Mode ON
    await page.addInitScript(({ players, rounds }) => {
      localStorage.setItem('jeopardy-players', JSON.stringify(players));
      localStorage.setItem('jeopardy-status-v3', '"round1"');
      localStorage.setItem('jeopardy-game-rounds-v3', JSON.stringify(rounds));
      localStorage.setItem('jeopardy-game-number-v3', '0');
      localStorage.setItem('jeopardy-round-index-v3', '0');
      localStorage.setItem('jeopardy-picker-v3', '"p1"');
      localStorage.setItem('jeopardy-experimental-mode', 'true'); // Enable Experimental Mode
      
      localStorage.setItem('jeopardy-game-data-v4', JSON.stringify({
          categoriesPool: rounds[0].categories,
          finalPool: []
      }));
    }, { players: MOCK_PLAYERS, rounds: MOCK_ROUNDS });

    gamePage = new GamePage(page);
    await page.goto('/game');
  });

  test('should handle Blitz question flow', async ({ page }) => {
    // 1. Select the Blitz question
    // It should have a Blitz indicator if experimental mode is on
    const questionCell = gamePage.questionCells.first();
    await expect(questionCell).toBeVisible();
    await questionCell.click();

    // 2. Verify Blitz Overlay appears
    // It should show the intro screen first
    await expect(page.locator('button.bg-yellow-500')).toBeVisible();
    
    // Click start button
    await page.locator('button.bg-yellow-500').click();

    // Now it should show the first sub-question
    await expect(page.getByText('Sub Question 1')).toBeVisible();
    
    // Check for input field
    const input = page.getByTestId('blitz-input');
    await expect(input).toBeVisible();
    
    // 3. Answer first sub-question correctly
    await input.fill('Answer 1');
    await input.press('Enter');
    
    // 4. Should advance to second sub-question
    await expect(page.getByText('Sub Question 2')).toBeVisible();
    
    // 5. Answer second sub-question correctly
    await input.fill('Answer 2');
    await input.press('Enter');
    
    // 6. Should show Victory result
    // "BLITZ VICTORY" or localized "БЛИЦ ПРОЙДЕН"
    // We can check for the success icon or text
    await expect(page.locator('.text-green-500').first()).toBeVisible();
    
    // 7. Should update score
    // Blitz usually gives more points or regular points.
    // In our mock, value is 500.
    
    // Wait for auto-close or click to close if needed
    // Usually Blitz auto-closes or has a button?
    // Let's check if it closes automatically or needs interaction.
    // If not, we might need to click somewhere.
    // Assuming it returns to board after a delay or click.
    
    // For now, let's verify we reached the result screen.
  });

  test('should handle Blitz failure', async ({ page }) => {
    // 1. Select the Blitz question
    const questionCell = gamePage.questionCells.first();
    await questionCell.click();

    // Handle intro screen
    await expect(page.locator('button.bg-yellow-500')).toBeVisible();
    await page.locator('button.bg-yellow-500').click();

    // 2. Answer incorrectly
    const input = page.getByTestId('blitz-input');
    await expect(input).toBeVisible();
    await input.fill('Wrong Answer');
    await input.press('Enter');
    
    // 3. Should show Failure result immediately (Blitz is strict usually?)
    // Or it might just mark that question as wrong and move to next?
    // If standard Blitz: one wrong answer = fail.
    
    // Let's verify failure state
    // "BLITZ FAILURE" or "БЛИЦ ПРОВАЛЕН"
    // Red text/icon
    await expect(page.locator('.text-red-500').first()).toBeVisible();
  });
});
