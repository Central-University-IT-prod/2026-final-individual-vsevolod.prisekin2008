import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { Input } from '@/components/ui/Input';

interface NewItem {
  name: string;
  price: number;
  type: 'avatar' | 'accessory' | 'frame' | 'background';
  imageUrl: string;
}

interface ItemDetailsFormProps {
  newItem: NewItem;
  setNewItem: (item: NewItem) => void;
  itemValidationError: string;
  validateItem: (item: NewItem) => string;
  setItemValidationError: (error: string) => void;
}

export const ItemDetailsForm: React.FC<ItemDetailsFormProps> = ({
  newItem,
  setNewItem,
  itemValidationError,
  validateItem,
  setItemValidationError
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  return (
    <>
      <div className="space-y-2">
        <label className="text-xs font-black uppercase opacity-40 ml-1">{t('shop.item_name')}</label>
        <Input
          placeholder={t('shop.item_name_placeholder')}
          value={newItem.name}
          onChange={(e) => {
            const val = e.target.value;
            setNewItem({ ...newItem, name: val });
            setItemValidationError(validateItem({ ...newItem, name: val }));
          }}
          error={
            (itemValidationError === t('shop.error_name_empty') || itemValidationError === t('shop.error_name_long'))
              ? itemValidationError 
              : undefined
          }
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase opacity-40 ml-1">{t('shop.item_price')}</label>
          <Input
            type="number"
            value={newItem.price}
            onChange={(e) => setNewItem({ ...newItem, price: parseInt(e.target.value) || 0 })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-black uppercase opacity-40 ml-1">{t('shop.item_type')}</label>
          <select
            className={cn(
              "w-full h-10 px-3 rounded-xl border-2 bg-transparent font-bold focus:outline-none focus:border-blue-500 transition-colors cursor-pointer",
              isDark ? "border-slate-800 text-white" : "border-slate-200 text-slate-900"
            )}
            value={newItem.type}
            onChange={(e) => setNewItem({ 
              ...newItem, 
              type: e.target.value as 'avatar' | 'accessory' | 'frame' | 'background' 
            })}
          >
            <option value="avatar">{t('shop.type_avatar')}</option>
            <option value="accessory">{t('shop.type_accessory')}</option>
            <option value="frame">{t('shop.type_frame')}</option>
            <option value="background">{t('shop.type_background')}</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-black uppercase opacity-40 ml-1">{t('shop.item_image_url')}</label>
        <Input
          placeholder={t('shop.item_image_url_placeholder')}
          value={newItem.imageUrl}
          onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
        />
      </div>
    </>
  );
};
