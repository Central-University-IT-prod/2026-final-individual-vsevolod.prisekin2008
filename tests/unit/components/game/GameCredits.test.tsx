import { render, screen, fireEvent, act } from '@testing-library/react';
import { GameCredits } from '@/components/game/GameCredits';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import type { Player, UserProfile } from '@/types/game';

// Mock Lucide icons
vi.mock('lucide-react', () => ({
  X: () => <div data-testid="close-icon" />,
}));

const { mockUseAtomValue } = vi.hoisted(() => {
  return { mockUseAtomValue: vi.fn() };
});

vi.mock('jotai', async (importOriginal) => {
  const actual = await importOriginal<typeof import('jotai')>();
  return {
    ...actual,
    useAtomValue: () => mockUseAtomValue(),
  };
});

describe('GameCredits', () => {
  const mockOnClose = vi.fn();
  
  const winner: Player = {
    id: '1',
    name: 'Winner',
    score: 5000,
    key: '1',
    color: '#000000',
  };
  
  const loser: Player = {
    id: '2',
    name: 'Loser',
    score: 2000,
    key: '2',
    color: '#ffffff',
  };

  const players = [winner, loser];
  const profiles: UserProfile[] = [];

  beforeEach(() => {
    vi.useFakeTimers();
    mockOnClose.mockClear();
    mockUseAtomValue.mockReturnValue('ru'); // Default to Russian
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('renders logo initially', () => {
    render(<GameCredits players={players} profiles={profiles} onClose={mockOnClose} />);
    
    expect(screen.getByRole('heading', { name: /СВОЯ/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ИГРА/i })).toBeInTheDocument();
  });

  it('transitions to crawl text after timeout', () => {
    render(<GameCredits players={players} profiles={profiles} onClose={mockOnClose} />);
    
    // Initially logo
    expect(screen.getByRole('heading', { name: /СВОЯ/i })).toBeInTheDocument();
    
    // Advance time to skip logo
    act(() => {
      vi.advanceTimersByTime(4000);
    });

    // Check for crawl text
    expect(screen.getByText(/ЭПИЗОД/)).toBeInTheDocument();
    expect(screen.getAllByText(/Winner/).length).toBeGreaterThan(0);
    expect(screen.getByText('КОНЕЦ')).toBeInTheDocument();
  });

  it('renders correctly with English language', () => {
    mockUseAtomValue.mockReturnValue('en');
    render(<GameCredits players={players} profiles={profiles} onClose={mockOnClose} />);
    
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    
    expect(screen.getByText(/EPISODE/)).toBeInTheDocument();
    expect(screen.getAllByText(/Winner/).length).toBeGreaterThan(0);
    expect(screen.getByText('THE END')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    render(<GameCredits players={players} profiles={profiles} onClose={mockOnClose} />);
    
    const closeIcon = screen.getByTestId('close-icon');
    // Assuming the icon is inside a button or clickable element
    // We can traverse up to the button
    const button = closeIcon.closest('button');
    if (button) {
        fireEvent.click(button);
    } else {
        // Fallback if structure is different
        fireEvent.click(closeIcon);
    }
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});
