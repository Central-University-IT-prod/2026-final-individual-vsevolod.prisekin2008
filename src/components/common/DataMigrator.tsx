import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { profilesAtom, shopItemsAtom, playersAtom } from '@/store/game';
import { INITIAL_SHOP_ITEMS } from '@/data/shop-items';
import hippoAvatar from '@/assets/avatar_hippo.jpeg';

const MIGRATION_MAP: Record<string, string> = {
  '/img/ДокторСтоун_бегемот.jpeg': '/img/avatars/avatar_doctor_stone.jpeg',
  '/img/Режимтрипл-трайхардер_бегемот.jpeg': '/img/avatars/avatar_tryhard.jpeg',
  '/img/СаторуГоджо_бегемот.jpeg': '/img/avatars/avatar_gojo.jpeg',
  '/img/Учитель_бегемот.jpeg': '/img/avatars/avatar_teacher.jpeg',
  '/img/Хакер_бегемот.jpeg': '/img/avatars/avatar_hacker.jpeg',
  '/img/аватар_бегемота.jpeg': hippoAvatar,
  '/img/avatars/avatar_hippo.jpeg': hippoAvatar,
  '/img/Корона.png': '/img/accessories/crown.png',
  '/img/Красная_кепка.png': '/img/accessories/cap_red.png',
  '/img/Синяя_бейсболка.png': '/img/accessories/cap_blue.png',
  '/img/Солнцезащитные очки.png': '/img/accessories/sunglasses.png',
  '/img/Чёрная_кепка.png': '/img/accessories/cap_black.png',
  '/img/Шляпа_мага.png': '/img/accessories/hat_wizard.png',
  '/img/Киберпанк_фон.jpeg': '/img/backgrounds/bg_cyberpunk.jpeg',
  '/img/Космический_фон.jpeg': '/img/backgrounds/bg_space.jpeg',
  '/img/Научный_фон.jpeg': '/img/backgrounds/bg_science.jpeg',
  
  // Mixed paths (new folder structure, old filenames)
  '/img/avatars/ДокторСтоун_бегемот.jpeg': '/img/avatars/avatar_doctor_stone.jpeg',
  '/img/avatars/Режимтрипл-трайхардер_бегемот.jpeg': '/img/avatars/avatar_tryhard.jpeg',
  '/img/avatars/СаторуГоджо_бегемот.jpeg': '/img/avatars/avatar_gojo.jpeg',
  '/img/avatars/Учитель_бегемот.jpeg': '/img/avatars/avatar_teacher.jpeg',
  '/img/avatars/Хакер_бегемот.jpeg': '/img/avatars/avatar_hacker.jpeg',
  '/img/avatars/аватар_бегемота.jpeg': hippoAvatar,
  '/img/accessories/Корона.png': '/img/accessories/crown.png',
  '/img/accessories/Красная_кепка.png': '/img/accessories/cap_red.png',
  '/img/accessories/Синяя_бейсболка.png': '/img/accessories/cap_blue.png',
  '/img/accessories/Солнцезащитные очки.png': '/img/accessories/sunglasses.png',
  '/img/accessories/Чёрная_кепка.png': '/img/accessories/cap_black.png',
  '/img/accessories/Шляпа_мага.png': '/img/accessories/hat_wizard.png',
  '/img/backgrounds/Киберпанк_фон.jpeg': '/img/backgrounds/bg_cyberpunk.jpeg',
  '/img/backgrounds/Космический_фон.jpeg': '/img/backgrounds/bg_space.jpeg',
  '/img/backgrounds/Научный_фон.jpeg': '/img/backgrounds/bg_science.jpeg',
};

export const DataMigrator = () => {
  const [profiles, setProfiles] = useAtom(profilesAtom);
  const [shopItems, setShopItems] = useAtom(shopItemsAtom);
  const [players, setPlayers] = useAtom(playersAtom);

  useEffect(() => {
    let hasChanges = false;

    // 1. Migrate Shop Items
    const newShopItems = shopItems.map(item => {
      // Check if it's a built-in item
      const builtIn = INITIAL_SHOP_ITEMS.find(i => i.id === item.id);
      if (builtIn && builtIn.imageUrl !== item.imageUrl) {
        hasChanges = true;
        return { ...item, imageUrl: builtIn.imageUrl };
      }
      
      // Also check if the URL matches any old path in MIGRATION_MAP
      if (item.imageUrl && MIGRATION_MAP[item.imageUrl]) {
        hasChanges = true;
        return { ...item, imageUrl: MIGRATION_MAP[item.imageUrl] };
      }

      return item;
    });

    if (hasChanges) {
      console.log('Migrating shop items...', newShopItems);
      setShopItems(newShopItems);
    }

    // 2. Migrate Profiles
    let profilesChanged = false;
    const newProfiles = profiles.map(profile => {
      let profileChanged = false;
      let newAvatarUrl = profile.avatarUrl;
      const newEquippedItems = { ...profile.equippedItems };

      // Migrate avatarUrl
      if (newAvatarUrl && MIGRATION_MAP[newAvatarUrl]) {
        newAvatarUrl = MIGRATION_MAP[newAvatarUrl];
        profileChanged = true;
      }

      // Migrate customAvatar in equippedItems
        if (newEquippedItems.customAvatar && MIGRATION_MAP[newEquippedItems.customAvatar]) {
            newEquippedItems.customAvatar = MIGRATION_MAP[newEquippedItems.customAvatar];
            profileChanged = true;
        }

        // Migrate customAvatars history
        let newCustomAvatars = profile.customAvatars;
        if (newCustomAvatars && newCustomAvatars.length > 0) {
            let historyChanged = false;
            const migratedHistory = newCustomAvatars.map(url => {
                if (MIGRATION_MAP[url]) {
                    historyChanged = true;
                    return MIGRATION_MAP[url];
                }
                return url;
            });
            
            if (historyChanged) {
                newCustomAvatars = migratedHistory;
                profileChanged = true;
            }
        }

        if (profileChanged) {
          profilesChanged = true;
          return { 
            ...profile, 
            avatarUrl: newAvatarUrl,
            equippedItems: newEquippedItems,
            customAvatars: newCustomAvatars
          };
        }
        return profile;
      });

    if (profilesChanged) {
      console.log('Migrating profiles...', newProfiles);
      setProfiles(newProfiles);
    }

    // 3. Migrate Players
    let playersChanged = false;
    const newPlayers = players.map(player => {
      let playerChanged = false;
      let newAvatarUrl = player.avatarUrl;

      if (newAvatarUrl && MIGRATION_MAP[newAvatarUrl]) {
        newAvatarUrl = MIGRATION_MAP[newAvatarUrl];
        playerChanged = true;
      }

      if (playerChanged) {
        playersChanged = true;
        return { ...player, avatarUrl: newAvatarUrl };
      }
      return player;
    });

    if (playersChanged) {
      console.log('Migrating players...', newPlayers);
      setPlayers(newPlayers);
    }

  }, [shopItems, profiles, players, setShopItems, setProfiles, setPlayers]);

  return null;
};
