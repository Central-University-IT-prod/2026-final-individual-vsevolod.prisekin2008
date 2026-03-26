import { useState } from 'react';
import { useSetAtom } from 'jotai';
import { nanoid } from 'nanoid';
import { profilesAtom, DEFAULT_AVATAR_ITEM_ID, DEFAULT_AVATAR_ITEM } from '@/store/game';
import { useProfiles } from '@/hooks/useProfiles';
import type { Player, UserProfile } from '@/types/game';

export const useLobbyProfiles = (
  players: Player[],
  updatePlayer: (id: string, updates: Partial<Player>) => void,
  setPlayerNameErrors: React.Dispatch<React.SetStateAction<Record<string, string>>>
) => {
  const { profiles } = useProfiles();
  const setProfiles = useSetAtom(profilesAtom);
  const [showProfileSelector, setShowProfileSelector] = useState<string | null>(null);

  const selectProfileForPlayer = (playerId: string, profileId: string) => {
    const profile = profiles.find(p => p.id === profileId);
    if (!profile) return;
    
    // Clear error on profile selection
    setPlayerNameErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[playerId];
      return newErrors;
    });

    const player = players.find(p => p.id === playerId);
    const updates: Partial<Player> = {
      name: profile.name,
      profileId: profile.id,
      avatarUrl: profile.avatarUrl || DEFAULT_AVATAR_ITEM.imageUrl
    };

    // Store original name if not already stored
    if (player && !player.originalName) {
      updates.originalName = player.name;
    }

    updatePlayer(playerId, updates);
    setShowProfileSelector(null);
  };

  const quickCreateProfile = (playerId: string) => {
    const player = players.find(p => p.id === playerId);
    if (!player || !player.name.trim()) return;

    const newProfile: UserProfile = {
      id: nanoid(),
      name: player.name.trim(),
      coins: 0,
      unlockedItems: [DEFAULT_AVATAR_ITEM_ID],
      equippedItems: {
        avatar: DEFAULT_AVATAR_ITEM_ID,
      },
      avatarUrl: DEFAULT_AVATAR_ITEM.imageUrl,
      stats: {
        gamesPlayed: 0,
        gamesWon: 0,
        totalScore: 0,
        correctAnswers: 0,
        wrongAnswers: 0
      }
    };

    setProfiles([...profiles, newProfile]);
    updatePlayer(playerId, { profileId: newProfile.id, avatarUrl: newProfile.avatarUrl });
    setShowProfileSelector(null);
  };

  return {
    profiles,
    showProfileSelector,
    setShowProfileSelector,
    selectProfileForPlayer,
    quickCreateProfile
  };
};
