import React from 'react';
import { cn } from '@/utils/cn';
import { Input } from '@/components/ui/Input';
import { useTranslation } from '@/hooks/useTranslation';
import type { ShopItem } from '@/types/game';

interface ShopCreateItemFormProps {
  isDark: boolean;
  newItem: Omit<ShopItem, 'id'>;
  setNewItem: (item: Omit<ShopItem, 'id'>) => void;
}

export const ShopCreateItemForm: React.FC<ShopCreateItemFormProps> = ({
  isDark,
  newItem,
  setNewItem,
}) => {
  const { t } = useTranslation();

  return (
    <>
      <Input
        placeholder={t('shop.item_name')}
        value={newItem.name}
        onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
        className={cn(
          "h-12 rounded-xl border-2",
          isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
        )}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          type="number"
          placeholder={t('shop.price')}
          value={newItem.price}
          onChange={(e) => setNewItem({ ...newItem, price: Number(e.target.value) })}
          className={cn(
            "h-12 rounded-xl border-2",
            isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
          )}
        />
        <select
          value={newItem.type}
          onChange={(e) => setNewItem({ ...newItem, type: e.target.value as ShopItem['type'] })}
          className={cn(
            "h-12 rounded-xl border-2 px-3 text-sm font-medium outline-none transition-colors appearance-none",
            isDark
              ? "bg-slate-950 border-slate-800 text-white"
              : "bg-slate-50 border-slate-200 text-slate-900"
          )}
        >
          <option value="avatar">{t('shop.type_avatar')}</option>
          <option value="accessory">{t('shop.type_accessory')}</option>
          <option value="frame">{t('shop.type_frame')}</option>
          <option value="background">{t('shop.type_background')}</option>
        </select>
      </div>
    </>
  );
};
