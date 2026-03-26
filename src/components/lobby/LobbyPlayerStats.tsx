import React from 'react';
import { Coins } from 'lucide-react';
import type { UserProfile } from '@/types/game';

interface LobbyPlayerStatsProps {
  profile?: UserProfile;
  t: (key: string) => string;
}

export const LobbyPlayerStats: React.FC<LobbyPlayerStatsProps> = ({ profile, t }) => {
  if (!profile) return null;

  return (
    <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold">
      <span className="flex items-center gap-1.5 text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded-md">
        <Coins className="w-3 h-3" /> {profile.coins}
      </span>
      <span className="flex items-center gap-1.5 text-blue-500 bg-blue-500/10 px-2 py-1 rounded-md">
        {t('profile.level_short')} {Math.floor(profile.stats.totalScore / 1000) + 1}
      </span>
    </div>
  );
};
