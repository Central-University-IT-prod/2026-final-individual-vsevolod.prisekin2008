import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';
import { GamePage } from '../pages/GamePage';

test.describe('Full Game Flow', () => {
  test('should allow adding players, starting game, and answering questions', async ({ page }) => {
    const lobbyPage = new LobbyPage(page);
    const gamePage = new GamePage(page);

    // 1. Navigate to Lobby
    await lobbyPage.goto();

    // 2. Setup Players
    // Add 2 more players (default might be 0 or 2 depending on initial state, assuming 0 based on empty state check in code)
    // Actually code shows "No players yet" if 0.
    await lobbyPage.addPlayer(); 
    await lobbyPage.addPlayer();
    
    await lobbyPage.setPlayerName(0, 'Player One');
    await lobbyPage.setPlayerName(1, 'Player Two');

    // 3. Start Game
    await lobbyPage.startGame();
    await expect(page).toHaveURL(/\/game/);

    // 4. Game Interaction
    // Wait for board to load - check for game board visibility
    await expect(page.getByTestId('game-board')).toBeVisible({ timeout: 10000 });

    // Select a question
    await gamePage.selectQuestion(0);

    // Buzz in (Player One)
    await gamePage.buzz(0);

    // Answer Question
    // Note: We don't know the correct answer for random questions, so we just test the interaction
    await gamePage.answerQuestion('Test Answer');

    // Verify we are back to board or score updated (or reveal screen)
    // After answering, it usually shows the answer reveal or goes back
    // For now, just ensure no error and we proceeded
    await expect(gamePage.answerInput).not.toBeVisible();
  });
});
