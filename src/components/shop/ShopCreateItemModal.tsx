import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { useTranslation } from '@/hooks/useTranslation';
import type { ShopItem } from '@/types/game';
import { ShopCreateItemHeader } from './ShopCreateItemHeader';
import { ShopCreateItemImageUpload } from './ShopCreateItemImageUpload';
import { ShopCreateItemForm } from './ShopCreateItemForm';

interface ShopCreateItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  itemValidationError: string;
  isDraggingImage: boolean;
  setIsDraggingImage: (isDragging: boolean) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  newItem: Omit<ShopItem, 'id'>;
  setNewItem: (item: Omit<ShopItem, 'id'>) => void;
  handleImageFile: (file: File) => void;
  handleCreateItem: () => void;
}

export const ShopCreateItemModal: React.FC<ShopCreateItemModalProps> = ({
  isOpen,
  onClose,
  isDark,
  itemValidationError,
  isDraggingImage,
  setIsDraggingImage,
  fileInputRef,
  newItem,
  setNewItem,
  handleImageFile,
  handleCreateItem,
}) => {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "relative w-full max-w-md rounded-[2.5rem] border-4 border-b-[8px] shadow-2xl overflow-hidden flex flex-col",
              isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"
            )}
          >
            <div className="p-8 space-y-6">
              <ShopCreateItemHeader onClose={onClose} />

              {itemValidationError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest animate-in fade-in slide-in-from-top-1">
                  {itemValidationError}
                </div>
              )}

              <div className="space-y-4">
                <ShopCreateItemImageUpload
                  isDark={isDark}
                  isDraggingImage={isDraggingImage}
                  setIsDraggingImage={setIsDraggingImage}
                  fileInputRef={fileInputRef}
                  imageUrl={newItem.imageUrl || ''}
                  handleImageFile={handleImageFile}
                />
                
                <ShopCreateItemForm
                  isDark={isDark}
                  newItem={newItem}
                  setNewItem={setNewItem}
                />
              </div>

              <div className="pt-2">
                <Button
                  onClick={handleCreateItem}
                  className="w-full h-12 rounded-xl text-lg font-black uppercase tracking-wide bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                >
                  {t('shop.create_btn')}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
