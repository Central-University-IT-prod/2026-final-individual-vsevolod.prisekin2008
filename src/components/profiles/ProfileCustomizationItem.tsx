import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { ShopItem } from '@/types/game';

interface ProfileCustomizationItemProps {
  item: ShopItem;
  isEquipped: boolean;
  isDark: boolean;
  profileId: string;
  handleEquipItem: (profileId: string, itemId: string) => void;
}

export const ProfileCustomizationItem: React.FC<ProfileCustomizationItemProps> = ({
  item,
  isEquipped,
  isDark,
  profileId,
  handleEquipItem,
}) => {
  return (
    <button
      onClick={() => handleEquipItem(profileId, item.id)}
      className={cn(
        "aspect-square rounded-2xl border-4 transition-all overflow-hidden relative group",
        isEquipped 
          ? "border-blue-500 scale-105 shadow-lg shadow-blue-500/20" 
          : "border-transparent hover:border-slate-500/30",
        !isDark && !isEquipped && "bg-slate-50",
        isDark && !isEquipped && "bg-slate-800"
      )}
      title={item.name}
    >
      {item.imageUrl ? (
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-full object-cover" 
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-slate-200 dark:bg-slate-800">
          <span className="text-xs font-bold opacity-50">?</span>
        </div>
      )}
      {isEquipped && (
        <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center pointer-events-none">
          <div className="bg-blue-500 text-white rounded-full p-0.5">
            <Check className="w-3 h-3" />
          </div>
        </div>
      )}
    </button>
  );
};
