import { useAtomValue } from 'jotai';
import { profilesAtom, shopItemsAtom, DEFAULT_AVATAR_ITEM_ID, DEFAULT_AVATAR_ITEM } from '@/store/game';
import type { Player, UserProfile } from '@/types/game';

export const useProfiles = () => {
  const profiles = useAtomValue(profilesAtom);
  const shopItems = useAtomValue(shopItemsAtom);

  const getProfile = (id: string | undefined): UserProfile | undefined => {
    if (!id) return undefined;
    return profiles.find(p => p.id === id);
  };

  const getDisplayName = (player: Player): string => {
    const profile = getProfile(player.profileId);
    return profile?.name || player.name;
  };

  const getAvatar = (profileId: string | undefined) => {
    const profile = getProfile(profileId);
    if (!profile) return null;
    
    const { equippedItems } = profile;
    const { avatar, customAvatar, avatarHue } = equippedItems;
    
    if (avatar === 'avatar-custom' && customAvatar) {
        return {
            type: 'custom',
            src: customAvatar,
            hue: 0
        };
    }
    
    const item = shopItems.find(i => i.id === avatar) || 
                 (avatar === DEFAULT_AVATAR_ITEM_ID ? DEFAULT_AVATAR_ITEM : undefined);
                 
    if (item?.imageUrl) {
        return {
            type: 'shop',
            src: item.imageUrl,
            hue: avatarHue || 0,
            isDefault: item.id === DEFAULT_AVATAR_ITEM_ID
        };
    }
    
    return null;
  };

  return {
    profiles,
    shopItems,
    getProfile,
    getDisplayName,
    getAvatar
  };
};
