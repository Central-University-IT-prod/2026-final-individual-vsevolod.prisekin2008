import React from 'react';
import { cn } from '@/utils/cn';
import { useSound } from '@/hooks/useSound';

interface PackLibrarySaveFormProps {
  theme: 'light' | 'dark';
  newPackName: string;
  setNewPackName: (name: string) => void;
  handleSaveCurrentAsPack: () => void;
  t: (key: string) => string;
}

export const PackLibrarySaveForm: React.FC<PackLibrarySaveFormProps> = ({
  theme,
  newPackName,
  setNewPackName,
  handleSaveCurrentAsPack,
  t,
}) => {
  const { playSound } = useSound();
  return (
    <div className={cn(
      "p-4 md:p-6 rounded-3xl border-2 border-b-[4px] transition-all flex flex-col gap-4",
      theme === 'light' ? "bg-blue-50/50 border-blue-100" : "bg-slate-950/50 border-slate-800"
    )}>
      <h3 className={cn(
        "text-base md:text-lg font-bold",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {t('library.save_current')}
      </h3>
      <div className="flex flex-col md:flex-row gap-2 md:gap-4">
        <input
          type="text"
          value={newPackName}
          onChange={(e) => setNewPackName(e.target.value)}
          placeholder={t('library.pack_name_placeholder')}
          className={cn(
            "flex-1 px-4 py-2 rounded-xl border-2 bg-transparent font-bold outline-none focus:ring-2 transition-all h-10 md:h-12",
            theme === 'light' 
              ? "border-slate-200 text-slate-900 focus:border-blue-500 focus:ring-blue-500/20" 
              : "border-slate-700 text-white focus:border-blue-400 focus:ring-blue-400/20"
          )}
        />
        <button
          onClick={() => {
            playSound('click2');
            handleSaveCurrentAsPack();
          }}
          disabled={!newPackName.trim()}
          className={cn(
            "px-6 h-10 md:h-12 rounded-xl font-bold uppercase tracking-wider border-b-4 transition-all active:border-b-0 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:border-b-0 disabled:translate-y-1 text-sm md:text-base",
            "bg-emerald-600 text-white border-emerald-800 hover:bg-emerald-700"
          )}
        >
          {t('library.save_button')}
        </button>
      </div>
    </div>
  );
};
