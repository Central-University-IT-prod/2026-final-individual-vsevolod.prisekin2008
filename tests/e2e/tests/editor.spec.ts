import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Game Editor', () => {
  let lobbyPage: LobbyPage;

  test.beforeEach(async ({ page }) => {
    // Start game first to access editor
    lobbyPage = new LobbyPage(page);

    await lobbyPage.goto();
    await lobbyPage.addPlayer();
    await lobbyPage.addPlayer();
    await lobbyPage.startGame();
    
    // Wait for game to load
    await expect(page).toHaveURL(/\/game/);
    await expect(page.getByTestId('game-board')).toBeVisible();
    
    // Enable Dev Mode
    await page.getByRole('button', { name: 'DEV' }).click();
    
    // Wait for dev controls to appear
    await expect(page.getByTestId('open-editor-btn')).toBeVisible();
  });

  test('should allow creating a new category and question', async ({ page }) => {
    // Open Editor
    await page.getByTestId('open-editor-btn').click();
    
    // Check if editor is open - check for title
    // "Редактор вопросов" is editor_title
    await expect(page.getByText('Редактор вопросов')).toBeVisible();
    
    // Add new category
    const addCategoryBtn = page.getByTestId('add-category-btn');
    await expect(addCategoryBtn).toBeVisible();
    await addCategoryBtn.click();
    
    // Fill category title
    // It creates a new category at the end. We need to find the last input for category title
    const categoryInputs = page.getByTestId('category-title-input');
    const lastCategoryInput = categoryInputs.last();
    
    // Wait for it to be visible before scrolling
    await expect(lastCategoryInput).toBeVisible();
    await lastCategoryInput.scrollIntoViewIfNeeded();
    await lastCategoryInput.fill('New Test Category');
    
    // Add question to this category
    // We need to find the "Add Question" button for the last category
    const addQuestionButtons = page.getByTestId('add-question-btn');
    await addQuestionButtons.last().click();
    
    // Fill question details
    // Question inputs: Text, Answer
    const questionTextInputs = page.getByTestId('question-text-input');
    await questionTextInputs.last().fill('What is 2+2?');
    
    const answerInputs = page.getByTestId('answer-input');
    await answerInputs.last().fill('4');
    
    // Save
    // The button might have different text depending on implementation, usually "Сохранить" or similar
    // Let's look for a button with save icon or text
    // In GameEditor.tsx: t('game.save_and_restart') || "Сохранить и перезапустить"
    await page.getByTestId('save-editor-btn').click();
    
    // Editor should close
    await expect(page.getByText('Редактор вопросов')).not.toBeVisible();
    
    // Verify changes persist
    // We can re-open editor and check
    await page.getByTestId('open-editor-btn').click();
    await expect(page.getByText('Редактор вопросов')).toBeVisible();
    
    // Check if values are present in inputs
    // Using locator with filter instead of getByDisplayValue to be safe
    // We check that at least one input has the correct value
    await expect(page.locator('input[value="New Test Category"]')).toBeVisible();
    
    // For textarea, checking value via filter might be tricky if not supported, but usually hasText works for value too
    // Alternatively, check by value attribute selector
    await expect(page.locator('textarea', { hasText: 'What is 2+2?' })).toBeVisible();
  });

  test('should allow searching categories', async ({ page }) => {
    // Open Editor
    await page.getByTestId('open-editor-btn').click();
    
    // Add a unique category for searching
    await page.getByTestId('add-category-btn').click();
    
    const categoryInputs = page.getByTestId('category-title-input');
    const lastCategoryInput = categoryInputs.last();
    await expect(lastCategoryInput).toBeVisible();
    await lastCategoryInput.scrollIntoViewIfNeeded();
    await lastCategoryInput.fill('Search Target');
    
    // Search for it
    // Placeholder is "Поиск..."
    const searchInput = page.getByPlaceholder('Поиск...');
    await searchInput.fill('Search Target');
    
    // Should see the category
    await expect(page.locator('input[data-testid="category-title-input"][value="Search Target"]')).toBeVisible();
    
    // Search for something that doesn't exist
    await searchInput.fill('Non Existent Category 12345');
    
    // Should show empty state "Ничего не найдено"
    await expect(page.getByText('Ничего не найдено')).toBeVisible();
    
    // Clear search
    await searchInput.fill('');
    await expect(page.locator('input[data-testid="category-title-input"][value="Search Target"]')).toBeVisible();
  });
});
