import React from 'react';
import { Search, Trash2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Input } from '@/components/ui/Input';
import type { Player, UserProfile } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface LobbyPlayerNameInputProps {
  player: Player;
  profile?: UserProfile;
  error?: string;
  isProfileSelectorOpen: boolean;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onUpdate: (id: string, updates: Partial<Player>) => void;
  onToggleProfileSelector: (id: string | null) => void;
}

export const LobbyPlayerNameInput: React.FC<LobbyPlayerNameInputProps> = ({
  player,
  profile,
  error,
  isProfileSelectorOpen,
  theme,
  t,
  onUpdate,
  onToggleProfileSelector,
}) => {
  const { playSound } = useSound();

  return (
    <div className="relative">
      <Input 
        placeholder={t('lobby.enter_name')}  
        value={player.profileId ? (profile?.name || player.name) : player.name} 
        readOnly={!!player.profileId}
        error={error}
        onChange={(e) => onUpdate(player.id, { name: e.target.value, profileId: undefined, avatarUrl: undefined })} 
        className={cn(
          "h-12 border-2 transition-all pr-12 text-lg font-bold rounded-xl",
          player.profileId && "opacity-80 cursor-default",
          !error && (
            theme === 'light' 
              ? "bg-white border-slate-200 focus:border-blue-400 text-slate-900 shadow-sm" 
              : "bg-slate-950 border-slate-800 focus:border-yellow-400/50 text-white shadow-inner"
          ),
          error && "border-red-500 focus:border-red-500 ring-red-500/20"
        )} 
      /> 
      
      {!player.profileId ? (
        <button
          onClick={() => {
            playSound('click2');
            onToggleProfileSelector(isProfileSelectorOpen ? null : player.id);
          }}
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
          onClick={() => {
            playSound('click2');
            onUpdate(player.id, { 
              profileId: undefined,
              name: player.originalName || player.name
            });
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-red-500 transition-colors"
          title={t('lobby.disconnect_profile')}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
