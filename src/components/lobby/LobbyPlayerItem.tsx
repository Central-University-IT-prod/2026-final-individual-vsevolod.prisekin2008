import React from 'react';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import type { UserProfile, Player } from '@/types/game';
import { LobbyProfileSelector } from './LobbyProfileSelector';
import { LobbyPlayerNameInput } from './LobbyPlayerNameInput';
import { LobbyPlayerStats } from './LobbyPlayerStats';
import { LobbyPlayerControls } from './LobbyPlayerControls';

interface LobbyPlayerItemProps {
  player: Player;
  profile?: UserProfile;
  error?: string;
  isProfileSelectorOpen: boolean;
  canDelete: boolean;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  profiles: UserProfile[];
  players: Player[];
  onUpdate: (id: string, updates: Partial<Player>) => void;
  onRemove: (id: string) => void;
  onToggleProfileSelector: (id: string | null) => void;
  onSelectProfile: (playerId: string, profileId: string) => void;
  onQuickCreateProfile: (playerId: string) => void;
  onNavigate: (path: string) => void;
}

export const LobbyPlayerItem: React.FC<LobbyPlayerItemProps> = ({
  player,
  profile,
  error,
  isProfileSelectorOpen,
  canDelete,
  theme,
  t,
  profiles,
  players,
  onUpdate,
  onRemove,
  onToggleProfileSelector,
  onSelectProfile,
  onQuickCreateProfile,
  onNavigate,
}) => {
  return (
    <div 
      className={cn(
        "grid grid-cols-[auto_1fr] sm:flex sm:flex-row items-center gap-3 sm:gap-6 p-3 sm:p-6 rounded-2xl border-2 transition-all group relative",
        isProfileSelectorOpen ? "z-30" : "",
        theme === 'light' 
          ? "bg-slate-50 border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-500/5" 
          : "bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900 hover:shadow-lg hover:shadow-black/20",
        error && "border-red-500 bg-red-500/5"
      )} 
    > 
      <div className="shrink-0 transform transition-transform group-hover:scale-110 duration-300 row-span-2 sm:row-span-1 self-center sm:self-auto">
        <PlayerAvatar 
          profileId={player.profileId} 
          name={player.name || '?'} 
          color={player.color} 
          size="lg" 
        />
      </div>
      
      <div className="flex-1 w-full relative col-start-2"> 
        <div className="relative w-full">
          <LobbyPlayerNameInput
            player={player}
            profile={profile}
            error={error}
            isProfileSelectorOpen={isProfileSelectorOpen}
            theme={theme}
            t={t}
            onUpdate={onUpdate}
            onToggleProfileSelector={onToggleProfileSelector}
          />

          <div className="flex items-center justify-between mt-2">
            <LobbyPlayerStats profile={profile} t={t} />
            
            <LobbyPlayerControls
              player={player}
              players={players}
              canDelete={canDelete}
              theme={theme}
              t={t}
              onUpdate={onUpdate}
              onRemove={onRemove}
            />
          </div>
        </div>
        
        {isProfileSelectorOpen && (
          <LobbyProfileSelector
            player={player}
            players={players}
            profiles={profiles}
            theme={theme}
            t={t}
            onSelect={onSelectProfile}
            onQuickCreate={onQuickCreateProfile}
            onClose={() => onToggleProfileSelector(null)}
            onNavigate={onNavigate}
          />
        )}
      </div> 
    </div>
  );
};
