import { type Locator, type Page } from '@playwright/test';

export class ProfilesPage {
  readonly page: Page;
  readonly createButton: Locator;
  readonly nameInput: Locator;
  readonly saveButton: Locator;
  readonly profilesList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.createButton = page.getByRole('button', { name: /Создать профиль|Create Profile/i });
    this.nameInput = page.getByPlaceholder(/Имя профиля|Profile name/i);
    this.saveButton = page.getByRole('button', { name: /Сохранить|Save/i });
    this.profilesList = page.locator('.grid.grid-cols-1.md\\:grid-cols-2');
  }

  async goto() {
    await this.page.goto('/profiles');
  }

  async createProfile(name: string) {
    await this.createButton.click();
    await this.nameInput.fill(name);
    await this.saveButton.click();
  }

  getProfileCard(name: string): Locator {
    return this.profilesList.locator('> div').filter({ hasText: name });
  }

  async deleteProfile(name: string) {
    const card = this.getProfileCard(name);
    await card.hover();
    // Locate the delete button inside the card. It's the button with the trash icon.
    // We can use a locator that finds a button containing the svg.lucide-trash-2
    await card.locator('button:has(svg.lucide-trash-2)').click();
  }

  async editProfile(name: string) {
    const card = this.getProfileCard(name);
    await card.click();
  }
}
