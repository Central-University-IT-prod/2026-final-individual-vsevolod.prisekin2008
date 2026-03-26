import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import type { ShopItem } from '@/types/game';
import { ShopItemImage } from './ShopItemImage';
import { ShopItemInfo } from './ShopItemInfo';
import { ShopItemActions } from './ShopItemActions';

interface ShopItemCardProps {
  item: ShopItem;
  status: 'locked' | 'available' | 'owned' | 'equipped';
  canBuy: boolean;
  onBuy: () => void;
  onEquip: () => void;
  onDelete?: () => void;
  devMode: boolean;
}

export const ShopItemCard: React.FC<ShopItemCardProps> = ({
  item,
  status,
  canBuy,
  onBuy,
  onEquip,
  onDelete,
  devMode,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';
  const isEquipped = status === 'equipped';
  const isOwned = status === 'owned';
  const isLocked = status === 'locked';

  return (
    <div
      className={cn(
        "p-4 rounded-2xl border-2 border-b-4 flex flex-col gap-4 transition-all",
        isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100",
        isEquipped && "border-emerald-500 ring-2 ring-emerald-500/20",
        isOwned && !isEquipped && "border-emerald-500/50",
        isLocked && "opacity-60 grayscale-[0.5]"
      )}
    >
      <ShopItemImage item={item} t={t} />

      <ShopItemInfo 
        item={item} 
        t={t} 
        devMode={devMode} 
        onDelete={() => onDelete?.()} 
      />

      <ShopItemActions
        item={item}
        status={status}
        isDark={isDark}
        canBuy={canBuy}
        onBuy={() => onBuy()}
        onEquip={() => onEquip()}
        t={t}
      />
    </div>
  );
};
