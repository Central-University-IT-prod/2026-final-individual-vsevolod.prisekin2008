import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import type { ShopItem } from '@/types/game';
import { useCreateItemForm } from '@/hooks/shop/useCreateItemForm';
import { ItemImageUpload } from './create/ItemImageUpload';
import { ItemDetailsForm } from './create/ItemDetailsForm';

interface CreateItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (item: ShopItem) => void;
}

export const CreateItemModal: React.FC<CreateItemModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  const {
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
  } = useCreateItemForm({ isOpen, onClose, onCreate });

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
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black uppercase tracking-tighter">{t('shop.new_item_title')}</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="rounded-2xl hover:bg-slate-500/10"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>

              {itemValidationError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest animate-in fade-in slide-in-from-top-1">
                  {itemValidationError}
                </div>
              )}

              <div className="space-y-4">
                <ItemImageUpload
                  imageUrl={newItem.imageUrl}
                  isDraggingImage={isDraggingImage}
                  setIsDraggingImage={setIsDraggingImage}
                  handleImageFile={handleImageFile}
                  fileInputRef={fileInputRef}
                />
                
                <ItemDetailsForm
                  newItem={newItem}
                  setNewItem={setNewItem}
                  itemValidationError={itemValidationError}
                  validateItem={validateItem}
                  setItemValidationError={setItemValidationError}
                />
              </div>

              <Button 
                className={cn(
                  "w-full h-14 text-lg font-black uppercase tracking-widest border-b-4 active:border-b-0 active:translate-y-1 transition-all",
                  isDark
                    ? "bg-blue-600 border-blue-800 hover:bg-blue-500 text-white"
                    : "bg-blue-500 border-blue-700 hover:bg-blue-400 text-white"
                )}
                onClick={handleCreate}
                disabled={!newItem.name.trim()}
              >
                {t('common.create')}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
