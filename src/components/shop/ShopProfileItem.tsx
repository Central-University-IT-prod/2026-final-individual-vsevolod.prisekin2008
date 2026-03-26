import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import { Coins } from 'lucide-react';
import type { UserProfile } from '@/types/game';

interface ShopProfileItemProps {
  profile: UserProfile;
  isActive: boolean;
  isDark: boolean;
  devMode: boolean;
  onSelect: () => void;
  onAddCoins: (amount: number) => void;
}

export const ShopProfileItem: React.FC<ShopProfileItemProps> = ({
  profile,
  isActive,
  isDark,
  devMode,
  onSelect,
  onAddCoins,
}) => {
  const { t } = useTranslation();

  return (
    <button
      onClick={onSelect}
      className={cn(
        "w-full flex items-center justify-between px-4 py-3 rounded-2xl border-2 border-b-4 text-left transition-all active:scale-95 active:border-b-2 active:translate-y-[2px]",
        isActive
          ? isDark
            ? "bg-blue-500/20 border-blue-500 text-blue-100"
            : "bg-blue-50 border-blue-400 text-blue-700"
          : isDark
            ? "bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800"
            : "bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100"
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <PlayerAvatar profileId={profile.id} size="md" />
        <div className="flex flex-col min-w-0">
          <span className="font-bold truncate">
            {profile.name}
          </span>
          <span className="text-[10px] uppercase tracking-widest opacity-60">
            {t('shop.games_count', { count: profile.stats.gamesPlayed })}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-2">
        <div className="flex items-center gap-1 text-sm font-bold">
          <Coins className="w-4 h-4 text-yellow-400" />
          <span>{profile.coins}</span>
        </div>
        {devMode && (
          <div className="flex justify-end gap-1 mt-1">
            <button 
              onClick={(e) => { e.stopPropagation(); onAddCoins(-100); }}
              className="w-6 h-6 rounded-lg text-xs font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 bg-rose-500 text-white border-rose-700 hover:bg-rose-600 shadow-sm flex items-center justify-center"
            >
              -
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onAddCoins(100); }}
              className="w-6 h-6 rounded-lg text-xs font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600 shadow-sm flex items-center justify-center"
            >
              +
            </button>
          </div>
        )}
      </div>
    </button>
  );
};
