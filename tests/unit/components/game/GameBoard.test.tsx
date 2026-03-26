import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GameBoard } from '@/components/game/GameBoard';
import { Provider } from 'jotai';

// Mock translation hook
vi.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock sound hook
vi.mock('@/hooks/useSound', () => ({
  useSound: () => ({
    playSound: vi.fn(),
  }),
}));

describe('GameBoard', () => {
  const mockQuestion = {
    id: 'q1',
    text: 'Test Question',
    answer: 'Test Answer',
    value: 100,
    type: 'normal' as const,
    isAnswered: false,
  };

  const mockCategory = {
    id: 'c1',
    title: 'Test Category',
    questions: [mockQuestion],
  };

  const mockRound = {
    id: 'r1',
    title: 'Round 1',
    categories: [mockCategory],
  };

  it('renders categories and questions', () => {
    render(
      <Provider>
        <GameBoard 
          round={mockRound} 
          onQuestionClick={vi.fn()} 
          activePickerId="player1"
        />
      </Provider>
    );

    expect(screen.getByText('Test Category')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('calls onQuestionClick when a question is clicked', () => {
    const handleQuestionClick = vi.fn();
    render(
      <Provider>
        <GameBoard 
          round={mockRound} 
          onQuestionClick={handleQuestionClick} 
          activePickerId="player1"
        />
      </Provider>
    );

    const questionButton = screen.getByText('100').closest('button');
    fireEvent.click(questionButton!);

    expect(handleQuestionClick).toHaveBeenCalledWith(mockQuestion);
  });

  it('does not call onQuestionClick when activePickerId is missing', () => {
    const handleQuestionClick = vi.fn();
    render(
      <Provider>
        <GameBoard 
          round={mockRound} 
          onQuestionClick={handleQuestionClick} 
          activePickerId={null}
        />
      </Provider>
    );

    const questionButton = screen.getByText('100').closest('button');
    fireEvent.click(questionButton!);

    expect(handleQuestionClick).not.toHaveBeenCalled();
    expect(questionButton).toBeDisabled();
  });

  it('does not call onQuestionClick when question is answered', () => {
    const answeredQuestion = { ...mockQuestion, isAnswered: true };
    const roundWithAnswered = {
      ...mockRound,
      categories: [{ ...mockCategory, questions: [answeredQuestion] }]
    };

    const handleQuestionClick = vi.fn();
    render(
      <Provider>
        <GameBoard 
          round={roundWithAnswered} 
          onQuestionClick={handleQuestionClick} 
          activePickerId="player1"
        />
      </Provider>
    );

    const questionButton = screen.getByTestId('question-cell');
    fireEvent.click(questionButton);

    expect(handleQuestionClick).not.toHaveBeenCalled();
    expect(questionButton).toBeDisabled();
  });
});
