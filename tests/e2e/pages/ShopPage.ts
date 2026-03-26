import { type Locator, type Page} from '@playwright/test';

export class ShopPage {
  readonly page: Page;
  readonly profilesList: Locator;
  readonly itemsGrid: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profilesList = page.locator('.space-y-3.overflow-y-auto');
    this.itemsGrid = page.locator('.grid.grid-cols-1.md\\:grid-cols-2');
    this.searchInput = page.getByPlaceholder(/Поиск|Search/i);
  }

  async goto() {
    await this.page.goto('/shop');
  }

  async selectProfile(name: string) {
    await this.profilesList.getByRole('button').filter({ hasText: name }).click();
  }

  async getProfileCoins(name: string): Promise<number> {
    const profileButton = this.profilesList.getByRole('button').filter({ hasText: name });
    const coinsText = await profileButton.locator('span').last().textContent();
    return parseInt(coinsText || '0', 10);
  }

  getItemCard(itemName: string): Locator {
    return this.itemsGrid.locator('> div').filter({ hasText: itemName });
  }

  async buyItem(itemName: string) {
    const card = this.getItemCard(itemName);
    await card.getByRole('button', { name: /Купить|Buy/i }).click();
  }

  async equipItem(itemName: string) {
    const card = this.getItemCard(itemName);
    await card.getByRole('button', { name: /Надеть|Equip/i }).click();
  }

  async isItemOwned(itemName: string): Promise<boolean> {
    const card = this.getItemCard(itemName);
    const text = await card.textContent();
    return text?.includes('Куплено') || text?.includes('Owned') || text?.includes('Экипировано') || text?.includes('Equipped') || false;
  }

  async isItemEquipped(itemName: string) {
    const card = this.getItemCard(itemName);
    // The item is equipped if:
    // 1. "Equipped" (Экипировано) text is visible (either in button or as status text)
    // 2. OR "Owned" (Куплено) is visible AND the "Equip" button is NOT visible/enabled (implies it's equipped if we assume logic holds, but strictly "Owned" just means owned).
    
    // However, looking at the UI logic:
    // If equipped: shows "Экипировано".
    // If owned but not equipped: shows "Куплено" AND "Надеть" button.
    
    // So strictly speaking, checking for "Экипировано" is correct.
    // If the test fails, it's because the UI didn't update to "Экипировано".
    
    // But wait, if we just bought it, and it auto-equipped, it should say "Экипировано".
    // If we manually equipped it, it should say "Экипировано".
    
    // Let's add a wait for the state to settle if needed, but Playwright's expect.toPass handles retries.
    // The issue might be that "Equipped" text is in English in the test regex?
    // The test uses /Экипировано|Equipped/i.
    
    // Let's verify what the locator finds.
    const isEquipped = await card.locator('text=Экипировано').isVisible();
    const isEquippedEn = await card.locator('text=Equipped').isVisible();
    
    return isEquipped || isEquippedEn;
  }
}
