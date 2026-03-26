import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import type { FinalQuestion } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface FinalRoundEliminationProps {
  categories: FinalQuestion[];
  onEliminate: (index: number) => void;
  theme: 'light' | 'dark';
}

export const FinalRoundElimination: React.FC<FinalRoundEliminationProps> = ({
  categories,
  onEliminate,
  theme,
}) => {
  const { playSound } = useSound();
  return (
    <motion.div
      key="elimination"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="text-center space-y-12"
    >
      <div className="space-y-4">
        <h2 className={cn(
          "text-5xl font-black uppercase tracking-tighter italic",
          theme === 'light' ? "text-red-600" : "text-red-500"
        )}>
          Финал
        </h2>
        <p className="text-xl font-bold opacity-60">Убирайте категории, пока не останется одна</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <button
            key={cat.category}
            onClick={() => {
              playSound('click2');
              onEliminate(idx);
            }}
            className={cn(
              "h-32 rounded-3xl border-4 font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-xl",
              theme === 'light'
                ? "bg-white border-slate-200 text-slate-900 hover:border-red-500 hover:text-red-500"
                : "bg-slate-900 border-slate-800 text-white hover:border-red-500 hover:text-red-500"
            )}
          >
            {cat.category}
          </button>
        ))}
      </div>
    </motion.div>
  );
};
