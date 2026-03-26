import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { Onboarding } from '@/components/onboarding/Onboarding';
import { useAtom, useSetAtom } from 'jotai';
import { useNavigate } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach, type Mock } from 'vitest';

// Mock jotai
vi.mock('jotai', () => ({
  useAtom: vi.fn(),
  useAtomValue: vi.fn(),
  useSetAtom: vi.fn(),
  atom: vi.fn(),
}));

// Mock react-router-dom
vi.mock('react-router-dom', () => ({
  useNavigate: vi.fn(),
  useLocation: vi.fn().mockReturnValue({ pathname: '/' }),
}));

// Mock images
vi.mock('@/img/motti/motti-1.png', () => ({ default: 'motti-1.png' }));
vi.mock('@/img/motti/motti-2.png', () => ({ default: 'motti-2.png' }));
vi.mock('@/img/motti/motti-3.png', () => ({ default: 'motti-3.png' }));
vi.mock('@/img/motti/motti-4.png', () => ({ default: 'motti-4.png' }));
vi.mock('@/img/motti/motti-5.png', () => ({ default: 'motti-5.png' }));

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>,
    img: ({ ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />,
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// Mock store
vi.mock('@/store/onboarding', () => ({
  isOnboardingActiveAtom: 'isOnboardingActiveAtom',
  onboardingStepIndexAtom: 'onboardingStepIndexAtom',
  finishOnboardingAtom: 'finishOnboardingAtom',
  hasSeenOnboardingAtom: 'hasSeenOnboardingAtom',
}));

vi.mock('@/store/game', () => ({
  playersAtom: 'playersAtom',
  gameRoundsAtom: 'gameRoundsAtom',
  gameStatusAtom: 'gameStatusAtom',
  currentRoundIndexAtom: 'currentRoundIndexAtom',
}));

// Mock translation
vi.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({
    t: (key: string) => {
      if (key === 'common.next') return 'Далее';
      if (key === 'common.finish') return 'Завершить';
      if (key === 'common.skip_tutorial') return 'Пропустить обучение';
      if (key === 'common.back') return 'Назад';
      return key;
    },
  }),
}));

describe('Onboarding', () => {
  const mockNavigate = vi.fn();
  const mockSetCurrentStepIndex = vi.fn();
  const mockFinishOnboarding = vi.fn();

  beforeEach(() => {
    (useNavigate as Mock).mockReturnValue(mockNavigate);
    (useSetAtom as Mock).mockReturnValue(vi.fn());
    
    // Default mock implementation for useAtom
    (useAtom as Mock).mockImplementation((atom: unknown) => {
      if (atom === 'isOnboardingActiveAtom') return [true, vi.fn()];
      if (atom === 'onboardingStepIndexAtom') return [0, mockSetCurrentStepIndex];
      if (atom === 'finishOnboardingAtom') return [null, mockFinishOnboarding];
      if (atom === 'playersAtom') return [[], vi.fn()];
      if (atom === 'gameRoundsAtom') return [[], vi.fn()];
      if (atom === 'gameStatusAtom') return ['lobby', vi.fn()];
      if (atom === 'currentRoundIndexAtom') return [0, vi.fn()];
      return [null, vi.fn()];
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders correctly when active', () => {
    render(<Onboarding />);
    
    expect(screen.getByText('Далее')).toBeInTheDocument();
    expect(screen.getByText('Пропустить обучение')).toBeInTheDocument();
    expect(screen.getByAltText('Motti')).toBeInTheDocument();
  });

  it('does not render when inactive', () => {
    (useAtom as Mock).mockImplementation((atom: unknown) => {
      if (atom === 'isOnboardingActiveAtom') return [false, vi.fn()];
      if (atom === 'onboardingStepIndexAtom') return [0, mockSetCurrentStepIndex];
      if (atom === 'finishOnboardingAtom') return [null, mockFinishOnboarding];
      if (atom === 'playersAtom') return [[], vi.fn()];
      if (atom === 'gameRoundsAtom') return [[], vi.fn()];
      if (atom === 'gameStatusAtom') return ['lobby', vi.fn()];
      if (atom === 'currentRoundIndexAtom') return [0, vi.fn()];
      return [null, vi.fn()];
    });

    const { container } = render(<Onboarding />);
    expect(container).toBeEmptyDOMElement();
  });

  it('navigates to next step on click', () => {
    render(<Onboarding />);
    
    fireEvent.click(screen.getByText('Далее'));
    expect(mockSetCurrentStepIndex).toHaveBeenCalledWith(expect.any(Function));
  });

  it('finishes onboarding on skip', () => {
    render(<Onboarding />);
    
    fireEvent.click(screen.getByText('Пропустить обучение'));
    expect(mockFinishOnboarding).toHaveBeenCalled();
  });
});
