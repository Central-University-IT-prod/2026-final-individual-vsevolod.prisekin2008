import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { GameMobileMenuHeader } from './GameMobileMenuHeader';
import { GameMobileMenuButton } from './GameMobileMenuButton';
import { useSound } from '@/hooks/useSound';

interface GameMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  roundIndex: number;
  totalRounds: number;
  onPrevRound: () => void;
  onNextRound: () => void;
  onLibraryOpen: () => void;
  onOpenEditor: () => void;
  onExport: () => void;
  onImportClick: () => void;
  experimentalMode: boolean;
  setExperimentalMode: (value: boolean) => void;
  onRestart: () => void;
  onTestMotti?: () => void;
  onTestCredits?: () => void;
}

export const GameMobileMenu: React.FC<GameMobileMenuProps> = ({
  isOpen,
  onClose,
  roundIndex,
  totalRounds,
  onPrevRound,
  onNextRound,
  onLibraryOpen,
  onOpenEditor,
  onExport,
  onImportClick,
  experimentalMode,
  setExperimentalMode,
  onRestart,
  onTestMotti,
  onTestCredits,
}) => {
  const { playSound } = useSound();
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playSound('click2');
              onClose();
            }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className={cn(
              "relative z-10 w-full rounded-t-2xl p-6 border-t-2 shadow-2xl pb-10",
              theme === 'light' 
                ? "bg-white border-slate-200" 
                : "bg-slate-900 border-slate-800"
            )}
          >
            <GameMobileMenuHeader theme={theme} onClose={onClose} />

            <div className="grid grid-cols-2 gap-3">
              <GameMobileMenuButton
                theme={theme}
                onClick={() => {
                  onPrevRound();
                  onClose();
                }}
                disabled={roundIndex === 0}
              >
                {t('game.prev_round')}
              </GameMobileMenuButton>

              <GameMobileMenuButton
                theme={theme}
                onClick={() => {
                  onNextRound();
                  onClose();
                }}
                disabled={roundIndex === totalRounds}
              >
                {t('game.next_round')}
              </GameMobileMenuButton>
              
              <GameMobileMenuButton
                theme={theme}
                onClick={() => {
                  onLibraryOpen();
                  onClose();
                }}
              >
                {t('game.library')}
              </GameMobileMenuButton>
              
              <GameMobileMenuButton
                theme={theme}
                onClick={() => {
                  onOpenEditor();
                  onClose();
                }}
              >
                {t('game.editor_title')}
              </GameMobileMenuButton>

              <GameMobileMenuButton
                theme={theme}
                onClick={() => {
                  onExport();
                  onClose();
                }}
              >
                {t('game.export')}
              </GameMobileMenuButton>

              <GameMobileMenuButton
                theme={theme}
                onClick={() => {
                  onImportClick();
                  onClose();
                }}
              >
                {t('game.import')}
              </GameMobileMenuButton>

              <GameMobileMenuButton
                theme={theme}
                onClick={() => {
                  onRestart();
                  onClose();
                }}
              >
                {t('game.restart')}
              </GameMobileMenuButton>

              {onTestMotti && (
                <GameMobileMenuButton
                  theme={theme}
                  onClick={() => {
                    onTestMotti();
                    onClose();
                  }}
                >
                  Test Motti
                </GameMobileMenuButton>
              )}

              {onTestCredits && (
                <GameMobileMenuButton
                  theme={theme}
                  onClick={() => {
                    onTestCredits();
                    onClose();
                  }}
                >
                  Test Credits
                </GameMobileMenuButton>
              )}

              <button
                onClick={() => {
                  playSound('click2');
                  setExperimentalMode(!experimentalMode);
                }}
                className={cn(
                  "px-3 py-1 rounded-lg text-[10px] font-black border-2 transition-all active:scale-95 shadow-md flex items-center justify-center gap-1.5 w-full h-12",
                  experimentalMode
                    ? theme === 'light'
                      ? "bg-purple-100 text-purple-700 border-purple-200 shadow-purple-200/50"
                      : "bg-purple-900 text-white border-purple-800 shadow-purple-900/20"
                    : theme === 'light'
                      ? "bg-white text-slate-400 border-slate-200 hover:bg-slate-50 hover:text-slate-600"
                      : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white"
                )}
              >
                {experimentalMode ? 'EXP ON' : 'EXP OFF'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
