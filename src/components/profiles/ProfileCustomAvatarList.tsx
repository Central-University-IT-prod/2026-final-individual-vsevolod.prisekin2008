import React from 'react';
import { Upload, Check, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { UserProfile } from '@/types/game';

interface ProfileCustomAvatarListProps {
  selectedProfile: UserProfile;
  isDark: boolean;
  t: (key: string) => string;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleEquipCustomAvatar: (profileId: string, avatarUrl: string) => void;
  deleteCustomAvatar: (e: React.MouseEvent, avatarUrl: string) => void;
}

export const ProfileCustomAvatarList: React.FC<ProfileCustomAvatarListProps> = ({
  selectedProfile,
  isDark,
  t,
  handleFileUpload,
  handleEquipCustomAvatar,
  deleteCustomAvatar,
}) => {
  return (
    <>
      {/* 1. Upload Button */}
      <label className={cn(
        "aspect-square rounded-2xl border-4 transition-all overflow-hidden relative group flex flex-col items-center justify-center gap-2 cursor-pointer",
        "border-dashed border-slate-500/30 hover:border-slate-500/50 hover:bg-slate-500/5"
      )}>
        <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileUpload}
        />
        <Upload className="w-6 h-6 opacity-40" />
        <span className="text-[10px] font-bold uppercase opacity-40 text-center leading-tight px-1">{t('shop.upload_photo')}</span>
      </label>

      {/* 2. History of Custom Avatars */}
      {selectedProfile.customAvatars?.map((avatarUrl, index) => {
        const isCurrentCustom = selectedProfile.equippedItems.avatar === 'avatar-custom' && 
                              selectedProfile.equippedItems.customAvatar === avatarUrl;
        
        return (
          <div 
            key={`history-${index}`}
            onClick={() => handleEquipCustomAvatar(selectedProfile.id, avatarUrl)}
            className={cn(
              "aspect-square rounded-2xl border-4 transition-all overflow-hidden relative group cursor-pointer",
              isCurrentCustom
                ? "border-blue-500 scale-105 shadow-lg shadow-blue-500/20" 
                : "border-transparent hover:border-slate-500/30",
              !isDark && !isCurrentCustom && "bg-slate-50",
              isDark && !isCurrentCustom && "bg-slate-800"
            )}
          >
            <img 
              src={avatarUrl} 
              alt="History" 
              className="w-full h-full object-cover" 
            />
            {isCurrentCustom && (
              <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center pointer-events-none">
                <div className="bg-blue-500 text-white rounded-full p-0.5">
                  <Check className="w-3 h-3" />
                </div>
              </div>
            )}
            <button 
              onClick={(e) => deleteCustomAvatar(e, avatarUrl)}
              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-red-600"
              title={t('common.delete_from_history')}
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        );
      })}
    </>
  );
};
