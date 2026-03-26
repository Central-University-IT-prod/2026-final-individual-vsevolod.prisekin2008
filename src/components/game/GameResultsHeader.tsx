import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface GameResultsHeaderProps {
  isDark: boolean;
  t: (key: string) => string;
}

export const GameResultsHeader: React.FC<GameResultsHeaderProps> = ({ isDark, t }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center mb-16"
    >
      <h2 className={cn(
        "text-sm font-black uppercase tracking-[0.4em] mb-2",
        isDark ? "text-blue-500" : "text-blue-600"
      )}>{t('game.game_over_title')}</h2>
      <h1 className={cn(
        "text-4xl md:text-8xl font-black italic uppercase leading-none",
        isDark ? "text-white" : "text-slate-900"
      )}>{t('game.congratulations')}</h1>
    </motion.div>
  );
};
