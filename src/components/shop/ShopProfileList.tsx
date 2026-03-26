import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import { Coins, ShoppingBag } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import type { UserProfile } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface ShopProfileListProps {
  profiles: UserProfile[];
  selectedProfileId: string | null;
  onSelectProfile: (id: string) => void;
  devMode: boolean;
  onAddCoins: (profileId: string, amount: number) => void;
}

export const ShopProfileList: React.FC<ShopProfileListProps> = ({
  profiles,
  selectedProfileId,
  onSelectProfile,
  devMode,
  onAddCoins,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const { playSound } = useSound();
  const isDark = theme === 'dark';

  if (profiles.length === 0) {
    return (
      <div className={cn(
        "text-center py-20 rounded-3xl",
        theme === 'light' ? "bg-white" : "bg-white/5"
      )}>
        <div className={cn(
          "w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center",
          theme === 'light' ? "bg-slate-100 text-slate-400" : "bg-white/10 text-white/40"
        )}>
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h3 className={cn(
          "text-xl font-bold mb-2",
          theme === 'light' ? "text-slate-900" : "text-white"
        )}>
          {t('shop.no_profiles')}
        </h3>
        <p className={cn(
          theme === 'light' ? "text-slate-500" : "text-white/50"
        )}>
          {t('shop.create_profile_hint')}
        </p>
      </div>
    );
  }

  return (
    <Card className={cn(
      "h-full flex flex-col border-2 border-b-4",
      isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-100"
    )}>
      <CardHeader className="shrink-0">
        <CardTitle>
          {t('shop.profiles_list')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 overflow-y-auto custom-scrollbar pr-2 max-h-[calc(100vh-280px)]">
        {profiles.map(profile => {
          const isActive = profile.id === selectedProfileId;
          return (
            <button
              key={profile.id}
              onClick={() => {
                playSound('click2');
                onSelectProfile(profile.id);
              }}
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
                <div className="flex items-center gap-1 text-sm font-bold" data-testid="user-balance">
                  <Coins className="w-4 h-4 text-yellow-400" />
                  <span>{profile.coins}</span>
                </div>
                {devMode && (
                  <div className="flex justify-end gap-1 mt-1">
                    <button 
                      onClick={(e) => { 
                        playSound('click2');
                        e.stopPropagation(); 
                        onAddCoins(profile.id, -100); 
                      }}
                      className="w-6 h-6 rounded-lg text-xs font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 bg-rose-500 text-white border-rose-700 hover:bg-rose-600 shadow-sm flex items-center justify-center"
                    >
                      -
                    </button>
                    <button 
                      onClick={(e) => { 
                        playSound('click2');
                        e.stopPropagation(); 
                        onAddCoins(profile.id, 100); 
                      }}
                      className="w-6 h-6 rounded-lg text-xs font-black transition-all border-b-2 active:border-b-0 active:translate-y-0.5 bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600 shadow-sm flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
};
