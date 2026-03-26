import { type Page, type Locator, expect } from '@playwright/test';

export class GamePage {
  readonly page: Page;
  readonly questionCells: Locator;
  readonly answerInput: Locator;
  readonly submitAnswerButton: Locator;
  readonly buzzerButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    // Questions are buttons with specific classes or text content
    this.questionCells = page.locator('button.group:not(:disabled)'); 
    this.answerInput = page.getByPlaceholder('Введите ответ...');
    this.submitAnswerButton = page.getByRole('button', { name: /Ответить|Answer/i });
    this.buzzerButtons = page.getByTestId('buzzer-button');
  }

  async goto() {
    await this.page.goto('/game');
  }

  async selectQuestion(index: number = 0) {
    const question = this.questionCells.nth(index);
    await expect(question).toBeVisible();
    await expect(question).toBeEnabled();
    await question.click({ force: true });
  }

  async buzz(playerIndex: number = 0) {
    // Wait for buzzer to appear
    await expect(this.buzzerButtons.first()).toBeVisible();
    await this.buzzerButtons.nth(playerIndex).click();
  }

  async answerQuestion(answer: string) {
    await this.answerInput.fill(answer);
    await this.submitAnswerButton.click();
  }

  async getPlayerScore(playerName: string): Promise<number> {
    const scoreText = await this.page
      .getByTestId(`player-card-${playerName}`)
      .getByTestId('player-score')
      .textContent();
    return parseInt(scoreText || '0', 10);
  }

  async waitForQuestionToClose() {
    await expect(this.answerInput).not.toBeVisible();
    await expect(this.buzzerButtons.first()).not.toBeVisible(); // Or visible if incorrect?
  }
}
