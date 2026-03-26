import React from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { type UserProfile } from '@/types/game';

interface ProfileCardInfoProps {
  profile: UserProfile;
  isEditing: boolean;
  editName: string;
  isDark: boolean;
  onNameChange: (name: string) => void;
  onSave: () => void;
  onCancel: () => void;
  onEdit: (profile: UserProfile) => void;
  onDelete: (id: string) => void;
  t: (key: string) => string;
}

export const ProfileCardInfo: React.FC<ProfileCardInfoProps> = ({
  profile,
  isEditing,
  editName,
  isDark,
  onNameChange,
  onSave,
  onCancel,
  onEdit,
  onDelete,
  t,
}) => {
  return (
    <div className="w-full text-center space-y-3">
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={editName}
            onChange={(e) => onNameChange(e.target.value)}
            className={cn(
              'w-full text-center font-bold text-lg bg-transparent border-b-2 focus:outline-none px-2 py-1',
              isDark
                ? 'border-slate-700 focus:border-blue-500 text-white'
                : 'border-slate-200 focus:border-blue-500 text-slate-900'
            )}
            placeholder={t('profiles.name_placeholder')}
            autoFocus
          />
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={onSave}
              disabled={!editName.trim()}
              className="p-2 rounded-full bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 disabled:opacity-50 transition-colors"
            >
              <Check className="w-5 h-5" />
            </button>
            <button
              onClick={onCancel}
              className="p-2 rounded-full bg-slate-500/10 text-slate-500 hover:bg-slate-500/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3 className="text-xl font-black truncate px-2">
            {profile.name}
          </h3>
          <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(profile)}
              className={cn(
                'p-2 rounded-xl transition-colors',
                isDark
                  ? 'hover:bg-slate-800 text-slate-400'
                  : 'hover:bg-slate-100 text-slate-500'
              )}
              title={t('common.edit')}
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(profile.id)}
              className={cn(
                'p-2 rounded-xl transition-colors',
                isDark
                  ? 'hover:bg-red-500/20 text-red-400'
                  : 'hover:bg-red-50 text-red-500'
              )}
              title={t('common.delete')}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
