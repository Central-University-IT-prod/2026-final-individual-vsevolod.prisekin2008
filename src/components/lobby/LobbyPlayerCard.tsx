import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { LobbyProfileSelector } from './LobbyProfileSelector';
import { LobbyPlayerAvatar } from './player-card/LobbyPlayerAvatar';
import { LobbyPlayerNameInput } from './LobbyPlayerNameInput';
import { LobbyPlayerStats } from './LobbyPlayerStats';
import { LobbyPlayerControls } from './LobbyPlayerControls';
import type { Player, UserProfile } from '@/types/game';

interface LobbyPlayerCardProps {
  player: Player;
  theme: 'light' | 'dark';
  profiles: UserProfile[];
  playerNameErrors: Record<string, string>;
  showProfileSelector: boolean;
  setShowProfileSelector: (id: string | null) => void;
  updatePlayer: (id: string, updates: Partial<Player>) => void;
  removePlayer: (id: string) => void;
  quickCreateProfile: (id: string) => void;
  selectProfileForPlayer: (playerId: string, profileId: string) => void;
  playersLength: number;
  players: Player[];
}

export const LobbyPlayerCard: React.FC<LobbyPlayerCardProps> = ({
  player,
  theme,
  profiles,
  playerNameErrors,
  showProfileSelector,
  setShowProfileSelector,
  updatePlayer,
  removePlayer,
  quickCreateProfile,
  selectProfileForPlayer,
  playersLength,
  players
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const profile = profiles.find(p => p.id === player.profileId);

  return (
    <div 
      className={cn(
        "grid grid-cols-[auto_1fr] sm:flex sm:flex-row items-center gap-3 sm:gap-6 p-3 sm:p-6 rounded-2xl border-2 transition-all group relative",
        showProfileSelector ? "z-30" : "",
        theme === 'light' 
          ? "bg-slate-50 border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-500/5" 
          : "bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900 hover:shadow-lg hover:shadow-black/20",
        playerNameErrors[player.id] && "border-red-500 bg-red-500/5"
      )} 
    > 
      <LobbyPlayerAvatar player={player} />
      
      <div className="flex-1 w-full relative col-start-2"> 
        <div className="relative w-full">
          <LobbyPlayerNameInput
            player={player}
            profile={profile}
            error={playerNameErrors[player.id]}
            isProfileSelectorOpen={showProfileSelector}
            theme={theme}
            t={t}
            onUpdate={updatePlayer}
            onToggleProfileSelector={setShowProfileSelector}
          />

          <div className="flex items-center justify-between mt-2">
            <LobbyPlayerStats profile={profile} t={t} />
            
            <LobbyPlayerControls
              player={player}
              players={players}
              canDelete={playersLength > 2}
              theme={theme}
              t={t}
              onUpdate={updatePlayer}
              onRemove={removePlayer}
            />
          </div>
        </div>
        
        {showProfileSelector && (
          <LobbyProfileSelector
            player={player}
            players={players}
            profiles={profiles}
            theme={theme}
            t={t}
            onSelect={selectProfileForPlayer}
            onQuickCreate={quickCreateProfile}
            onClose={() => setShowProfileSelector(null)}
            onNavigate={navigate}
          />
        )}
      </div> 
    </div> 
  );
};

