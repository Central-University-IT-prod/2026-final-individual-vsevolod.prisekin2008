import { useAtomValue } from 'jotai';
import { useTranslation } from '@/hooks/useTranslation';
import { themeAtom } from '@/store/ui';
import { useProfileManagement } from './profiles/useProfileManagement';
import { useProfileCustomization } from './profiles/useProfileCustomization';

export const useProfilesLogic = () => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  const {
    profiles,
    editingId,
    setEditingId,
    editName,
    setEditName,
    editAvatar,
    fileInputRef,
    newProfileName,
    setNewProfileName,
    profileNameError,
    setProfileNameError,
    isCreating,
    setIsCreating,
    selectedProfile,
    validateName,
    handleNameChange,
    createProfile,
    deleteProfile,
    handleEdit,
    handleSave,
    handleAvatarChange,
    handleRemoveAvatar
  } = useProfileManagement();

  const {
    shopItems,
    handleFileUpload,
    handleEquipCustomAvatar,
    handleEquipItem,
    handleSetAvatarHue,
    deleteCustomAvatar
  } = useProfileCustomization(selectedProfile);

  return {
    t,
    isDark,
    profiles,
    shopItems,
    
    // Edit state
    editingId,
    setEditingId,
    editName,
    setEditName,
    editAvatar,
    fileInputRef,
    selectedProfile,
    
    // Create state
    newProfileName,
    setNewProfileName,
    profileNameError,
    setProfileNameError,
    isCreating,
    setIsCreating,
    handleNameChange,
    validateName,

    // Actions
    handleEdit,
    handleSave,
    handleAvatarChange,
    handleRemoveAvatar,
    deleteProfile,
    createProfile,
    handleFileUpload,
    handleEquipCustomAvatar,
    handleEquipItem,
    handleSetAvatarHue,
    deleteCustomAvatar
  };
};
