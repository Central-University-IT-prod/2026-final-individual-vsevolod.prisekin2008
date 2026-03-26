import { test, expect } from '@playwright/test';
import { ProfilesPage } from '../pages/ProfilesPage';

test.describe('Profiles Feature', () => {
  let profilesPage: ProfilesPage;

  test.beforeEach(async ({ page }) => {
    // Clear existing profiles for clean state
    profilesPage = new ProfilesPage(page);
    await profilesPage.goto();
    
    await page.evaluate(() => {
      localStorage.setItem('jeopardy-profiles', JSON.stringify([]));
    });
    // Reload to apply cleared storage
    await page.reload();
  });

  test('should create and delete profiles', async ({ page }) => {
    const PROFILE_NAME = 'Test User';
    
    // 1. Create Profile
    await profilesPage.createButton.click();
    await profilesPage.nameInput.fill(PROFILE_NAME);
    await profilesPage.saveButton.click();
    
    // Verify profile appears
    const card = profilesPage.getProfileCard(PROFILE_NAME);
    await expect(card).toBeVisible();
    
    // 2. Persistence Check
    await page.reload();
    await expect(card).toBeVisible();
    
    // 3. Delete Profile
    // Handle confirmation dialog
    page.on('dialog', dialog => dialog.accept());
    
    await profilesPage.deleteProfile(PROFILE_NAME);
    await expect(card).not.toBeVisible();
  });

  test('should validate profile name', async () => {
    await profilesPage.createButton.click();
    await expect(profilesPage.nameInput).toBeVisible();
    
    // 3. Validation
    // Verify validation (button might be enabled but validation triggers on click/change)
    // Trigger validation by trying to save empty profile
    await profilesPage.saveButton.click();
    await expect(profilesPage.nameInput).toHaveClass(/border-red-500/);
    
    // Long name
    const longName = 'A'.repeat(20);
    await profilesPage.nameInput.fill(longName);
    // Expect error border or message
    await expect(profilesPage.nameInput).toHaveClass(/border-red-500/);
    
    // Valid name
    await profilesPage.nameInput.fill('Valid Name');
    await expect(profilesPage.nameInput).not.toHaveClass(/border-red-500/);
    await profilesPage.saveButton.click();
    await expect(profilesPage.getProfileCard('Valid Name')).toBeVisible();
  });
});
