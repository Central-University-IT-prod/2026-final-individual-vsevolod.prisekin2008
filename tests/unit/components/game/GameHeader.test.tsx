import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GameHeader } from '@/components/game/GameHeader';
import { Provider } from 'jotai';

// Mock translation hook
vi.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('GameHeader', () => {
  const defaultProps = {
    gameNumber: 1,
    roundIndex: 0,
    totalRounds: 3,
    devMode: false,
    onDevModeChange: vi.fn(),
    experimentalMode: false,
    onExperimentalModeChange: vi.fn(),
    onPrevRoundDev: vi.fn(),
    onNextRoundDev: vi.fn(),
    onLibraryOpen: vi.fn(),
    onExport: vi.fn(),
    onImportClick: vi.fn(),
    onEditorOpen: vi.fn(),
    onMobileMenuOpen: vi.fn(),
    onRestart: vi.fn(),
  };

  it('renders correctly', () => {
    render(
      <Provider>
        <GameHeader {...defaultProps} />
      </Provider>
    );
    expect(screen.getByTestId('game-header')).toBeInTheDocument();
  });

  it('toggles dev mode when button is clicked', () => {
    render(
      <Provider>
        <GameHeader {...defaultProps} />
      </Provider>
    );

    // Assuming the toggle button has text 'DEV' or similar
    // Looking at the code: text-[10px] font-black ... "DEV"
    // Let's find by text
    const devButton = screen.getByText(/DEV/i);
    fireEvent.click(devButton);

    expect(defaultProps.onDevModeChange).toHaveBeenCalledWith(true);
  });

  it('shows dev controls when devMode is true', () => {
    render(
      <Provider>
        <GameHeader {...defaultProps} devMode={true} />
      </Provider>
    );
    
    // Check for dev control elements
    // We can check for "game.editor" text since we mocked translation to return key
    expect(screen.getByText('game.editor')).toBeInTheDocument();
    expect(screen.getByText('game.library')).toBeInTheDocument();
  });
});
