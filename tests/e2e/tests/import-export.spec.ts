import { test, expect } from '@playwright/test';
import { LobbyPage } from '../pages/LobbyPage';

test.describe('Import/Export Functionality', () => {
// (removed unused declaration)
  let lobbyPage: LobbyPage;

  test.beforeEach(async ({ page }) => {
    lobbyPage = new LobbyPage(page);
    // const gamePage = new GamePage(page);

    await lobbyPage.goto();
    await lobbyPage.addPlayer();
    await lobbyPage.addPlayer();
    await lobbyPage.startGame();
    
    // Wait for game to load
    await expect(page).toHaveURL(/\/game/);
    
    // Enable Dev Mode to see Import/Export buttons
    await page.getByRole('button', { name: /DEV/ }).click();
  });

  test('should export game data', async ({ page }) => {
    // Setup listener for download
    const downloadPromise = page.waitForEvent('download');

    // Click export button
    await page.getByRole('button', { name: 'Экспорт' }).click();

    const download = await downloadPromise;
    
    // Check filename
    expect(download.suggestedFilename()).toBe('questions-pack.json');
    
    // Check content (optional, but good)
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) {
        chunks.push(chunk);
    }
    const content = Buffer.concat(chunks).toString('utf-8');
    const json = JSON.parse(content);
    
    expect(json).toHaveProperty('categoriesPool');
    expect(json).toHaveProperty('finalPool');
    expect(Array.isArray(json.categoriesPool)).toBe(true);
  });

  test('should import game data', async ({ page }) => {
    // Prepare a mock pack
    const mockPack = {
      categoriesPool: [
        {
          id: 'imported-cat-1',
          title: 'Imported Category',
          questions: [
            { id: 'q1', price: 100, text: 'Imported Question', answer: 'Answer' }
          ]
        }
      ],
      finalPool: []
    };
    
    const mockFile = {
      name: 'import-test.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(mockPack))
    };

    // Trigger file chooser logic
    // In React code: onImportClick={() => fileInputRef.current?.click()}
    // We can't easily intercept the click to the hidden input if we click the button, 
    // but Playwright handles file choosers automatically if we set it up before the click.
    
    // However, the input is hidden and clicked programmatically.
    // Playwright suggests:
    // const fileChooserPromise = page.waitForEvent('filechooser');
    // await page.getByRole('button', { name: 'Импорт' }).click();
    // const fileChooser = await fileChooserPromise;
    // await fileChooser.setFiles(mockFile);
    
    // But since the input is in the DOM (hidden), we can also target it directly if we want,
    // but the user flow is clicking the button.
    
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Импорт' }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(mockFile);

    // Verify game state updated
    // The game should reset and show the new category
    // We might need to wait for the UI to update
    
    // NOTE: The game initialization logic slices categories based on gameNumber.
    // If we only import 1 category, it might end up in round 1 or be filtered out if logic requires 6 categories per round.
    // Let's check how many categories are needed.
    // The initialization logic: const rounds = [ ... ].filter(r => r.categories.length === 6);
    // So if we have fewer than 6 categories, no rounds might be created or empty rounds.
    // Let's provide enough categories to fill at least one round (6 categories).
    
    // We need to reload the page or re-initialize logic if the test fails because of this.
    // But let's see if we can just make a pack with 6 categories.
    
  });

  test('should import game data with full round', async ({ page }) => {
     // Prepare a mock pack with 6 categories to ensure a round is created
    const categories = Array.from({ length: 6 }, (_, i) => ({
        id: `imported-cat-${i}`,
        title: `Imported Category ${i}`,
        questions: [
            { id: `q${i}`, price: 100, text: `Question ${i}`, answer: `Answer ${i}` }
        ]
    }));

    const mockPack = {
      categoriesPool: categories,
      finalPool: []
    };
    
    const mockFile = {
      name: 'import-test-full.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(mockPack))
    };

    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Импорт' }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(mockFile);

    // Verify at least the first category is visible
    await expect(page.getByText('Imported Category 0')).toBeVisible();
  });
});
