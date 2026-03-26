import { test, expect } from '@playwright/test';

test.describe('Stats Feature', () => {
  test('should display stats page', async ({ page }) => {
    await page.goto('/stats');
    
    // Check for header
    await expect(page.locator('h1').filter({ hasText: /Статистика|Statistics/i })).toBeVisible();
    
    // Check for empty state or content
    // "История игр пока пуста" is the Russian translation for empty state
    const emptyState = page.locator('text=История игр пока пуста').or(page.locator('text=History is empty'));
    const statsContent = page.locator('text=Всего игр').or(page.locator('text=Total Games'));
    
    await expect(emptyState.or(statsContent)).toBeVisible();
  });

  test('should verify navigation from home', async ({ page }) => {
    await page.goto('/');
    
    // Find Stats card in the grid
    const statsCard = page.locator('.group').filter({ hasText: /Статистика|Stats/i }).last();
    await expect(statsCard).toBeVisible();
    await statsCard.click();
    
    await expect(page).toHaveURL(/\/stats/);
  });
});
