import { useAtom, useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { profilesAtom, shopItemsAtom, devModeAtom } from '@/store/game';
import { useTranslation } from '@/hooks/useTranslation';
import { useShopSelection } from './shop/useShopSelection';
import { useShopManagement } from './shop/useShopManagement';
import { useShopActions } from './shop/useShopActions';

export const useShopLogic = () => {
  const { t } = useTranslation();
  const [profiles, setProfiles] = useAtom(profilesAtom);
  const [items, setItems] = useAtom(shopItemsAtom);
  const theme = useAtomValue(themeAtom);
  const [devMode, setDevMode] = useAtom(devModeAtom);

  const isDark = theme === 'dark';

  const {
    selectedProfileId,
    selectedProfile,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    setSelectedTypes,
    filteredItems,
    handleSelectProfile
  } = useShopSelection(profiles, items);

  const {
    isCreatingItem,
    setIsCreatingItem,
    newItem,
    setNewItem,
    itemValidationError,
    fileInputRef,
    isDraggingImage,
    setIsDraggingImage,
    handleCreateItem,
    handleDeleteItem,
    handleImageFile
  } = useShopManagement(setItems);

  const {
    handleAddCoins,
    handleBuy,
    handleEquip,
    getItemStatus
  } = useShopActions(setProfiles, items, selectedProfile);

  return {
    t,
    theme,
    isDark,
    devMode,
    setDevMode,
    profiles,
    items,
    selectedProfile,
    selectedProfileId,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    setSelectedTypes,
    filteredItems,
    isCreatingItem,
    setIsCreatingItem,
    newItem,
    setNewItem,
    itemValidationError,
    fileInputRef,
    isDraggingImage,
    setIsDraggingImage,
    handleSelectProfile,
    handleAddCoins,
    handleCreateItem,
    handleDeleteItem,
    handleBuy,
    handleEquip,
    handleImageFile,
    getItemStatus
  };
};
