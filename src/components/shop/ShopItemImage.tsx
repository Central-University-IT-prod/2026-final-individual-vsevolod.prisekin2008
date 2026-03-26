import React from 'react';
import type { ShopItem } from '@/types/game';

interface ShopItemImageProps {
  item: ShopItem;
  t: (key: string) => string;
}

export const ShopItemImage: React.FC<ShopItemImageProps> = ({ item, t }) => {
  return (
    <div className="aspect-square w-full rounded-xl overflow-hidden bg-slate-500/10 border-2 border-slate-500/20">
      {item.imageUrl ? (
        <img 
          src={item.imageUrl} 
          alt={t(item.name)} 
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-color)] opacity-70 text-center px-4 italic">
          {item.type === 'avatar' && t('shop.type_avatar')}
          {item.type === 'accessory' && t('shop.type_accessory')}
          {item.type === 'frame' && t('shop.type_frame')}
          {item.type === 'background' && t('shop.type_background')}
        </div>
      )}
    </div>
  );
};
