import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { nanoid } from 'nanoid';
import type { ShopItem } from '@/types/game';

interface UseCreateItemFormProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (item: ShopItem) => void;
}

export const useCreateItemForm = ({ isOpen, onClose, onCreate }: UseCreateItemFormProps) => {
  const { t } = useTranslation();
  const [itemValidationError, setItemValidationError] = useState('');
  const [newItem, setNewItem] = useState<{
    name: string;
    price: number;
    type: 'avatar' | 'accessory' | 'frame' | 'background';
    imageUrl: string;
  }>({
    name: '',
    price: 100,
    type: 'avatar',
    imageUrl: ''
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDraggingImage, setIsDraggingImage] = useState(false);

  // Reset form when opening
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        setNewItem({ name: '', price: 100, type: 'avatar', imageUrl: '' });
        setItemValidationError('');
      }, 0);
    }
  }, [isOpen]);

  const validateItem = useCallback((item: typeof newItem) => {
    if (!item.name.trim()) return t('shop.error_name_empty');
    if (item.name.length > 30) return t('shop.error_name_long');
    if (item.price < 0) return t('shop.error_price_negative');
    return '';
  }, [t]);

  const handleCreate = useCallback(() => {
    const error = validateItem(newItem);
    if (error) {
      setItemValidationError(error);
      return;
    }
    const itemToAdd: ShopItem = {
      ...newItem,
      id: `item-${nanoid(8)}`
    };
    onCreate(itemToAdd);
    onClose();
  }, [newItem, validateItem, onCreate, onClose]);

  const handleImageFile = useCallback((file: File) => {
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
  }, []);

  return {
    newItem,
    setNewItem,
    itemValidationError,
    setItemValidationError,
    fileInputRef,
    isDraggingImage,
    setIsDraggingImage,
    validateItem,
    handleCreate,
    handleImageFile
  };
};
