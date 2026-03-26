import React from 'react';
import { Upload, Check } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import type { UserProfile } from '@/types/game';

interface ProfileCustomAvatarProps {
  profile: UserProfile;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEquipCustomAvatar: (avatarData: string) => void;
}

export const ProfileCustomAvatar: React.FC<ProfileCustomAvatarProps> = ({ 
  profile, 
  onFileUpload, 
  onEquipCustomAvatar 
}) => {
  const { t } = useTranslation();

  return (
    <>
      {/* 1. Upload Button */}
      <label className={cn(
        "aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all hover:border-blue-500 hover:bg-blue-500/5 group relative overflow-hidden",
        "border-slate-300 dark:border-slate-700"
      )}>
        <input 
          type="file" 
          accept="image/*" 
          onChange={onFileUpload}
          className="hidden" 
        />
        <Upload className="w-6 h-6 mb-1 opacity-50 group-hover:scale-110 transition-transform" />
        <span className="text-[10px] font-bold uppercase opacity-50">{t('common.upload')}</span>
      </label>

      {/* 2. Custom Avatars History */}
      {profile.customAvatars?.map((avatarData, idx) => (
        <button
          key={`custom-${idx}`}
          onClick={() => onEquipCustomAvatar(avatarData)}
          className={cn(
            "aspect-square rounded-2xl border-2 p-1 relative overflow-hidden transition-all hover:scale-105",
            profile.equippedItems.avatar === 'avatar-custom' && profile.equippedItems.customAvatar === avatarData
              ? "border-blue-500 ring-2 ring-blue-500/30"
              : "border-transparent hover:border-slate-300 dark:hover:border-slate-700"
          )}
        >
          <img src={avatarData} alt="Custom" className="w-full h-full object-cover rounded-xl" />
          {profile.equippedItems.avatar === 'avatar-custom' && profile.equippedItems.customAvatar === avatarData && (
            <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
              <div className="bg-blue-500 rounded-full p-1">
                <Check className="w-3 h-3 text-white" />
              </div>
            </div>
          )}
        </button>
      ))}
    </>
  );
};
