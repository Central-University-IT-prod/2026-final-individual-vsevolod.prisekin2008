import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';

interface FinalRoundRevealProps {
  answer: string;
  onFinish: () => void;
  theme: 'light' | 'dark';
}

export const FinalRoundReveal: React.FC<FinalRoundRevealProps> = ({
  answer,
  onFinish,
  theme,
}) => {
  return (
    <motion.div
      key="reveal"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12 space-y-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-6"
      >
        <div className="text-sm font-black uppercase tracking-[0.4em] text-blue-500">
          Правильный ответ
        </div>
        
        <div className="relative inline-block">
          <motion.h2 
            initial={{ filter: 'blur(20px)', opacity: 0 }}
            animate={{ filter: 'blur(0px)', opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className={cn(
              "text-6xl md:text-8xl font-black italic uppercase leading-none p-8 rounded-[2rem] border-4 shadow-2xl relative z-10",
              theme === 'light' 
                ? "bg-white border-emerald-500 text-emerald-600 shadow-emerald-200" 
                : "bg-slate-900 border-emerald-500 text-emerald-400 shadow-[0_0_50px_rgba(16,185,129,0.2)]"
            )}
          >
            {answer}
          </motion.h2>
          
          {/* Декоративные элементы за ответом */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -inset-4 bg-emerald-500/20 blur-3xl rounded-full -z-10"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="space-y-4"
      >
        <p className="text-xl font-bold opacity-40 italic">
          Система автоматически проверила ответы и начислила баллы.
        </p>
        
        <Button
          onClick={() => {
            onFinish();
          }}
          className="h-20 px-16 rounded-[2rem] bg-blue-600 hover:bg-blue-500 text-white text-xl font-black uppercase shadow-2xl shadow-blue-500/40 border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 mt-8"
        >
          Узнать победителя
        </Button>
      </motion.div>
    </motion.div>
  );
};
