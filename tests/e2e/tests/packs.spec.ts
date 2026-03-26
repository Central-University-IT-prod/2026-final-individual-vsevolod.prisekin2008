import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Packs Library', () => {
  let lobbyPage: LobbyPage;

  test.beforeEach(async ({ page }) => {
    // Clear saved packs
    await page.addInitScript(() => {
      localStorage.removeItem('jeopardy-saved-packs-v1');
    });

    lobbyPage = new LobbyPage(page);

    // Start game properly
    await lobbyPage.goto();
    await lobbyPage.addPlayer(); // Player 1
    await lobbyPage.addPlayer(); // Player 2
    await lobbyPage.startGame();
    
    // Wait for game to load
    await expect(page).toHaveURL(/\/game/);
    
    // Enable Dev Mode to access Library button
    // The button might be "DEV OFF" initially
    await page.getByRole('button', { name: /DEV/ }).click();
  });

  test('should save, load and delete a pack', async ({ page }) => {
    // 1. Open Library
    // Assuming the button in header is "Библиотека" or icon with title
    // Let's check GameHeader.tsx or just try finding by text/title
    await page.getByRole('button', { name: 'Библиотека' }).click(); // Use getByRole for button text
    
    // Check for modal content
    await expect(page.getByText('Сохранить текущий пакет')).toBeVisible();

    // 2. Save current game as "Test Pack"
    const packNameInput = page.getByPlaceholder('Название пакета...');
    await expect(packNameInput).toBeVisible();
    await packNameInput.fill('Test Pack');
    
    await page.getByRole('button', { name: 'Сохранить', exact: true }).click();

    // 3. Verify "Test Pack" appears in list
    await expect(page.getByText('Test Pack')).toBeVisible();

    // 4. Close Library
    await page.getByRole('button', { name: 'Закрыть' }).click(); // Check if close button has text or title

    // 5. Open Library again
    await page.getByRole('button', { name: 'Библиотека' }).click();

    // 6. Load "Test Pack"
    // Find row with "Test Pack"
    const packRow = page.getByTestId('pack-library-item').filter({ hasText: 'Test Pack' });
    
    // Click Load button
    await packRow.getByRole('button', { name: 'Загрузить' }).click();

    // 7. Verify Library closed
    await expect(page.getByText('Сохранить текущий пакет')).not.toBeVisible();

    // 8. Open Library to delete
    await page.getByRole('button', { name: 'Библиотека' }).click();

    // 9. Delete "Test Pack"
    // Mock confirm dialog
    page.on('dialog', dialog => dialog.accept());
    
    // Click Delete button (icon with title "Удалить")
    await packRow.getByRole('button', { name: 'Удалить' }).click();

    // 10. Verify it's gone
    await expect(page.getByText('Test Pack')).not.toBeVisible();
  });
});
