import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtom, useAtomValue } from 'jotai';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import { themeAtom } from '@/store/ui';
import { devModeAtom } from '@/store/game';
import { useSound } from '@/hooks/useSound';

interface ShopHeaderProps {
  onCreateItemClick: () => void;
}

export const ShopHeader: React.FC<ShopHeaderProps> = ({ onCreateItemClick }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useAtomValue(themeAtom);
  const [devMode, setDevMode] = useAtom(devModeAtom);
  const isDark = theme === 'dark';
  const { playSound } = useSound();

  return (
    <>
      <div className="fixed top-6 left-6 z-50">
        <button 
          onClick={() => {
            playSound('click2');
            navigate('/');
          }}
          className="inline-flex items-center justify-center font-medium duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] hover:bg-[var(--border-color)] h-14 w-14 rounded-2xl border-2 border-b-4 active:border-b-2 active:translate-y-[2px] shadow-lg hover:scale-105 active:scale-95 transition-all bg-[var(--bg-color)] border-[var(--border-color)]"
        >
          <ArrowLeft className="w-7 h-7 text-[var(--text-color)]" />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-color)]">
              {t('shop.title')}
            </h1>
            <p className="text-sm opacity-60 text-[var(--text-color)]">
              {t('shop.subtitle')}
            </p>
          </div>
        </div>
        
        <div className={cn(
          "flex items-center gap-2 p-1 rounded-xl border shadow-sm transition-colors duration-300",
          isDark ? "bg-slate-950 border-slate-800/50" : "bg-slate-100 border-slate-200"
        )}>
          <button 
            type="button" 
            onClick={() => {
              playSound('click2');
              setDevMode(!devMode);
            }}
            className={cn(
              "h-7 px-3 rounded-lg text-[10px] font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 shadow-sm flex items-center justify-center tracking-wider",
              devMode 
                ? "bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600"
                : isDark
                  ? "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-200 text-slate-500 border-slate-300 hover:bg-slate-300"
            )}
          >
            DEV
          </button>
          {devMode && (
            <button
              onClick={() => {
                playSound('click2');
                onCreateItemClick();
              }}
              className={cn(
                "h-7 px-3 rounded-lg text-[10px] font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 shadow-sm flex items-center justify-center tracking-wider",
                "bg-blue-500 text-white border-blue-700 hover:bg-blue-600"
              )}
            >
              {t('shop.create_item')}
            </button>
          )}
        </div>
      </div>
    </>
  );
};
