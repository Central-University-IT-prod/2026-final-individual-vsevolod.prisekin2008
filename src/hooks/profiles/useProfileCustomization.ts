import { useAtom, useAtomValue } from 'jotai';
import { useTranslation } from '@/hooks/useTranslation';
import { profilesAtom, shopItemsAtom, DEFAULT_AVATAR_ITEM_ID, DEFAULT_AVATAR_ITEM } from '@/store/game';
import type { UserProfile } from '@/types/game';
import React from 'react';

export const useProfileCustomization = (selectedProfile: UserProfile | null) => {
  const { t } = useTranslation();
  const [profiles, setProfiles] = useAtom(profilesAtom);
  const shopItems = useAtomValue(shopItemsAtom);

  void profiles; // Prevent unused variable warning if profiles is needed for other logic implicitly or just remove if not needed.
  // Actually, setProfiles uses the callback form, so profiles is not strictly needed in the scope unless used elsewhere.
  // But wait, the error said 'profiles' is unused.
  // Let's check lines 24 and 47 and 64 and 90. They use setProfiles(prev => ...).
  // So 'profiles' variable from line 9 is indeed unused.


  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedProfile) return;

    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      alert(t('profile.file_too_large'));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setProfiles(prev => prev.map(p => {
        if (p.id !== selectedProfile.id) return p;
        
        const currentHistory = p.customAvatars || [];
        const newHistory = currentHistory.includes(base64) 
          ? currentHistory 
          : [base64, ...currentHistory].slice(0, 5); // Keep last 5

        return {
          ...p,
          avatarUrl: base64,
          customAvatars: newHistory,
          equippedItems: {
            ...p.equippedItems,
            avatar: 'avatar-custom',
            customAvatar: base64
          }
        };
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleEquipCustomAvatar = (profileId: string, avatarData: string) => {
    setProfiles(prev => prev.map(p => {
        if (p.id !== profileId) return p;
        return {
            ...p,
            avatarUrl: avatarData,
            equippedItems: {
                ...p.equippedItems,
                avatar: 'avatar-custom',
                customAvatar: avatarData
            }
        };
    }));
  };

  const handleEquipItem = (profileId: string, itemId: string) => {
    const item = shopItems.find(i => i.id === itemId) || (itemId === DEFAULT_AVATAR_ITEM.id ? DEFAULT_AVATAR_ITEM : undefined);
    if (!item) return;

    setProfiles(prev => prev.map(p => {
      if (p.id !== profileId) return p;
      
      const currentEquipped = p.equippedItems[item.type as keyof typeof p.equippedItems];
      
      let newValue: string | undefined = itemId;
      if (item.type !== 'avatar' && currentEquipped === itemId) {
         newValue = undefined;
      }
      
      const newHue = (item.type === 'avatar' && itemId !== DEFAULT_AVATAR_ITEM.id) 
        ? undefined 
        : p.equippedItems.avatarHue;

      // Update avatarUrl if it's an avatar type
      let newAvatarUrl = p.avatarUrl;
      if (item.type === 'avatar') {
          newAvatarUrl = item.imageUrl;
      }

      return {
        ...p,
        avatarUrl: newAvatarUrl,
        equippedItems: {
          ...p.equippedItems,
          [item.type]: newValue,
          avatarHue: newHue
        }
      };
    }));
  };

  const handleSetAvatarHue = (profileId: string, hue: number) => {
    setProfiles(prev => prev.map(p => {
      if (p.id !== profileId) return p;
      return {
        ...p,
        equippedItems: {
          ...p.equippedItems,
          avatarHue: hue
        }
      };
    }));
  };

  const deleteCustomAvatar = (e: React.MouseEvent, avatarUrl: string) => {
    e.stopPropagation();
    if (!selectedProfile) return;
    
    setProfiles(prev => prev.map(p => {
      if (p.id !== selectedProfile.id) return p;
      return {
        ...p,
        customAvatars: p.customAvatars?.filter(a => a !== avatarUrl),
        // If we delete the currently equipped one, reset to default avatar
        equippedItems: (p.equippedItems.customAvatar === avatarUrl && p.equippedItems.avatar === 'avatar-custom')
          ? { ...p.equippedItems, avatar: DEFAULT_AVATAR_ITEM_ID, customAvatar: undefined }
          : p.equippedItems
      };
    }));
  };

  return {
    shopItems,
    handleFileUpload,
    handleEquipCustomAvatar,
    handleEquipItem,
    handleSetAvatarHue,
    deleteCustomAvatar
  };
};
