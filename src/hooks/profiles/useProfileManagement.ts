import { useAtom } from 'jotai';
import { useTranslation } from '@/hooks/useTranslation';
import { profilesAtom, DEFAULT_AVATAR_ITEM_ID, DEFAULT_AVATAR_ITEM } from '@/store/game';
import type { UserProfile } from '@/types/game';
import React from 'react';
import { nanoid } from 'nanoid';

export const useProfileManagement = () => {
  const { t } = useTranslation();
  const [profiles, setProfiles] = useAtom(profilesAtom);

  // Editing state
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editName, setEditName] = React.useState('');
  const [editAvatar, setEditAvatar] = React.useState<string | undefined>(undefined);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Creation state
  const [newProfileName, setNewProfileName] = React.useState('');
  const [profileNameError, setProfileNameError] = React.useState('');
  const [isCreating, setIsCreating] = React.useState(false);

  const selectedProfile = React.useMemo(() => 
    profiles.find(p => p.id === editingId) || null,
  [profiles, editingId]);

  // Validation
  const validateName = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return t('profile.enter_name');
    if (name.length > 12) return t('profile.name_too_long');
    
    // Check for duplicates
    const isDuplicate = profiles.some(p => 
      p.name.toLowerCase() === trimmed.toLowerCase() && 
      p.id !== editingId
    );
    
    if (isDuplicate) return t('profile.name_taken');
    
    return "";
  };

  const handleNameChange = (name: string) => {
    setNewProfileName(name);
    setProfileNameError(validateName(name));
  };

  // CRUD Operations
  const createProfile = () => {
    const error = validateName(newProfileName);
    if (error) {
      setProfileNameError(error);
      return;
    }
    
    const newProfile: UserProfile = {
      id: nanoid(),
      name: newProfileName.trim(),
      coins: 0,
      unlockedItems: [DEFAULT_AVATAR_ITEM_ID],
      equippedItems: {
        avatar: DEFAULT_AVATAR_ITEM_ID,
      },
      avatarUrl: DEFAULT_AVATAR_ITEM.imageUrl,
      stats: {
        gamesPlayed: 0,
        gamesWon: 0,
        totalScore: 0,
        correctAnswers: 0,
        wrongAnswers: 0
      }
    };
    
    setProfiles([...profiles, newProfile]);
    setNewProfileName('');
    setIsCreating(false);
  };

  const deleteProfile = (e: React.MouseEvent | null, id: string) => {
    e?.stopPropagation();
    if (confirm(t('profiles.delete_confirm'))) {
      setProfiles((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) {
        setEditingId(null);
      }
    }
  };

  // Editing Logic
  const handleEdit = (profile: UserProfile) => {
    setEditingId(profile.id);
    setEditName(profile.name);
    setEditAvatar(profile.avatarUrl);
  };

  const handleSave = () => {
    if (!editingId || !editName.trim()) return;
    
    const error = validateName(editName);
    if (error) {
      setProfileNameError(error);
      return;
    }

    setProfiles((prev) =>
      prev.map((p) =>
        p.id === editingId
          ? { ...p, name: editName.trim(), avatarUrl: editAvatar }
          : p
      )
    );
    setEditingId(null);
    setEditName('');
    setEditAvatar(undefined);
  };

  // Avatar Logic for Edit Form
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = () => {
    setEditAvatar(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return {
    profiles,
    setProfiles,
    editingId,
    setEditingId,
    editName,
    setEditName,
    editAvatar,
    setEditAvatar,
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
  };
};
