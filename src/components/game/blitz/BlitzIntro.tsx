import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import type { Question, Player } from '@/types/game';

interface BlitzIntroProps {
  question: Question;
  theme: 'light' | 'dark';
  activePlayer: Player | null;
  onStart: () => void;
  t: (key: string) => string;
}

export const BlitzIntro: React.FC<BlitzIntroProps> = ({ 
  question, 
  theme, 
  activePlayer, 
  onStart, 
  t 
}) => {
  return (
    <motion.div 
      key="intro"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.2, opacity: 0 }}
      className="relative z-10 flex flex-col items-center gap-8 text-center max-w-2xl"
    >
      <div className="space-y-2">
        <h1 className={cn(
          "text-6xl md:text-8xl font-black uppercase tracking-tighter italic",
          theme === 'light' ? "text-slate-900" : "text-white"
        )}>
          {t('game.blitz_title_prefix')}
        </h1>
        <p className="text-xl md:text-2xl opacity-60 font-bold uppercase tracking-widest">
          {question.text.replace(t('game.blitz_title_prefix') + ':', '').trim()}
        </p>
      </div>

      {activePlayer ? (
        <Button 
          size="lg" 
          className="text-2xl px-12 py-8 h-auto rounded-full shadow-xl hover:scale-105 transition-transform bg-yellow-500 hover:bg-yellow-400 text-black border-none"
          onClick={() => {
            onStart();
          }}
        >
          <Play fill="currentColor" className="mr-3" />
          {t('game.blitz_start')}
        </Button>
      ) : (
        <div className="text-red-500 font-bold text-xl animate-pulse">
          {t('game.blitz_error_no_active_player')}
        </div>
      )}
    </motion.div>
  );
};
