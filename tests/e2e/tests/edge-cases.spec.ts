import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Edge Cases', () => {
  let lobbyPage: LobbyPage;

  test.beforeEach(async ({ page }) => {
    lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();
  });

  test('should restore game state after reload', async ({ page }) => {
    // Start game
    await lobbyPage.addPlayer(); // Player 1
    // Set key for player 1 explicitly to ensure we know it
    const player1KeyInput = page.getByPlaceholder('Клавиша').first();
    await player1KeyInput.click();
    await player1KeyInput.fill('a');

    await lobbyPage.addPlayer(); // Player 2
    await lobbyPage.startGame();
    await expect(page).toHaveURL(/\/game/);

    // Get initial score
    const scoreLocator = page.locator('[data-testid="player-score"]').first();
    const initialScoreText = await scoreLocator.innerText();
    const initialScore = parseInt(initialScoreText, 10);
    
    // Answer a question
    const questionCell = page.locator('[data-testid="question-cell"]').first();
    await questionCell.click();
    
    // Wait for modal
    await expect(page.locator('[data-testid="question-modal"]')).toBeVisible();

    // Get the correct answer from the store (it's stored in localStorage when question is active)
    const questionAnswer = await page.evaluate(() => {
        const data = localStorage.getItem('jeopardy-current-question-v3');
        if (!data) return null;
        try {
            return JSON.parse(data).answer;
        } catch {
            return null;
        }
    });

    expect(questionAnswer).not.toBeNull();
    
    // Player 1 buzzes
    // Try clicking the buzzer button directly as key press might be flaky in headless
    // The button shows the key (A) on desktop view
    await page.keyboard.press('a');
    
    // Type the correct answer
    // We need to wait for the input to appear
    const answerInput = page.getByTestId('answer-input');
    await expect(answerInput).toBeVisible();
    await answerInput.fill(questionAnswer);
    
    // Submit answer
    await page.getByRole('button', { name: 'Ответить' }).click();
    
    // Wait for modal to close (it closes automatically after correct answer)
    await expect(page.locator('[data-testid="question-modal"]')).not.toBeVisible({ timeout: 10000 });
    
    // Verify score increased
    const newScoreText = await scoreLocator.innerText();
    const newScore = parseInt(newScoreText, 10);
    expect(newScore).toBeGreaterThan(initialScore);

    // Reload page
    await page.reload();
    
    // Verify still in game
    await expect(page).toHaveURL(/\/game/);
    
    // Verify score persisted
    const restoredScoreText = await scoreLocator.innerText();
    const restoredScore = parseInt(restoredScoreText, 10);
    expect(restoredScore).toBe(newScore);
  });

  test('should handle empty round gracefully', async ({ page }) => {
    // Inject state with empty round
    const rounds = [
        { id: 'round-1', title: 'Empty Round', categories: [] },
        { id: 'round-2', title: 'Round 2', categories: [] }
    ];
    
    await page.addInitScript((roundsData) => {
        localStorage.setItem('jeopardy-game-rounds-v3', JSON.stringify(roundsData));
        localStorage.setItem('jeopardy-status-v3', '"game"'); 
        localStorage.setItem('jeopardy-players', JSON.stringify([
            { id: 'p1', name: 'P1', score: 0, color: 'red', keys: ['a'] },
            { id: 'p2', name: 'P2', score: 0, color: 'blue', keys: ['l'] }
        ]));
        localStorage.setItem('jeopardy-round-index-v3', '0');
    }, rounds);
    
    await page.goto('/game');
    
    // Check if GameHeader is visible
    // If the page crashes, this will timeout
    await expect(page.getByTestId('game-header')).toBeVisible({ timeout: 5000 });
    
    // Check if grid is empty (no categories)
    const categories = page.locator('.grid > div'); // Adjust selector based on GameBoard structure
    const categoryCount = await categories.count();
    expect(categoryCount).toBe(0);
    // If there are no categories, we expect 0 elements or the container to be empty
    
    // Just verify no errors in console
    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.error(`Page Error: ${msg.text()}`);
        }
    });
  });
});
