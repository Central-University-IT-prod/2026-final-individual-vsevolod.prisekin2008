import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';
import { DEFAULT_AVATAR_ITEM_ID } from '@/store/game';
import type { UserProfile, ShopItem } from '@/types/game';

interface ProfileItemGridProps {
  items: ShopItem[];
  profile: UserProfile;
  categoryType: string;
  onEquipItem: (itemId: string) => void;
  children?: React.ReactNode;
}

export const ProfileItemGrid: React.FC<ProfileItemGridProps> = ({ 
  items, 
  profile, 
  categoryType, 
  onEquipItem, 
  children 
}) => {
  const isDefaultEquipped = categoryType === 'avatar' && 
    (profile.equippedItems.avatar === DEFAULT_AVATAR_ITEM_ID || !profile.equippedItems.avatar);

  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
      {children}
      
      {items.map(item => {
        const isEquipped = categoryType === 'avatar' 
          ? item.id === DEFAULT_AVATAR_ITEM_ID 
            ? isDefaultEquipped
            : profile.equippedItems.avatar === item.id
          : profile.equippedItems[categoryType as keyof typeof profile.equippedItems] === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onEquipItem(item.id)}
            className={cn(
              "aspect-square rounded-2xl border-2 p-1 relative overflow-hidden transition-all hover:scale-105",
              isEquipped
                ? "border-blue-500 ring-2 ring-blue-500/30 bg-blue-500/5"
                : "border-transparent bg-slate-100 dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
            )}
          >
            {item.imageUrl ? (
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover rounded-xl" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-200 dark:bg-slate-700 rounded-xl">
                <span className="text-xs font-bold opacity-50">{item.name[0]}</span>
              </div>
            )}
            
            {isEquipped && (
              <div className="absolute top-1 right-1 bg-blue-500 rounded-full p-0.5 shadow-sm">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};
