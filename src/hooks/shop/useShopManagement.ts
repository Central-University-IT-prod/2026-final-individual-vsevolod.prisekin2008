import React from 'react';
import { nanoid } from 'nanoid';
import type { ShopItem } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

export const useShopManagement = (
  setItems: React.Dispatch<React.SetStateAction<ShopItem[]>>
) => {
  const { t } = useTranslation();
  const [isCreatingItem, setIsCreatingItem] = React.useState(false);
  const [itemValidationError, setItemValidationError] = React.useState('');
  const [newItem, setNewItem] = React.useState<Omit<ShopItem, 'id'>>({
    name: '',
    price: 100,
    type: 'avatar',
    imageUrl: ''
  });
  
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [isDraggingImage, setIsDraggingImage] = React.useState(false);

  const validateItem = (item: Omit<ShopItem, 'id'>) => {
    if (!item.name.trim()) return t('shop.error_name_empty');
    if (item.name.length > 30) return t('shop.error_name_long');
    if (item.price < 0) return t('shop.error_price_negative');
    return '';
  };

  const handleCreateItem = () => {
    const error = validateItem(newItem);
    if (error) {
      setItemValidationError(error);
      return;
    }
    const itemToAdd: ShopItem = {
      ...newItem,
      id: `item-${nanoid(8)}`
    };
    setItems(prev => [...prev, itemToAdd]);
    setIsCreatingItem(false);
    setNewItem({ name: '', price: 100, type: 'avatar', imageUrl: '' });
    setItemValidationError('');
  };

  const handleDeleteItem = (itemId: string) => {
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        setNewItem(prev => ({
          ...prev,
          imageUrl: result
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  return {
    isCreatingItem,
    setIsCreatingItem,
    newItem,
    setNewItem,
    itemValidationError,
    fileInputRef,
    isDraggingImage,
    setIsDraggingImage,
    handleCreateItem,
    handleDeleteItem,
    handleImageFile
  };
};
