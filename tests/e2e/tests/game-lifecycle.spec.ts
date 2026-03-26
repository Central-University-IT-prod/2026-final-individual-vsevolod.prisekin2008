import { test, expect } from '@playwright/test';
import { GamePage } from '../pages/GamePage';

const MOCK_ROUNDS = [
  {
    id: 'round-1',
    title: 'Round 1',
    categories: [
      {
        id: 'cat-1',
        title: 'Category 1',
        questions: [
          {
            id: 'q-1-1',
            text: 'Question 1-1',
            answer: 'Answer 1-1',
            value: 100,
            type: 'normal',
            isAnswered: false
          }
        ]
      }
    ]
  },
  {
    id: 'round-2',
    title: 'Round 2',
    categories: [
      {
        id: 'cat-2',
        title: 'Category 2',
        questions: [
          {
            id: 'q-2-1',
            text: 'Question 2-1',
            answer: 'Answer 2-1',
            value: 200,
            type: 'normal',
            isAnswered: false
          }
        ]
      }
    ]
  }
];

const MOCK_FINAL_QUESTIONS = [
  {
    id: 'final-1',
    text: 'Final Question Text',
    answer: 'Final Answer',
    category: 'Final Category'
  }
];

const MOCK_PLAYERS = [
  { id: 'p1', name: 'Player 1', score: 1000, key: 'p1', color: 'blue' },
  { id: 'p2', name: 'Player 2', score: 500, key: 'p2', color: 'red' }
];

test.describe('Game Lifecycle', () => {
  let gamePage: GamePage;

  test.beforeEach(async ({ page }) => {
    // Setup game state with 2 rounds and final question
    await page.goto('/');
    
    await page.evaluate(({ players, rounds, finalQuestions }) => {
      localStorage.setItem('jeopardy-players', JSON.stringify(players));
      localStorage.setItem('jeopardy-status-v3', '"round1"');
      localStorage.setItem('jeopardy-game-rounds-v3', JSON.stringify(rounds));
      localStorage.setItem('jeopardy-game-number-v3', '0');
      localStorage.setItem('jeopardy-round-index-v3', '0');
      localStorage.setItem('jeopardy-picker-v3', '"p1"');
      localStorage.setItem('jeopardy-final-questions-v3', JSON.stringify(finalQuestions));
      
      localStorage.setItem('jeopardy-game-data-v4', JSON.stringify({
          categoriesPool: rounds[0].categories,
          finalPool: finalQuestions
      }));
    }, { players: MOCK_PLAYERS, rounds: MOCK_ROUNDS, finalQuestions: MOCK_FINAL_QUESTIONS });

    gamePage = new GamePage(page);
    await page.goto('/game');
  });

  test('should transition through rounds to final', async ({ page }) => {
    // --- ROUND 1 ---
    await expect(page.getByTestId('game-board')).toBeVisible();
    await expect(page.locator('text=Category 1')).toBeVisible();
    
    // Select and answer the only question in Round 1
    // Wait for questions to be ready
    await expect(gamePage.questionCells).toHaveCount(1);
    
    await gamePage.selectQuestion(0);
    await gamePage.buzz(0);
    await gamePage.answerQuestion('Answer 1-1');
    
    // Wait for Round Results
    const nextRoundBtn = page.getByRole('button', { name: /Следующий раунд|Next Round/i });
    await expect(nextRoundBtn).toBeVisible({ timeout: 10000 });
    await nextRoundBtn.click();
    
    // Wait for Round Results to disappear
    await expect(nextRoundBtn).not.toBeVisible();
    await expect(page.getByTestId('game-board')).toBeVisible();
    
    // --- ROUND 2 ---
    // Verify we are in Round 2
    await expect(page.locator('text=Category 2')).toBeVisible();
    
    // Select and answer the only question in Round 2
    await expect(gamePage.questionCells).toHaveCount(1);
    await gamePage.selectQuestion(0);
    await gamePage.buzz(0);
    await gamePage.answerQuestion('Answer 2-1');
    
    // Wait for Round Results (End of Main Stage)
    const goToFinalBtn = page.getByRole('button', { name: /Перейти к финалу|Go to Final/i });
    await expect(goToFinalBtn).toBeVisible({ timeout: 10000 });
    await goToFinalBtn.click();
    
    // --- FINAL ROUND ---
    // Verify Final Round UI
    // In Final Round, if there is only 1 category, it might auto-select or show it
    // Wait for transition
    await page.waitForTimeout(1000);
    
    // If category selection is required (elimination phase)
    const categoryBtn = page.locator('button', { hasText: /Final Category/i });
    if (await categoryBtn.isVisible()) {
        await categoryBtn.click();
    }
    
    // 2. Betting Phase
    // Player 1 (from MOCK_PLAYERS order) bets first
    await expect(page.locator('text=Ставка игрока Player 1')).toBeVisible();
    const betInput = page.getByPlaceholder('Ставка');
    await betInput.fill('100');
    
    // Confirm button "Готово, следующий игрок"
    const confirmBetBtn = page.getByRole('button', { name: /Готово/i });
    await confirmBetBtn.click();
    
    // Player 2 bets
    await expect(page.locator('text=Ставка игрока Player 2')).toBeVisible();
    await betInput.fill('200');
    // Confirm button "Готово, к вопросу"
    await confirmBetBtn.click();
    
    // 3. Question Phase
    // Player 1 "Ready" screen
    await expect(page.locator('text=Player 1, вы готовы?')).toBeVisible();
    const readyBtn = page.getByRole('button', { name: /Я готов!/i });
    await readyBtn.click();
    
    // Player 1 Answer
    await expect(page.locator('text=Ваш ответ, Player 1')).toBeVisible();
    const answerInput = page.getByPlaceholder('Ответ...');
    await answerInput.fill('Final Answer');
    
    const nextPlayerBtn = page.getByRole('button', { name: /Следующий игрок|Next Player/i });
    await nextPlayerBtn.click();
    
    // Player 2 "Ready" screen
    await expect(page.locator('text=Player 2, вы готовы?')).toBeVisible();
    await readyBtn.click();
    
    // Player 2 Answer
    await expect(page.locator('text=Ваш ответ, Player 2')).toBeVisible();
    await answerInput.fill('Wrong Answer');
    
    const finishQuestionBtn = page.getByRole('button', { name: /К результатам!|To Results!/i });
    await finishQuestionBtn.click();
    
    // 4. Reveal Phase
    await expect(page.locator('text=Правильный ответ')).toBeVisible();
    await expect(page.locator('text=Final Answer')).toBeVisible();
    
    const winnerBtn = page.getByRole('button', { name: /Узнать победителя|See Winner/i });
    await winnerBtn.click();
    
    // --- GAME RESULTS ---
    await expect(page.getByText(/Игра окончена|Game Over/i)).toBeVisible();
  });
});
