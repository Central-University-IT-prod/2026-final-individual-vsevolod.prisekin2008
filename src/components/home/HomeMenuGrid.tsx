import React from 'react';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';

export interface MenuItem {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  path: string;
  large?: boolean;
  onClick?: () => void;
}

interface HomeMenuGridProps {
  menuItems: MenuItem[];
  theme: 'light' | 'dark';
  handleItemClick: (item: MenuItem) => void;
}

export const HomeMenuGrid: React.FC<HomeMenuGridProps> = ({ menuItems, theme, handleItemClick }) => {
  const { t } = useTranslation();
  const { playSound } = useSound();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
      {menuItems.map((item) => (
        <div
          key={item.id}
          id={item.id}
          className={cn(
            "group relative p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border-2 transition-all cursor-pointer overflow-hidden",
            "border-b-[4px] sm:border-b-[6px] active:border-b-2 active:translate-y-[2px]", // Duolingo style volume
            item.large ? "md:col-span-2" : "",
            theme === 'dark' 
              ? "bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900 active:bg-slate-950" 
              : "bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50 active:bg-slate-100",
            "z-10"
          )}
          style={{
            boxShadow: theme === 'dark' 
              ? '0 4px 0 0 rgba(0,0,0,0.3)' 
              : '0 4px 0 0 rgba(0,0,0,0.05)'
          }}
          onClick={() => {
            playSound('click2');
            handleItemClick(item);
          }}
        >
          {/* Фоновая иконка для декора */}
          <item.icon className="absolute -right-4 -bottom-4 sm:-right-8 sm:-bottom-8 w-24 h-24 sm:w-48 sm:h-48 opacity-[0.03] group-hover:opacity-[0.06] group-hover:scale-110 group-hover:-rotate-12 transition-all duration-700 ease-out" />
          
          <div className="relative z-10 space-y-3 sm:space-y-6">
            <div className={cn(
              "w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-3",
              item.color,
              "text-white"
            )}>
              <item.icon className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            
            <div className="space-y-1 sm:space-y-2">
              <h2 className="text-xl sm:text-3xl font-black uppercase tracking-tight flex items-center gap-2 sm:gap-3">
                {item.title}
              </h2>
              <p className="text-sm sm:text-base opacity-60 leading-relaxed font-raleway font-light">
                {item.description}
              </p>
            </div>

            <div className="pt-2 sm:pt-4 flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-widest text-blue-500 transition-all duration-300 group-hover:gap-4">
              {t('common.open')} <i className="material-icons text-xs sm:text-sm">arrow_forward</i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
