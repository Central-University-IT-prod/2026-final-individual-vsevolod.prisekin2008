import React from 'react';
import { DEFAULT_AVATAR_ITEM } from '@/store/game';
import type { UserProfile, ShopItem } from '@/types/game';
import { ProfileCustomAvatarList } from './ProfileCustomAvatarList';
import { ProfileCustomizationItem } from './ProfileCustomizationItem';

interface ProfileCustomizationProps {
  selectedProfile: UserProfile;
  shopItems: ShopItem[];
  isDark: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleEquipCustomAvatar: (profileId: string, avatarUrl: string) => void;
  deleteCustomAvatar: (e: React.MouseEvent, avatarUrl: string) => void;
  handleEquipItem: (profileId: string, itemId: string) => void;
  t: (key: string) => string;
}

export const ProfileCustomization: React.FC<ProfileCustomizationProps> = ({
  selectedProfile,
  shopItems,
  isDark,
  handleFileUpload,
  handleEquipCustomAvatar,
  deleteCustomAvatar,
  handleEquipItem,
  t,
}) => {
  return (
    <div className="space-y-6">
      {[
        { type: 'avatar', label: t('shop.avatars') },
        { type: 'accessory', label: t('shop.accessories') },
        { type: 'frame', label: t('shop.frames') },
        { type: 'background', label: t('shop.backgrounds') }
      ].map(category => {
        let categoryItems = shopItems.filter(
          item => item.type === category.type && selectedProfile.unlockedItems.includes(item.id)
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
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
              {/* Custom Avatar Button - Only for avatar category */}
              {category.type === 'avatar' && (
                <ProfileCustomAvatarList
                  selectedProfile={selectedProfile}
                  isDark={isDark}
                  t={t}
                  handleFileUpload={handleFileUpload}
                  handleEquipCustomAvatar={handleEquipCustomAvatar}
                  deleteCustomAvatar={deleteCustomAvatar}
                />
              )}

              {categoryItems.map(item => {
                const isEquipped = selectedProfile.equippedItems[item.type as keyof typeof selectedProfile.equippedItems] === item.id;
                return (
                  <ProfileCustomizationItem
                    key={item.id}
                    item={item}
                    isEquipped={isEquipped}
                    isDark={isDark}
                    profileId={selectedProfile.id}
                    handleEquipItem={handleEquipItem}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
