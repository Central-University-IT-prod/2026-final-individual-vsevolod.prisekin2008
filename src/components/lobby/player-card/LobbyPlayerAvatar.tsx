import React from 'react';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import type { Player } from '@/types/game';

interface LobbyPlayerAvatarProps {
  player: Player;
}

export const LobbyPlayerAvatar: React.FC<LobbyPlayerAvatarProps> = ({ player }) => {
  return (
    <div className="shrink-0 transform transition-transform group-hover:scale-110 duration-300 row-span-2 sm:row-span-1 self-center sm:self-auto">
      <PlayerAvatar 
        profileId={player.profileId} 
        name={player.name || '?'} 
        color={player.color} 
        size="lg" 
      />
    </div>
  );
};
