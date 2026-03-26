import React from 'react';
import { cn } from '@/utils/cn';
import { type UserProfile } from '@/types/game';

interface ProfileCardStatsDisplayProps {
  profile: UserProfile;
  isDark: boolean;
  t: (key: string) => string;
}

export const ProfileCardStatsDisplay: React.FC<ProfileCardStatsDisplayProps> = ({
  profile,
  isDark,
  t,
}) => {
  return (
    <div
      className={cn(
        'w-full grid grid-cols-2 gap-2 mt-2 pt-4 border-t',
        isDark ? 'border-slate-800' : 'border-slate-100'
      )}
    >
      <div className="text-center">
        <div className="text-[10px] font-bold uppercase tracking-wider opacity-50">
          {t('profiles.total_score')}
        </div>
        <div className="font-black tabular-nums text-lg">
          {profile.stats?.totalScore?.toLocaleString() || 0}
        </div>
      </div>
      <div className="text-center">
        <div className="text-[10px] font-bold uppercase tracking-wider opacity-50">
          {t('profiles.games_played')}
        </div>
        <div className="font-black tabular-nums text-lg">
          {profile.stats?.gamesPlayed || 0}
        </div>
      </div>
    </div>
  );
};
