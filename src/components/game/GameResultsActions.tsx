import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { useSound } from '@/hooks/useSound';

interface GameResultsActionsProps {
  onRestart: () => void;
  onShowCredits: () => void;
  t: (key: string) => string;
}

export const GameResultsActions: React.FC<GameResultsActionsProps> = ({
  onRestart,
  onShowCredits,
  t,
}) => {
  const navigate = useNavigate();
  const { playSound } = useSound();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.5 }}
      className="relative z-20 flex flex-col sm:flex-row gap-4 flex-wrap justify-center"
    >
      <button
        onClick={() => {
          playSound('click2');
          onShowCredits();
        }}
        className={cn(
          "inline-flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 shadow-xl py-4 gap-2 h-16 px-8 rounded-2xl text-lg md:text-xl font-black uppercase tracking-wider transition-all duration-200 active:scale-95 border-b-4 active:border-b-0 active:translate-y-[2px] min-w-[240px]",
          "bg-yellow-500 hover:bg-yellow-600 text-white border-yellow-700 focus-visible:ring-yellow-500"
        )}
      >
        <span>ТИТРЫ</span>
      </button>

      <button
        onClick={() => {
          playSound('click2');
          onRestart();
        }}
        className={cn(
          "inline-flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 shadow-xl py-4 gap-2 h-16 px-8 rounded-2xl text-lg md:text-xl font-black uppercase tracking-wider transition-all duration-200 active:scale-95 border-b-4 active:border-b-0 active:translate-y-[2px] min-w-[240px]",
          "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-800 focus-visible:ring-emerald-500"
        )}
      >
        <span>{t('common.reset_game')}</span>
      </button>

      <button
        onClick={() => {
          playSound('click2');
          navigate('/');
        }}
        className={cn(
          "inline-flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 shadow-xl py-4 gap-2 h-16 px-8 rounded-2xl text-lg md:text-xl font-black uppercase tracking-wider transition-all duration-200 active:scale-95 border-b-4 active:border-b-0 active:translate-y-[2px] min-w-[240px]",
          "bg-slate-700 hover:bg-slate-800 text-white border-slate-900 focus-visible:ring-slate-500"
        )}
      >
        <span>{t('common.to_main_menu')}</span>
      </button>
    </motion.div>
  );
};
