import React from 'react';
import { Lock } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import type { ShopItem } from '@/types/game';

interface ShopItemActionsProps {
  item: ShopItem;
  status: 'locked' | 'available' | 'equipped' | 'owned';
  isDark: boolean;
  canBuy: boolean;
  onBuy: (id: string) => void;
  onEquip: (id: string) => void;
  t: (key: string) => string;
}

export const ShopItemActions: React.FC<ShopItemActionsProps> = ({
  item,
  status,
  isDark,
  canBuy,
  onBuy,
  onEquip,
  t,
}) => {
  const isAvailable = status === 'available';
  const isOwned = status === 'owned';
  const isEquipped = status === 'equipped';
  const isLocked = status === 'locked';

  return (
    <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-slate-500/10">
      <div className="flex items-center gap-2 flex-1">
        {isOwned && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEquip(item.id)}
            disabled={isEquipped}
            className={cn(
              "h-9 px-4 text-xs font-bold border-b-4 active:border-b-0 active:translate-y-1 transition-all",
              isEquipped 
                ? "bg-slate-100 text-slate-400 border-slate-200"
                : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
            )}
          >
            {isEquipped ? t('shop.equipped') : t('shop.equip')}
          </Button>
        )}
        {isAvailable && (
          <Button
            size="sm"
            onClick={() => onBuy(item.id)}
            disabled={!canBuy}
            className={cn(
              "h-9 px-5 text-xs font-black uppercase tracking-wider border-b-4 active:border-b-0 active:translate-y-1 transition-all",
              isDark
                ? "bg-emerald-600 border-emerald-800 hover:bg-emerald-500 text-white"
                : "bg-emerald-500 border-emerald-700 hover:bg-emerald-400 text-white",
              !canBuy && "opacity-50 grayscale cursor-not-allowed active:border-b-4 active:translate-y-0"
            )}
          >
            {t('shop.buy')}
          </Button>
        )}
        
        {/* Purchase status (now on left) */}
        <div className="text-[10px] uppercase tracking-widest font-black flex items-center gap-1 shrink-0">
          {isEquipped && (
            <div className="flex items-center gap-2 text-emerald-500">
              <span>{t('shop.equipped')}</span>
            </div>
          )}
          {isOwned && !isEquipped && (
            <div className="flex items-center gap-2 text-emerald-500/70">
              <span>{t('shop.owned')}</span>
            </div>
          )}
        </div>
      </div>

      <div className="text-[10px] uppercase tracking-widest font-black flex items-center gap-1 shrink-0">
        {isLocked && (
          <div className="flex items-center gap-1 opacity-40">
            <Lock className="w-3 h-3" />
            <span>{t('shop.locked')}</span>
          </div>
        )}
      </div>
    </div>
  );
};
