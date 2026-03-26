import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useSound } from '@/hooks/useSound';

interface PackLibraryHeaderProps {
  theme: 'light' | 'dark';
  onClose: () => void;
  t: (key: string) => string;
}

export const PackLibraryHeader: React.FC<PackLibraryHeaderProps> = ({ theme, onClose, t }) => {
  const { playSound } = useSound();
  return (
    <div className={cn(
      "p-4 md:p-8 border-b-2 flex items-center justify-between shrink-0",
      theme === 'light' ? "border-slate-100 bg-slate-50" : "border-slate-800 bg-slate-950"
    )}>
      <h2 className={cn(
        "text-xl md:text-3xl font-black uppercase tracking-tighter",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {t('library.title')}
      </h2>
      <button 
        onClick={() => {
          playSound('click2');
          onClose();
        }}
        title={t('common.close')}
        aria-label={t('common.close')}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 h-8 w-8 md:h-10 md:w-10 rounded-xl md:rounded-2xl",
          theme === 'light' 
            ? "bg-transparent text-slate-500 hover:bg-slate-200" 
            : "bg-transparent text-slate-400 hover:bg-slate-800"
        )}
      >
        <X size={20} className="md:w-6 md:h-6" />
      </button>
    </div>
  );
};
