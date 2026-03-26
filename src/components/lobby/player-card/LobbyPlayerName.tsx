import React from 'react';
import { Search, Trash2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Input } from '@/components/ui/Input';
import type { Player, UserProfile } from '@/types/game';

type TFunction = (key: string, params?: Record<string, string | number>) => string;

interface LobbyPlayerNameProps {
  player: Player;
  profile?: UserProfile;
  playerNameError?: string;
  theme: 'light' | 'dark';
  t: TFunction;
  showProfileSelector: boolean;
  setShowProfileSelector: (id: string | null) => void;
  updatePlayer: (id: string, updates: Partial<Player>) => void;
}

export const LobbyPlayerName: React.FC<LobbyPlayerNameProps> = ({
  player,
  profile,
  playerNameError,
  theme,
  t,
  showProfileSelector,
  setShowProfileSelector,
  updatePlayer
}) => {
  return (
    <div className="relative w-full">
      <div className="relative">
        <Input 
          placeholder={t('lobby.enter_name')}  
          value={player.profileId ? (profile?.name || player.name) : player.name} 
          readOnly={!!player.profileId}
          error={playerNameError}
          onChange={(e) => updatePlayer(player.id, { name: e.target.value, profileId: undefined, avatarUrl: undefined })} 
          className={cn(
            "h-12 border-2 transition-all pr-12 text-lg font-bold rounded-xl",
            player.profileId && "opacity-80 cursor-default",
            !playerNameError && (
              theme === 'light' 
                ? "bg-white border-slate-200 focus:border-blue-400 text-slate-900 shadow-sm" 
                : "bg-slate-950 border-slate-800 focus:border-yellow-400/50 text-white shadow-inner"
            ),
            playerNameError && "border-red-500 focus:border-red-500 ring-red-500/20"
          )} 
        /> 
        
        {!player.profileId ? (
          <button
            onClick={() => setShowProfileSelector(showProfileSelector ? null : player.id)}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 transition-colors p-1.5 rounded-lg",
              "text-slate-400 hover:text-[var(--brand-color)] hover:bg-slate-500/10"
            )}
            title={t('lobby.select_profile')}
          >
            <Search className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={() => updatePlayer(player.id, { profileId: undefined })}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-red-500 transition-colors"
            title={t('lobby.disconnect_profile')}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
