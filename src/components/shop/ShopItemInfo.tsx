import React from 'react';
import { Coins, Trash2 } from 'lucide-react';
import type { ShopItem } from '@/types/game';

interface ShopItemInfoProps {
  item: ShopItem;
  t: (key: string) => string;
  devMode: boolean;
  onDelete: (id: string) => void;
}

export const ShopItemInfo: React.FC<ShopItemInfoProps> = ({
  item,
  t,
  devMode,
  onDelete,
}) => {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex flex-col min-w-0">
        <span className="font-bold text-[var(--text-color)] truncate">
          {t(item.name)}
        </span>
        <span className="text-[11px] uppercase tracking-widest opacity-60">
          {item.type === 'avatar' && t('shop.type_avatar')}
          {item.type === 'accessory' && t('shop.type_accessory')}
          {item.type === 'frame' && t('shop.type_frame')}
          {item.type === 'background' && t('shop.type_background')}
        </span>
      </div>
      <div className="flex flex-col items-end gap-1 shrink-0">
        <div className="flex items-center gap-1 text-sm font-bold">
          <Coins className="w-4 h-4 text-yellow-400" />
          <span>{item.price}</span>
        </div>
        {devMode && (
          <button
            onClick={() => onDelete(item.id)}
            className="text-red-500 hover:text-red-400 p-1 transition-colors hover:bg-red-50 rounded-md"
            title={t('shop.delete_item')}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
