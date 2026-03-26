import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { ShopItemCard } from './ShopItemCard';
import { ShopFilters } from './ShopFilters';
import { useTranslation } from '@/hooks/useTranslation';
import { Search } from 'lucide-react';
import type { ShopItem, UserProfile } from '@/types/game';

interface ShopItemsGridProps {
  items: ShopItem[];
  selectedProfile: UserProfile | null;
  onEquip: (itemId: string) => void;
  onBuy: (itemId: string) => void;
  onDelete: (itemId: string) => void;
  devMode: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedTypes: string[];
  onTypeChange: (types: string[]) => void;
}

export const ShopItemsGrid: React.FC<ShopItemsGridProps> = ({
  items,
  selectedProfile,
  onEquip,
  onBuy,
  onDelete,
  devMode,
  searchQuery,
  onSearchChange,
  selectedTypes,
  onTypeChange,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  const getItemStatus = (itemId: string) => {
    if (!selectedProfile) return 'locked';
    if (!selectedProfile.unlockedItems.includes(itemId)) return 'available';
    if (
      selectedProfile.equippedItems.avatar === itemId ||
      selectedProfile.equippedItems.accessory === itemId ||
      selectedProfile.equippedItems.frame === itemId ||
      selectedProfile.equippedItems.background === itemId
    ) {
      return 'equipped';
    }
    return 'owned';
  };

  return (
    <Card className={cn(
      "h-full flex flex-col border-2 border-b-4",
      isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-100"
    )}>
      <CardHeader className="shrink-0 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <CardTitle className="flex items-center gap-2">
            {t('shop.items_title')}
          </CardTitle>
        </div>

        <ShopFilters
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          selectedTypes={selectedTypes}
          onTypeChange={onTypeChange}
        />
      </CardHeader>
      <CardContent className="overflow-y-auto custom-scrollbar pr-2 max-h-[calc(100vh-280px)]">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <Search className="w-12 h-12 mb-4" />
            <p className="text-xl font-black uppercase tracking-widest">{t('shop.empty_list')}</p>
            <p className="text-sm">{t('shop.empty_description')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-4">
            {items.map(item => {
              const status = getItemStatus(item.id);
              return (
                <ShopItemCard
                  key={item.id}
                  item={item}
                  status={status}
                  canBuy={selectedProfile ? selectedProfile.coins >= item.price : false}
                  onBuy={() => onBuy(item.id)}
                  onEquip={() => onEquip(item.id)}
                  onDelete={() => onDelete(item.id)}
                  devMode={devMode}
                />
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
