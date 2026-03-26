import { test, expect } from '@playwright/test';
import { ShopPage } from '../pages/ShopPage';

test.describe('Shop Feature', () => {
  let shopPage: ShopPage;
  const PROFILE_NAME = 'Rich Player';
  // Using an item that is known to exist in src/data/shop-items.ts
  // id: 'background-science', name: 'shop.items.bg_science' -> "Научный фон"
  const ITEM_NAME = 'Научный фон'; 
  const ITEM_PRICE = 80;
  const INITIAL_COINS = 500;

  test.beforeEach(async ({ page }) => {
    shopPage = new ShopPage(page);

    // Seed localStorage with a profile
    await page.addInitScript(({ name, coins }) => {
      // Only set if not already present to avoid overwriting on reload
      if (!localStorage.getItem('jeopardy-profiles')) {
        const profile = { 
          id: 'test-profile-id', 
          name: name, 
          coins: coins,
          stats: {
            gamesPlayed: 0,
            gamesWon: 0,
            totalScore: 0,
            correctAnswers: 0,
            wrongAnswers: 0
          },
          unlockedItems: [],
          equippedItems: {}
        };
        localStorage.setItem('jeopardy-profiles', JSON.stringify([profile]));
      }
    }, { name: PROFILE_NAME, coins: INITIAL_COINS });
    
    await shopPage.goto();
  });

  test('should allow buying and equipping items', async ({ page }) => {
    // 1. Select the profile
    await shopPage.selectProfile(PROFILE_NAME);
    
    // Verify initial coins
    const coins = await shopPage.getProfileCoins(PROFILE_NAME);
    expect(coins).toBe(INITIAL_COINS);

    // 2. Find the item
    await shopPage.searchInput.fill(ITEM_NAME);
    
    // Verify item is not owned initially
    // We expect "Купить" (Buy) button to be visible
    const itemCard = shopPage.getItemCard(ITEM_NAME);
    await expect(itemCard.getByRole('button', { name: /Купить|Buy/i })).toBeVisible();
    
    // Buy item
    await shopPage.buyItem(ITEM_NAME);
    
    // 3. Verify coins deducted
    // Wait for coin update
    await expect(async () => {
      const newCoins = await shopPage.getProfileCoins(PROFILE_NAME);
      expect(newCoins).toBe(INITIAL_COINS - ITEM_PRICE);
    }).toPass();
    
    // 4. Verify item status & 5. Equip item
    // After buying, since we don't have any background equipped, it might be auto-equipped.
    // So we check for either "Equip" button or "Equipped" status.
    await expect(async () => {
      // Re-find the element to avoid stale reference
      const currentItemCard = shopPage.getItemCard(ITEM_NAME);
      
      const equipButton = currentItemCard.getByRole('button', { name: /Надеть|Equip/i });
      const equippedText = currentItemCard.getByText(/Экипировано|Equipped/i);
      
      // Either button should be visible or already equipped text
      const isEquipVisible = await equipButton.isVisible();
      const isEquippedVisible = await equippedText.isVisible();
      expect(isEquipVisible || isEquippedVisible).toBeTruthy();
      
      // If it's not equipped yet (button is enabled and says Equip), click it
      if (isEquipVisible && await equipButton.isEnabled()) {
          await equipButton.click();
      }
    }).toPass({ timeout: 10000 });

    // 6. Verify equipped status
    await expect(shopPage.getItemCard(ITEM_NAME).getByText(/Экипировано|Equipped/i)).toBeVisible();
    
    // 7. Verify balance unchanged after equip
    await expect(page.locator('[data-testid="user-balance"]')).toContainText('420'); // 500 - 80 = 420
    
    // 6. Verify persistence
    await page.reload();
    await shopPage.selectProfile(PROFILE_NAME);
    await shopPage.searchInput.fill(ITEM_NAME);
    await expect(async () => {
      const isEquipped = await shopPage.isItemEquipped(ITEM_NAME);
      expect(isEquipped).toBeTruthy();
    }).toPass();
  });

  test('should handle insufficient funds', async ({ page }) => {
    const POOR_PROFILE = 'Poor Player';
    await page.addInitScript(({ name }) => {
        const profile = { 
          id: 'poor-profile-id', 
          name: name, 
          coins: 0, // No coins
          stats: { gamesPlayed: 0, gamesWon: 0, totalScore: 0, correctAnswers: 0, wrongAnswers: 0 },
          unlockedItems: [],
          equippedItems: {}
        };
        const profiles = JSON.parse(localStorage.getItem('jeopardy-profiles') || '[]');
        profiles.push(profile);
        localStorage.setItem('jeopardy-profiles', JSON.stringify(profiles));
    }, { name: POOR_PROFILE });

    // Reload to pick up new localStorage data if needed, or just navigate
    // Since we added script before navigation in beforeEach, but here we add more.
    // We need to reload or re-go.
    await shopPage.goto();

    await shopPage.selectProfile(POOR_PROFILE);
    await shopPage.searchInput.fill(ITEM_NAME);
    
    const itemCard = shopPage.getItemCard(ITEM_NAME);
    const buyButton = itemCard.getByRole('button', { name: /Купить|Buy/i });
    
    // Button should be disabled
    await expect(buyButton).toBeDisabled();
  });
});
