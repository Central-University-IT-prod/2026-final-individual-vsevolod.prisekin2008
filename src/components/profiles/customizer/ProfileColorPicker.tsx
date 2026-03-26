import React from 'react';
import { Check } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import { DEFAULT_AVATAR_ITEM_ID } from '@/store/game';
import type { UserProfile } from '@/types/game';

interface ProfileColorPickerProps {
  profile: UserProfile;
  onSetAvatarHue: (hue: number) => void;
}

const HIPPO_COLORS = [
  { id: 'green', color: '#4CAF50', name: 'green', hue: -120 },
  { id: 'blue', color: '#2196F3', name: 'blue', hue: 0 },
  { id: 'red', color: '#F44336', name: 'red', hue: 120 },
  { id: 'yellow', color: '#FFEB3B', name: 'yellow', hue: 180 },
  { id: 'purple', color: '#9C27B0', name: 'purple', hue: 60 },
  { id: 'pink', color: '#E91E63', name: 'pink', hue: 90 },
];

export const ProfileColorPicker: React.FC<ProfileColorPickerProps> = ({ profile, onSetAvatarHue }) => {
  const { t } = useTranslation();

  if (profile.equippedItems.avatar !== DEFAULT_AVATAR_ITEM_ID && profile.equippedItems.avatar) {
    return null;
  }

  return (
    <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
      <h3 className="text-sm font-black uppercase tracking-widest opacity-40 ml-1">
        {t('shop.avatar_color')}
      </h3>
      <div className="flex flex-wrap gap-3">
        {HIPPO_COLORS.map(color => (
          <button
            key={color.id}
            onClick={() => onSetAvatarHue(color.hue)}
            className={cn(
              "w-12 h-12 rounded-2xl border-2 transition-all hover:scale-110 relative",
              profile.equippedItems.avatarHue === color.hue
                ? "border-slate-900 dark:border-white scale-110 shadow-lg"
                : "border-transparent hover:border-slate-300 dark:hover:border-slate-600"
            )}
            style={{ backgroundColor: color.color }}
          >
            {profile.equippedItems.avatarHue === color.hue && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Check className="w-6 h-6 text-white drop-shadow-md" />
              </div>
            )}
          </button>
        ))}
      </div>
      <div className="flex justify-center py-6">
         <div className="w-32 h-32">
            <PlayerAvatar 
               profileId={profile.id} 
               size="lg"
               className="w-full h-full shadow-2xl" 
            />
         </div>
      </div>
    </div>
  );
};
