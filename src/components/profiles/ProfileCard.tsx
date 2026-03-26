import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { type UserProfile } from '@/types/game';
import { ProfileCardAvatar } from './ProfileCardAvatar';
import { ProfileCardInfo } from './ProfileCardInfo';
import { ProfileCardStatsDisplay } from './ProfileCardStatsDisplay';

interface ProfileCardProps {
  profile: UserProfile;
  isDark: boolean;
  editingId: string | null;
  editName: string;
  editAvatar: string | undefined;
  onEdit: (profile: UserProfile) => void;
  onDelete: (id: string) => void;
  onSave: () => void;
  onCancel: () => void;
  onNameChange: (name: string) => void;
  onAvatarClick: () => void;
  onRemoveAvatar: () => void;
  t: (key: string) => string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  profile,
  isDark,
  editingId,
  editName,
  editAvatar,
  onEdit,
  onDelete,
  onSave,
  onCancel,
  onNameChange,
  onAvatarClick,
  onRemoveAvatar,
  t,
}) => {
  const isEditing = editingId === profile.id;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={cn(
        'group relative p-6 rounded-3xl border-2 transition-all duration-300',
        isDark
          ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
          : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-xl'
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <ProfileCardAvatar
          profile={profile}
          isEditing={isEditing}
          editAvatar={editAvatar}
          isDark={isDark}
          onAvatarClick={onAvatarClick}
          onRemoveAvatar={onRemoveAvatar}
          t={t}
        />

        <ProfileCardInfo
          profile={profile}
          isEditing={isEditing}
          editName={editName}
          isDark={isDark}
          onNameChange={onNameChange}
          onSave={onSave}
          onCancel={onCancel}
          onEdit={onEdit}
          onDelete={onDelete}
          t={t}
        />

        <ProfileCardStatsDisplay
          profile={profile}
          isDark={isDark}
          t={t}
        />
      </div>
    </motion.div>
  );
};
