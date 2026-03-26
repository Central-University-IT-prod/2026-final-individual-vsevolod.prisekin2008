import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import type { UserProfile } from '@/types/game';

interface ProfileStatsProps {
  profile: UserProfile;
}

export const ProfileStats: React.FC<ProfileStatsProps> = ({ profile }) => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-6 rounded-[2rem] bg-blue-500/5 border-2 border-b-4 border-blue-500/10 space-y-2 transition-transform hover:scale-[1.02]">
        <div className="flex items-center gap-2 opacity-60">
          <span className="text-xs uppercase font-black tracking-widest">{t('profile.games_played')}</span>
        </div>
        <div className="text-3xl font-black">{profile.stats.gamesPlayed}</div>
      </div>
      <div className="p-6 rounded-[2rem] bg-emerald-500/5 border-2 border-b-4 border-emerald-500/10 space-y-2 transition-transform hover:scale-[1.02]">
        <div className="flex items-center gap-2 opacity-60">
          <span className="text-xs uppercase font-black tracking-widest">{t('profile.wins')}</span>
        </div>
        <div className="text-3xl font-black text-emerald-500">{profile.stats.gamesWon}</div>
      </div>
      <div className="p-6 rounded-[2rem] bg-purple-500/5 border-2 border-b-4 border-purple-500/10 space-y-2 transition-transform hover:scale-[1.02]">
        <div className="flex items-center gap-2 opacity-60">
          <span className="text-xs uppercase font-black tracking-widest">{t('profile.total_score')}</span>
        </div>
        <div className="text-3xl font-black text-purple-500">{profile.stats.totalScore}</div>
      </div>
    </div>
  );
};
