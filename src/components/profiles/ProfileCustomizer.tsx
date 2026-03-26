import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { DEFAULT_AVATAR_ITEM } from '@/store/game';
import type { UserProfile, ShopItem } from '@/types/game';
import { ProfileColorPicker } from './customizer/ProfileColorPicker';
import { ProfileCustomAvatar } from './customizer/ProfileCustomAvatar';
import { ProfileItemGrid } from './customizer/ProfileItemGrid';

interface ProfileCustomizerProps {
  profile: UserProfile;
  shopItems: ShopItem[];
  onEquipItem: (itemId: string) => void;
  onEquipCustomAvatar: (avatarData: string) => void;
  onSetAvatarHue: (hue: number) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ProfileCustomizer: React.FC<ProfileCustomizerProps> = ({
  profile,
  shopItems,
  onEquipItem,
  onEquipCustomAvatar,
  onSetAvatarHue,
  onFileUpload
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {[
        { type: 'avatar', label: t('shop.avatars') },
        { type: 'accessory', label: t('shop.accessories') },
        { type: 'frame', label: t('shop.frames') },
        { type: 'background', label: t('shop.backgrounds') }
      ].map(category => {
        let categoryItems = shopItems.filter(
          item => item.type === category.type && profile.unlockedItems.includes(item.id)
        );

        if (category.type === 'avatar') {
          const hasDefault = categoryItems.some(i => i.id === DEFAULT_AVATAR_ITEM.id);
          if (!hasDefault) {
            categoryItems = [DEFAULT_AVATAR_ITEM, ...categoryItems];
          }
        }

        if (categoryItems.length === 0 && category.type !== 'avatar') return null;

        return (
          <div key={category.type} className="space-y-3">
            <h3 className="text-sm font-black uppercase tracking-widest opacity-40 ml-1">
              {category.label}
            </h3>
            
            <ProfileItemGrid
              items={categoryItems}
              profile={profile}
              categoryType={category.type}
              onEquipItem={onEquipItem}
            >
              {category.type === 'avatar' && (
                <ProfileCustomAvatar
                  profile={profile}
                  onFileUpload={onFileUpload}
                  onEquipCustomAvatar={onEquipCustomAvatar}
                />
              )}
            </ProfileItemGrid>
          </div>
        );
      })}

      <ProfileColorPicker 
        profile={profile} 
        onSetAvatarHue={onSetAvatarHue} 
      />
    </div>
  );
};
