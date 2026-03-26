import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { Search, Check } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useTranslation } from '@/hooks/useTranslation';
import { useSound } from '@/hooks/useSound';

interface ShopFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedTypes: string[];
  onTypeChange: (types: string[]) => void;
}

export const ShopFilters: React.FC<ShopFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedTypes,
  onTypeChange,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';
  const { playSound } = useSound();

  return (
    <div className="flex flex-col gap-3">
      <div className="relative group">
        <Search
          className={cn(
            "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors",
            isDark
              ? "text-slate-500 group-focus-within:text-blue-400"
              : "text-slate-400 group-focus-within:text-blue-500"
          )}
        />
        <Input
          placeholder={t('shop.search_placeholder')}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className={cn(
            "pl-10 h-10 text-sm rounded-xl transition-all border-2",
            isDark
              ? "bg-slate-950/50 border-slate-800 focus:bg-slate-950 focus:border-blue-500"
              : "bg-slate-100/50 border-slate-200 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 shadow-inner"
          )}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <span className="text-[10px] font-black uppercase tracking-widest opacity-50">
            {t('shop.filters')}
          </span>
        </div>
        
        <div className={cn(
          "grid grid-cols-2 gap-3 md:flex md:flex-wrap md:items-center md:gap-6 p-4 rounded-2xl border-2 border-b-4 transition-all duration-300",
          isDark 
            ? "bg-slate-950/30 border-slate-800" 
            : "bg-slate-50 border-slate-200"
        )}>
          {[
            { id: 'avatar', label: t('shop.filter_avatars') },
            { id: 'accessory', label: t('shop.filter_accessories') },
            { id: 'frame', label: t('shop.filter_frames') },
            { id: 'background', label: t('shop.filter_backgrounds') }
          ].map(type => (
            <label
              key={type.id}
              className="group flex items-center cursor-pointer select-none"
              data-test-id="filter"
            >
              <div className="relative flex items-center mr-2">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type.id)}
                  onChange={() => {
                    playSound('click2');
                    onTypeChange(
                      selectedTypes.includes(type.id) 
                        ? selectedTypes.filter(t => t !== type.id)
                        : [...selectedTypes, type.id]
                    );
                  }}
                  className={cn(
                    "peer appearance-none w-5 h-5 rounded border-2 transition-all duration-200 cursor-pointer",
                    isDark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-300"
                  )}
                  style={{
                    borderColor: selectedTypes.includes(type.id) 
                      ? '#3b82f6' 
                      : undefined,
                    backgroundColor: selectedTypes.includes(type.id)
                      ? '#3b82f6'
                      : undefined
                  }}
                />
                <Check className={cn(
                  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white transition-all transform scale-0 peer-checked:scale-100",
                  !selectedTypes.includes(type.id) && "opacity-0"
                )} />
              </div>
              <span className={cn(
                "text-sm font-medium transition-colors",
                selectedTypes.includes(type.id)
                  ? isDark ? "text-blue-400" : "text-blue-600"
                  : isDark ? "text-slate-400" : "text-slate-600",
                "group-hover:text-blue-500"
              )}>
                {type.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
