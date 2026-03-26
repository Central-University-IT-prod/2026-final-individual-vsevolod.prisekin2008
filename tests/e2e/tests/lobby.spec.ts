import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Lobby Functionality', () => {
  let lobbyPage: LobbyPage;

  test.beforeEach(async ({ page }) => {
    lobbyPage = new LobbyPage(page);
    await lobbyPage.goto();
    // Reset state if needed, but localStorage is isolated per context
  });

  test('should have initial state with minimum players', async () => {
    // Check we have at least 3 players by default (based on useLobbyPlayers logic)
    await expect(lobbyPage.playerInputs).toHaveCount(3);
    
    // Check start button is enabled (if names are valid default)
    await expect(lobbyPage.startGameButton).toBeEnabled();
  });

  test('should allow adding players up to limit', async () => {
    // Get current count
    const initialCount = await lobbyPage.playerInputs.count();
    const playersToAdd = 5 - initialCount;

    for (let i = 0; i < playersToAdd; i++) {
      await lobbyPage.addPlayer();
    }

    await expect(lobbyPage.playerInputs).toHaveCount(5);
    
    // Try adding one more - button should be disabled
    await expect(lobbyPage.addPlayerButton).toBeDisabled();
  });

  test('should allow removing players down to limit', async () => {
    // Ensure we have more than minimum
    if (await lobbyPage.playerInputs.count() <= 3) {
      await lobbyPage.addPlayer();
    }
    
    const countBefore = await lobbyPage.playerInputs.count();
    await lobbyPage.removePlayer(countBefore - 1);
    
    await expect(lobbyPage.playerInputs).toHaveCount(countBefore - 1);

    // Try removing until min limit (assuming 2 or 3 is min)
    // Code says: canDelete = playersLength > 2, so min is 2? 
    // Wait, useLobbyPlayers initializes 3. Let's see if we can go down to 2.
    // LobbyPlayerControls: disabled={!canDelete}
    
    // Remove until 2
    while (await lobbyPage.playerInputs.count() > 2) {
       await lobbyPage.removePlayer(await lobbyPage.playerInputs.count() - 1);
    }
    
    // Try removing one more (should be disabled or not work)
    // Check if button is disabled
    await expect(lobbyPage.removePlayerButtons.first()).toBeDisabled();
  });

  test('should validate player names', async ({ page }) => {
    // Clear a player name
    await lobbyPage.setPlayerName(0, '');
    
    // Check for error state (border color or message)
    // The input should have class border-red-500
    await expect(lobbyPage.playerInputs.nth(0)).toHaveClass(/border-red-500/);
    
    // Start button might be disabled or show error
    // Code doesn't explicitly disable start button in useLobbyGame, but maybe validation runs on start
    await expect(lobbyPage.startGameButton).toBeDisabled();
    
    // Should still be on lobby (url not changed)
    await expect(page).toHaveURL(/\/lobby/);
  });

  test('should validate player keys', async () => {
    // Set invalid key (empty)
    await lobbyPage.setPlayerKey(0, '');
    
    // Check logic (maybe it reverts or shows error)
    // useLobbyPlayers: onUpdate key: e.target.value.slice(-1).toUpperCase()
    // It seems it just takes last char.
    
    await lobbyPage.setPlayerKey(0, 'xy');
    await expect(lobbyPage.playerKeyInputs.nth(0)).toHaveValue('Y'); // Should be last char uppercase
  });
});
