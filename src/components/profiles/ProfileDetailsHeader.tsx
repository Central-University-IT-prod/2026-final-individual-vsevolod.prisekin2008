import React from 'react';
import { Coins, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import type { UserProfile } from '@/types/game';

interface ProfileDetailsHeaderProps {
  selectedProfile: UserProfile;
  isDark: boolean;
  onClose: () => void;
  t: (key: string) => string;
}

export const ProfileDetailsHeader: React.FC<ProfileDetailsHeaderProps> = ({
  selectedProfile,
  isDark,
  onClose,
  t,
}) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <PlayerAvatar 
          profileId={selectedProfile.id} 
          size="lg" 
          className={cn(
            "border-4 shadow-xl",
            isDark ? "border-slate-800" : "border-slate-200"
          )}
        />
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tighter">{selectedProfile.name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <Coins className="w-5 h-5 text-yellow-500" />
            <span className="text-xl font-bold">{selectedProfile.coins} {t('shop.coins')}</span>
          </div>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="rounded-2xl hover:bg-slate-500/10"
      >
        <X className="w-6 h-6" />
      </Button>
    </div>
  );
};
