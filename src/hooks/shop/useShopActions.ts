import React from 'react';
import type { UserProfile, ShopItem } from '@/types/game';

export const useShopActions = (
  setProfiles: React.Dispatch<React.SetStateAction<UserProfile[]>>,
  items: ShopItem[],
  selectedProfile: UserProfile | null
) => {

  const handleAddCoins = (profileId: string, amount: number) => {
    setProfiles(prev => prev.map(p => {
      if (p.id !== profileId) return p;
      return { ...p, coins: Math.max(0, p.coins + amount) };
    }));
  };

  const handleBuy = (itemId: string) => {
    if (!selectedProfile) return;

    setProfiles(prev =>
      prev.map(profile => {
        if (profile.id !== selectedProfile.id) return profile;
        if (profile.unlockedItems.includes(itemId)) return profile;

        const item = items.find(i => i.id === itemId);
        if (!item) return profile;
        if (profile.coins < item.price) return profile;

        const updatedUnlocked = [...profile.unlockedItems, item.id];
        const updatedEquipped = { ...profile.equippedItems };

        if (item.type === 'avatar' && !updatedEquipped.avatar) {
          updatedEquipped.avatar = item.id;
        }
        if (item.type === 'accessory' && !updatedEquipped.accessory) {
          updatedEquipped.accessory = item.id;
        }
        if (item.type === 'frame' && !updatedEquipped.frame) {
          updatedEquipped.frame = item.id;
        }
        if (item.type === 'background' && !updatedEquipped.background) {
          updatedEquipped.background = item.id;
        }

        return {
          ...profile,
          coins: profile.coins - item.price,
          unlockedItems: updatedUnlocked,
          equippedItems: updatedEquipped,
        };
      })
    );
  };

  const handleEquip = (itemId: string) => {
    if (!selectedProfile) return;
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    setProfiles(prev =>
      prev.map(profile => {
        if (profile.id !== selectedProfile.id) return profile;

        const updatedEquipped = { ...profile.equippedItems };

        if (item.type === 'avatar') {
          updatedEquipped.avatar = item.id;
        }
        if (item.type === 'accessory') {
          updatedEquipped.accessory = item.id;
        }
        if (item.type === 'frame') {
          updatedEquipped.frame = item.id;
        }
        if (item.type === 'background') {
          updatedEquipped.background = item.id;
        }

        return {
          ...profile,
          equippedItems: updatedEquipped,
        };
      })
    );
  };

  const getItemStatus = (itemId: string) => {
    if (!selectedProfile) return 'locked';
    if (!selectedProfile.unlockedItems.includes(itemId)) return 'available';
    if (
      selectedProfile.equippedItems.avatar === itemId ||
      selectedProfile.equippedItems.accessory === itemId ||
      selectedProfile.equippedItems.frame === itemId ||
      selectedProfile.equippedItems.background === itemId
    ) {
      return 'equipped';
    }
    return 'owned';
  };

  return {
    handleAddCoins,
    handleBuy,
    handleEquip,
    getItemStatus
  };
};
