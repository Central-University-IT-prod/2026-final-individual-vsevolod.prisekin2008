import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Advanced Game Editor', () => {
  let lobbyPage: LobbyPage;

  test.beforeEach(async ({ page }) => {
    lobbyPage = new LobbyPage(page);
    // GamePage is initialized inside tests if needed, or we just use page fixtures directly
    
    await lobbyPage.goto();
    await lobbyPage.addPlayer();
    await lobbyPage.addPlayer();
    await lobbyPage.startGame();
    
    // Wait for game to load
    await expect(page).toHaveURL(/\/game/);
    
    // Enable Dev Mode and open Editor
    await page.getByRole('button', { name: /DEV/ }).click();
    await page.getByTestId('open-editor-btn').click();
    await expect(page.getByText('Редактор вопросов')).toBeVisible();
  });

  test('should allow changing question type', async ({ page }) => {
    // Add category and question
    await page.getByTestId('add-category-btn').click();
    await page.getByTestId('add-question-btn').last().click();

    // Check default type
    const typeSelect = page.getByTestId('question-type-select').last();
    await expect(typeSelect).toHaveValue('normal');

    // Change to Auction
    await typeSelect.selectOption('auction');
    await expect(typeSelect).toHaveValue('auction');

    // Change to Cat in a Bag
    await typeSelect.selectOption('cat-in-a-bag');
    await expect(typeSelect).toHaveValue('cat-in-a-bag');
  });

  test('should allow uploading and removing media', async ({ page }) => {
    // Add category and question
    await page.getByTestId('add-category-btn').click();
    await page.getByTestId('add-question-btn').last().click();

    // Upload image
    const fileInput = page.getByTestId('media-upload-input').last();
    
    // Create a mock file
    await fileInput.setInputFiles({
      name: 'test-image.png',
      mimeType: 'image/png',
      buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')
    });

    // Check preview visibility
    await expect(page.getByTestId('media-preview')).toBeVisible();

    // Remove media
    await page.getByTestId('delete-media-btn').click();
    await expect(page.getByTestId('media-preview')).not.toBeVisible();
  });

  test('should allow deleting questions and categories', async ({ page }) => {
    // Get initial count
    const initialCount = await page.getByTestId('category-title-input').count();

    // Add 2 categories
    await page.getByTestId('add-category-btn').click();
    await page.getByTestId('category-title-input').last().fill('Category 1');
    
    await page.getByTestId('add-category-btn').click();
    await page.getByTestId('category-title-input').last().fill('Category 2');

    // Verify 2 categories added
    await expect(page.getByTestId('category-title-input')).toHaveCount(initialCount + 2);

    // Delete 'Category 1'
    // Use the input as anchor to find the delete button in the same header container
    await page.locator('input[value="Category 1"]').locator('..').getByTestId('delete-category-btn').click();

    // Verify count decreased
    await expect(page.getByTestId('category-title-input')).toHaveCount(initialCount + 1);
    await expect(page.locator('input[value="Category 2"]')).toBeVisible();
    await expect(page.locator('input[value="Category 1"]')).not.toBeVisible();

    // Add question to 'Category 2'
    // Find the category container for Category 2
    // We filter for a div that contains the input, and also contains the add-question-btn (to distinguish from header div)
    const cat2Container = page.locator('div').filter({ has: page.locator('input[value="Category 2"]') }).filter({ has: page.getByTestId('add-question-btn') }).last();
    
    await cat2Container.getByTestId('add-question-btn').click();
    
    // Fill question
    const cat2Questions = cat2Container.getByTestId('question-text-input');
    await cat2Questions.last().fill('Question to delete');

    // Verify question exists
    await expect(cat2Container.getByTestId('question-text-input')).toHaveCount(1);

    // Delete question
    await cat2Container.getByTestId('delete-question-btn').last().click();

    // Verify question gone
    await expect(cat2Container.getByTestId('question-text-input')).toHaveCount(0);
  });
});
