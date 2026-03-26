import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import type { GameHistoryEntry, UserProfile } from '@/types/game';
import { GameDetailsHeader } from './details/GameDetailsHeader';
import { GameDetailsPlayerList } from './details/GameDetailsPlayerList';

interface GameDetailsModalProps {
  game: GameHistoryEntry | null;
  onClose: () => void;
  profiles: UserProfile[];
  lang: string;
}

export const GameDetailsModal: React.FC<GameDetailsModalProps> = ({
  game,
  onClose,
  profiles,
  lang,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {game && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "relative w-full max-w-lg rounded-[2.5rem] border-4 border-b-[8px] overflow-hidden shadow-2xl",
              isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            )}
          >
            <div className="absolute top-6 right-6 z-10">
              <button
                onClick={onClose}
                className={cn(
                  "h-10 w-10 flex items-center justify-center rounded-xl border-2 transition-all duration-200 hover:scale-105 active:scale-95",
                  isDark 
                    ? "bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-100 hover:bg-slate-700" 
                    : "bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8">
              <GameDetailsHeader game={game} isDark={isDark} lang={lang} />
              <GameDetailsPlayerList game={game} profiles={profiles} isDark={isDark} />
            </div>

            <div className={cn(
              "px-8 py-6 border-t-2 flex justify-center",
              isDark ? "bg-slate-950/40 border-slate-800" : "bg-slate-50/50 border-slate-200"
            )}>
              <button
                onClick={onClose}
                className={cn(
                  "px-8 py-3 rounded-xl font-bold uppercase tracking-wider text-xs border-2 border-b-4 active:border-b-2 active:translate-y-[2px] transition-all",
                  isDark
                    ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                {t('common.close')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
