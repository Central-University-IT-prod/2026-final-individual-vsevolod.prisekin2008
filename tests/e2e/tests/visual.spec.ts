import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Visual Regression', () => {
  test('Lobby Page should match snapshot', async ({ page }) => {
    const lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();
    await expect(page).toHaveScreenshot('lobby-page.png');
  });

  test('Game Page should match snapshot', async ({ page }) => {
    const lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();
    await lobbyPage.addPlayer();
    await lobbyPage.addPlayer();
    await lobbyPage.startGame();
    await expect(page).toHaveURL(/\/game/);
    
    // Mask dynamic elements like timers or scores if they change automatically
    await expect(page).toHaveScreenshot('game-page.png', {
      mask: [page.locator('[data-testid="timer"]')] 
    });
  });

  test('Settings Page should match snapshot', async ({ page }) => {
    await page.goto('/settings');
    await expect(page).toHaveScreenshot('settings-page.png');
  });

  test('Editor Page should match snapshot', async ({ page }) => {
    const lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();
    await lobbyPage.addPlayer();
    await lobbyPage.addPlayer();
    await lobbyPage.startGame();
    await expect(page).toHaveURL(/\/game/);

    await page.getByRole('button', { name: /DEV/ }).click();
    await page.getByTestId('open-editor-btn').click();
    await expect(page.getByText('Редактор вопросов')).toBeVisible();
    
    await expect(page).toHaveScreenshot('editor-page.png');
  });
});
