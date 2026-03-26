import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import { themeAtom } from '@/store/ui';
import { useSound } from '@/hooks/useSound';

interface StatsHeaderProps {
  onReset: () => void;
  onGenerate: () => void;
  hasDevData: boolean;
}

export const StatsHeader: React.FC<StatsHeaderProps> = ({
  onReset,
  onGenerate,
  hasDevData,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useAtomValue(themeAtom);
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
          className={cn(
            'inline-flex items-center justify-center font-medium duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] hover:bg-[var(--border-color)] h-14 w-14 rounded-2xl border-2 border-b-4 active:border-b-2 active:translate-y-[2px] shadow-lg hover:scale-105 transition-all',
            isDark
              ? 'bg-slate-950/80 border-slate-800'
              : 'bg-slate-50/90 border-slate-200'
          )}
        >
          <ArrowLeft
            className={cn(
              'w-7 h-7',
              isDark ? 'text-slate-100' : 'text-slate-900'
            )}
          />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-black tracking-tight">
            {t('stats.title')}
          </h1>
          <p
            className={cn(
              'text-xs md:text-sm',
              isDark ? 'text-slate-400' : 'text-slate-500'
            )}
          >
            {t('stats.subtitle')}
          </p>
        </div>

        <div className={cn(
          "flex items-center gap-2 p-1 rounded-xl border shadow-sm transition-colors duration-300",
          isDark ? "bg-slate-950 border-slate-800/50" : "bg-slate-100 border-slate-200"
        )}>
          {hasDevData && (
            <button
              type="button"
              onClick={() => {
                playSound('click2');
                onReset();
              }}
              className={cn(
                "h-7 px-3 rounded-lg text-[10px] font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 shadow-sm flex items-center justify-center tracking-wider",
                "bg-rose-500 text-white border-rose-700 hover:bg-rose-600"
              )}
            >
              {t('stats.reset')}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              playSound('click2');
              onGenerate();
            }}
            className={cn(
              "h-7 px-3 rounded-lg text-[10px] font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 shadow-sm flex items-center justify-center tracking-wider",
              hasDevData 
                ? "bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600"
                : isDark
                  ? "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-200 text-slate-500 border-slate-300 hover:bg-slate-300"
            )}
          >
            DEV
          </button>
        </div>
      </div>
    </>
  );
};
