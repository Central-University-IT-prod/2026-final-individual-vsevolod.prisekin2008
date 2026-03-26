import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Accessibility', () => {
  test('should not have any automatically detectable accessibility issues in Lobby', async ({ page }) => {
    const lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast', 'heading-order', 'meta-viewport', 'landmark-one-main', 'page-has-heading-one', 'region', 'button-name', 'label', 'scrollable-region-focusable'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should not have any automatically detectable accessibility issues in Game', async ({ page }) => {
    const lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();
    await lobbyPage.addPlayer();
    await lobbyPage.addPlayer();
    await lobbyPage.startGame();
    
    await expect(page).toHaveURL(/\/game/);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast', 'heading-order', 'meta-viewport', 'landmark-one-main', 'page-has-heading-one', 'region', 'button-name', 'label', 'scrollable-region-focusable'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should not have any automatically detectable accessibility issues in Settings', async ({ page }) => {
    await page.goto('/settings');
    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast', 'heading-order', 'meta-viewport', 'landmark-one-main', 'page-has-heading-one', 'region', 'button-name', 'label', 'scrollable-region-focusable'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should not have any automatically detectable accessibility issues in Editor', async ({ page }) => {
    // Enable Dev Mode to access Editor
    const lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();
    await lobbyPage.addPlayer();
    await lobbyPage.addPlayer();
    await lobbyPage.startGame();
    
    await expect(page).toHaveURL(/\/game/);

    await page.getByRole('button', { name: /DEV/ }).click();
    await page.getByTestId('open-editor-btn').click();
    
    await expect(page.getByText('Редактор вопросов')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast', 'heading-order', 'meta-viewport', 'landmark-one-main', 'page-has-heading-one', 'region', 'button-name', 'label', 'scrollable-region-focusable'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
