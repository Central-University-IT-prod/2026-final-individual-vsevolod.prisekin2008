import { type Page, type Locator } from '@playwright/test';

export class LobbyPage {
  readonly page: Page;
  readonly addPlayerButton: Locator;
  readonly startGameButton: Locator;
  readonly playerInputs: Locator;
  readonly profileSelectorButtons: Locator;

  readonly removePlayerButtons: Locator;
  readonly playerKeyInputs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addPlayerButton = page.getByRole('button', { name: /Добавить|Add/i });
    this.startGameButton = page.getByRole('button', { name: /Начать игру|Start game/i });
    // Use more specific selector or test id if available, falling back to placeholder
    this.playerInputs = page.getByPlaceholder(/Введите имя|Enter name/i);
    this.profileSelectorButtons = page.locator('button').filter({ hasText: /Выбрать профиль|Select profile/i });
    this.removePlayerButtons = page.getByRole('button', { name: /Удалить|Delete/i });
    this.playerKeyInputs = page.getByPlaceholder(/Клавиша|Key/i);
  }

  async goto() {
    await this.page.goto('/lobby');
  }

  async addPlayer() {
    await this.addPlayerButton.click();
  }

  async removePlayer(index: number) {
    await this.removePlayerButtons.nth(index).click();
  }

  async setPlayerName(index: number, name: string) {
    const input = this.playerInputs.nth(index);
    await input.click();
    await input.fill(name);
  }

  async setPlayerKey(index: number, key: string) {
    const input = this.playerKeyInputs.nth(index);
    await input.click();
    await input.fill(key);
  }

  async startGame() {
    await this.startGameButton.click();
  }
}
