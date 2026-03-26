import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { cn } from '@/utils/cn';
import { useAtom } from 'jotai';
import { themeAtom } from '@/store/ui';
import { User, Trash2, Coins, Trophy } from 'lucide-react';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import { useSound } from '@/hooks/useSound';
import type { UserProfile } from '@/types/game';

interface ProfileListProps {
  profiles: UserProfile[];
  onSelectProfile: (id: string) => void;
  onDeleteProfile: (e: React.MouseEvent, id: string) => void;
}

export const ProfileList: React.FC<ProfileListProps> = ({
  profiles,
  onSelectProfile,
  onDeleteProfile
}) => {
  const { t } = useTranslation();
  const { playSound } = useSound();
  const [theme] = useAtom(themeAtom);
  const isDark = theme === 'dark';

  if (profiles.length === 0) {
    return (
      <div className={cn(
        "md:col-span-2 p-24 text-center border-2 border-dashed rounded-3xl flex flex-col items-center gap-4",
        theme === 'dark' ? "border-slate-800 text-slate-500" : "border-slate-100 text-slate-400"
      )}>
        <div className="w-20 h-20 rounded-3xl bg-slate-500/10 flex items-center justify-center">
          <User className="w-10 h-10" />
        </div>
        <p className="text-xl">{t('lobby.no_profiles_yet')}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {profiles.map(profile => (
        <Card 
          key={profile.id} 
          onClick={() => {
            playSound('click2');
            onSelectProfile(profile.id);
          }}
          className={cn(
            "group transition-all overflow-hidden relative cursor-pointer border-2 border-b-4 hover:-translate-y-1 active:translate-y-0 active:border-b-2",
            isDark 
              ? "bg-slate-900/50 border-slate-800 hover:border-blue-500/50 hover:shadow-[0_4px_20px_-12px_rgba(59,130,246,0.5)]" 
              : "bg-white border-slate-200 hover:border-blue-400 hover:shadow-xl"
          )}
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <CardHeader className="flex flex-row items-center gap-4 pb-2">
            <PlayerAvatar profileId={profile.id} size="lg" />
            <div className="flex-1 min-w-0">
              <CardTitle className="text-xl truncate">{profile.name}</CardTitle>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1 text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-md">
                  <Coins className="w-3 h-3" />
                  {profile.coins}
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                  <Trophy className="w-3 h-3" />
                  {profile.stats.gamesWon} {t('profile.wins').toLowerCase()}
                </div>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={(e) => onDeleteProfile(e, profile.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-2 gap-2">
            <div className="p-3 rounded-xl bg-slate-500/5 border border-slate-500/10">
              <div className="text-[10px] uppercase font-black opacity-40">{t('profile.games_played')}</div>
              <div className="text-lg font-bold">{profile.stats.gamesPlayed}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-500/5 border border-slate-500/10">
              <div className="text-[10px] uppercase font-black opacity-40">{t('profile.total_score')}</div>
              <div className="text-lg font-bold">{profile.stats.totalScore}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
