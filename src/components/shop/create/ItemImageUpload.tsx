import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';

interface ItemImageUploadProps {
  imageUrl: string;
  isDraggingImage: boolean;
  setIsDraggingImage: (isDragging: boolean) => void;
  handleImageFile: (file: File) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}

export const ItemImageUpload: React.FC<ItemImageUploadProps> = ({
  imageUrl,
  isDraggingImage,
  setIsDraggingImage,
  handleImageFile,
  fileInputRef
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  return (
    <>
      <div
        className={cn(
          "w-full rounded-2xl border-2 border-dashed px-4 py-6 text-center flex flex-col items-center justify-center cursor-pointer transition-colors",
          isDraggingImage
            ? "border-blue-500 bg-blue-500/5"
            : isDark
              ? "border-slate-700 bg-slate-900/40"
              : "border-slate-200 bg-slate-50"
        )}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDraggingImage(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDraggingImage(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDraggingImage(false);
          const file = e.dataTransfer.files && e.dataTransfer.files[0];
          if (file) {
            handleImageFile(file);
          }
        }}
        onClick={() => {
          fileInputRef.current?.click();
        }}
      >
        <div className="text-xs font-black uppercase opacity-60">
          {t('shop.drag_photo')}
        </div>
        <div className="text-[11px] opacity-50 mt-1">
          {t('shop.click_to_upload')}
        </div>
        {imageUrl && (
          <div className="mt-4 w-20 h-20 rounded-xl overflow-hidden border-2 border-slate-500/30">
            <img
              src={imageUrl}
              alt={t('shop.preview')}
              className="w-full h-full object-contain"
            />
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files && e.target.files[0];
          if (file) {
            handleImageFile(file);
          }
        }}
      />
    </>
  );
};
