import React from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useSound } from '@/hooks/useSound';

interface GameEditorHeaderProps {
  t: (key: string) => string;
  theme: 'light' | 'dark';
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSave: () => void;
  onClose: () => void;
}

export const GameEditorHeader: React.FC<GameEditorHeaderProps> = ({
  t,
  theme,
  searchQuery,
  setSearchQuery,
  onSave,
  onClose,
}) => {
  const { playSound } = useSound();
  return (
    <div className={cn(
      "p-4 border-b-2 flex items-center justify-between",
      theme === 'light' ? "border-slate-100 bg-slate-50" : "border-slate-800 bg-slate-950"
    )}>
      <h2 className={cn(
        "text-xl font-black uppercase tracking-wider",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {t('game.editor_title') || "Редактор"}
      </h2>

      <div className={cn(
        "flex-1 max-w-xl mx-8 relative group transition-all focus-within:scale-105",
      )}>
        <div className={cn(
          "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors",
          theme === 'light' ? "text-slate-400 group-focus-within:text-blue-500" : "text-slate-500 group-focus-within:text-blue-400"
        )}>
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('game.editor_search_placeholder') || "Поиск..."}
          className={cn(
            "w-full h-10 pl-10 pr-4 rounded-xl border-2 text-sm font-bold outline-none transition-all",
            theme === 'light'
              ? "bg-white border-slate-200 text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/10"
              : "bg-slate-900 border-slate-700 text-slate-200 placeholder:text-slate-600 focus:border-blue-500 focus:shadow-lg focus:shadow-blue-500/10"
          )}
        />
        {searchQuery && (
          <button
            onClick={() => {
              playSound('click2');
              setSearchQuery('');
            }}
            className={cn(
              "absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer transition-colors hover:scale-110",
              theme === 'light' ? "text-slate-400 hover:text-slate-600" : "text-slate-500 hover:text-slate-300"
            )}
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            playSound('click2');
            onSave();
          }}
          data-testid="save-editor-btn"
          className={cn(
            "px-6 h-12 rounded-xl font-bold uppercase tracking-wider border-b-4 transition-all active:border-b-0 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:border-b-0 disabled:translate-y-1",
            "bg-emerald-600 text-white border-emerald-800 hover:bg-emerald-700"
          )}
        >
          {t('game.save_and_restart') || "Сохранить"}
        </button>
        <button
          onClick={() => {
            playSound('click2');
            onClose();
          }}
          className={cn(
            "p-2 rounded-lg transition-colors",
            theme === 'light' ? "hover:bg-slate-200 text-slate-500" : "hover:bg-slate-800 text-slate-400"
          )}
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};
