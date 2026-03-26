import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTranslation } from '@/hooks/useTranslation';

interface ShopCreateItemHeaderProps {
  onClose: () => void;
}

export const ShopCreateItemHeader: React.FC<ShopCreateItemHeaderProps> = ({ onClose }) => {
  const { t } = useTranslation();
  return (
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
  );
};
