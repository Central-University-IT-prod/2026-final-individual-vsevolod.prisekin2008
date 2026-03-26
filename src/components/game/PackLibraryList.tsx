import React from 'react';
import { Trash2, Download } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { GamePack, GameData } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface PackLibraryListProps {
  theme: 'light' | 'dark';
  savedPacks: GamePack[];
  handleExportPack: (pack: GamePack) => void;
  handleDeletePack: (id: string) => void;
  handleLoadPack: (data: GameData) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

export const PackLibraryList: React.FC<PackLibraryListProps> = ({
  theme,
  savedPacks,
  handleExportPack,
  handleDeletePack,
  handleLoadPack,
  t,
}) => {
  const { playSound } = useSound();
  return (
    <div className="space-y-4">
       <h3 className={cn(
        "text-xs md:text-sm font-black uppercase tracking-widest opacity-60",
        theme === 'light' ? "text-slate-900" : "text-white"
      )}>
        {t('library.saved_packs_title', { count: savedPacks.length })}
      </h3>

      <div className="grid gap-3">
        {savedPacks.map(pack => (
          <div 
            key={pack.id}
            data-testid="pack-library-item"
            className={cn(
              "p-3 md:p-4 rounded-xl border-2 flex flex-col md:flex-row md:items-center justify-between gap-3 group transition-all",
              theme === 'light' 
                ? "bg-white border-slate-100 hover:border-blue-200" 
                : "bg-slate-950/50 border-slate-800 hover:border-slate-700"
            )}
          >
            <div className="flex flex-col gap-1">
              <span className={cn(
                "font-bold text-base md:text-lg",
                theme === 'light' ? "text-slate-900" : "text-white"
              )}>
                {pack.name}
              </span>
              <span className="text-[10px] md:text-xs font-mono opacity-40">
                {new Date(pack.date).toLocaleDateString()} • {pack.isBuiltIn ? t('library.built_in') : t('library.custom')}
              </span>
            </div>

            <div className="flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity justify-start md:justify-end mt-2 md:mt-0">
                <button
                  onClick={() => {
                    playSound('click2');
                    handleExportPack(pack);
                  }}
                  title={t('library.download_json')}
                  aria-label={t('library.download_json')}
                  className={cn(
                    "h-12 w-12 md:h-10 md:w-10 flex items-center justify-center rounded-lg transition-colors",
                    theme === 'light' ? "hover:bg-slate-100 text-slate-400 hover:text-blue-600" : "hover:bg-slate-800 text-slate-500 hover:text-blue-400"
                  )}
                >
                  <Download size={20} />
                </button>
                {!pack.isBuiltIn && (
                  <button
                    onClick={() => {
                      playSound('click2');
                      handleDeletePack(pack.id);
                    }}
                    title={t('library.delete')}
                    aria-label={t('library.delete')}
                    className={cn(
                      "h-12 w-12 md:h-10 md:w-10 flex items-center justify-center rounded-lg transition-colors",
                      theme === 'light' ? "hover:bg-red-50 text-slate-400 hover:text-red-600" : "hover:bg-red-900/20 text-slate-500 hover:text-red-400"
                    )}
                  >
                    <Trash2 size={20} />
                  </button>
                )}
                <div className="w-px h-6 bg-slate-500/20 mx-2" />
                <button
                  onClick={() => {
                    playSound('click2');
                    handleLoadPack(pack.data);
                  }}
                  className={cn(
                    "px-6 md:px-6 h-12 md:h-12 rounded-xl font-bold uppercase tracking-wider border-b-4 transition-all active:border-b-0 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:border-b-0 disabled:translate-y-1 text-xs md:text-sm",
                    "bg-emerald-600 text-white border-emerald-800 hover:bg-emerald-700"
                  )}
                >
                  {t('library.load')}
                </button>
              </div>
          </div>
        ))}
      </div>
    </div>
  );
};
