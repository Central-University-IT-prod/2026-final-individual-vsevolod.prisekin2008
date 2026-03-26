import React from 'react';
import { Camera, X, User } from 'lucide-react';
import { cn } from '@/utils/cn';
import { type UserProfile } from '@/types/game';

interface ProfileCardAvatarProps {
  profile: UserProfile;
  isEditing: boolean;
  editAvatar: string | undefined;
  isDark: boolean;
  onAvatarClick: () => void;
  onRemoveAvatar: () => void;
  t: (key: string) => string;
}

export const ProfileCardAvatar: React.FC<ProfileCardAvatarProps> = ({
  profile,
  isEditing,
  editAvatar,
  isDark,
  onAvatarClick,
  onRemoveAvatar,
  t,
}) => {
  return (
    <div className="relative">
      <div
        className={cn(
          'w-24 h-24 rounded-full border-4 flex items-center justify-center text-3xl font-bold overflow-hidden transition-all duration-300',
          isDark
            ? 'bg-slate-800 border-slate-700 text-slate-500'
            : 'bg-slate-100 border-white text-slate-400 shadow-lg',
          isEditing && 'ring-4 ring-blue-500/20 scale-105'
        )}
      >
        {(isEditing ? editAvatar : profile.avatarUrl) ? (
          <img
            src={isEditing ? editAvatar : profile.avatarUrl}
            alt={profile.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <User className="w-10 h-10 opacity-50" />
        )}
      </div>

      {isEditing && (
        <div className="absolute -bottom-2 -right-2 flex gap-1">
          <button
            onClick={onAvatarClick}
            className="p-2 rounded-full bg-blue-500 text-white shadow-lg hover:bg-blue-600 transition-colors"
            title={t('profiles.change_avatar')}
          >
            <Camera className="w-4 h-4" />
          </button>
          {editAvatar && (
            <button
              onClick={onRemoveAvatar}
              className="p-2 rounded-full bg-red-500 text-white shadow-lg hover:bg-red-600 transition-colors"
              title={t('profiles.remove_avatar')}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
