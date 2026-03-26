import { test, expect } from '@playwright/test';

test.describe('Settings Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should toggle theme', async ({ page }) => {
    // Open settings by clicking the card in the grid
    const settingsCard = page.locator('.group').filter({ hasText: /Настройки|Settings/i }).last();
    await expect(settingsCard).toBeVisible();
    await settingsCard.click();

    // Wait for modal and scope to it
    const modal = page.locator('.fixed.inset-0 .max-w-lg');
    await expect(modal).toBeVisible();

    // Find the item container and click its button
    // The item is a flex container with text and a button
    const themeItem = modal.locator('.flex', { hasText: /Тема|Theme/i }).last();
    await expect(themeItem).toBeVisible();
    const toggleButton = themeItem.locator('button');
    
    // Get initial HTML class
    const html = page.locator('html');
    const initialClass = await html.getAttribute('class');
    const isDark = initialClass?.includes('dark');
    
    // Click toggle button
    await toggleButton.click();
    
    // Verify class change
    if (isDark) {
      await expect(html).not.toHaveClass(/dark/);
    } else {
      await expect(html).toHaveClass(/dark/);
    }
  });

  test('should toggle sound', async ({ page }) => {
    const settingsCard = page.locator('.group').filter({ hasText: /Настройки|Settings/i }).last();
    await settingsCard.click();

    const modal = page.locator('.fixed.inset-0 .max-w-lg');
    await expect(modal).toBeVisible();

    const soundItem = modal.locator('.flex', { hasText: /Звук|Sound/i }).last();
    await expect(soundItem).toBeVisible();
    const toggleButton = soundItem.locator('button');
    
    // Just verify it's clickable and doesn't crash
    await toggleButton.click();
  });

  test('should toggle language', async ({ page }) => {
    const settingsCard = page.locator('.group').filter({ hasText: /Настройки|Settings/i }).last();
    await settingsCard.click();

    const modal = page.locator('.fixed.inset-0 .max-w-lg');
    await expect(modal).toBeVisible();

    const langItem = modal.locator('.flex', { hasText: /Язык|Language/i }).last();
    await expect(langItem).toBeVisible();
    const toggleButton = langItem.locator('button');
    
    // Check current language by modal title
    const settingsTitle = modal.locator('h2, h3').first();
    // Wait for title to be stable
    await expect(settingsTitle).toBeVisible();
    const isRu = await settingsTitle.textContent().then(t => t?.includes('Настройки'));
    
    await toggleButton.click();
    
    if (isRu) {
        // Should switch to English
        await expect(modal.locator('text=Settings')).toBeVisible();
        await expect(modal.locator('text=Language')).toBeVisible();
    } else {
        // Should switch to Russian
        await expect(modal.locator('text=Настройки')).toBeVisible();
        await expect(modal.locator('text=Язык')).toBeVisible();
    }
  });
});
