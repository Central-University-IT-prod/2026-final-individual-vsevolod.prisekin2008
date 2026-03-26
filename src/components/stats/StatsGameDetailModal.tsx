import React from 'react';
import { cn } from '@/utils/cn';
import { type UserProfile, type GameHistoryEntry } from '@/types/game';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { StatsGameDetailHeader } from './StatsGameDetailHeader';
import { StatsGameDetailPlayerList } from './StatsGameDetailPlayerList';

interface StatsGameDetailModalProps {
  selectedGame: GameHistoryEntry | null;
  onClose: () => void;
  isDark: boolean;
  profiles: UserProfile[];
  formatDate: (iso: string) => string;
}

export const StatsGameDetailModal: React.FC<StatsGameDetailModalProps> = ({
  selectedGame,
  onClose,
  isDark,
  profiles,
  formatDate
}) => {
  return (
    <AnimatePresence>
      {selectedGame && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className={cn(
              'relative w-full max-w-lg rounded-[2.5rem] border-4 border-b-[8px] p-8 shadow-2xl max-h-[90vh] overflow-y-auto scrollbar-none',
              isDark
                ? 'bg-slate-900 border-slate-800'
                : 'bg-white border-slate-200'
            )}
          >
            <button
              onClick={onClose}
              className={cn(
                'absolute top-6 right-6 p-2 rounded-xl border-2 border-b-4 transition-all active:border-b-2 active:translate-y-[2px]',
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                  : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-700'
              )}
            >
              <X className="w-5 h-5" />
            </button>

            <StatsGameDetailHeader
              selectedGame={selectedGame}
              isDark={isDark}
              formatDate={formatDate}
            />

            <StatsGameDetailPlayerList
              selectedGame={selectedGame}
              profiles={profiles}
              isDark={isDark}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};