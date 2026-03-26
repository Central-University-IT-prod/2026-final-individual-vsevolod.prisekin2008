import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useSound } from '@/hooks/useSound';

interface GameMobileMenuHeaderProps {
  theme: 'light' | 'dark';
  onClose: () => void;
}

export const GameMobileMenuHeader: React.FC<GameMobileMenuHeaderProps> = ({ theme, onClose }) => {
  const { t } = useTranslation();
  const { playSound } = useSound();
  
  return (
    <div className="flex items-center justify-between mb-6">
      <h3 className={cn(
        "text-lg font-black uppercase tracking-widest",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {t('game.menu_controls')}
      </h3>
      <button
        onClick={() => {
          playSound('click2');
          onClose();
        }}
        className={cn(
          "p-2 rounded-lg transition-colors",
          theme === 'light' 
            ? "hover:bg-slate-100 text-slate-500" 
            : "hover:bg-slate-800 text-slate-400"
        )}
      >
        <X size={24} />
      </button>
    </div>
  );
};
