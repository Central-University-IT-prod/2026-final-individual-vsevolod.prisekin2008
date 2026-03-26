import React from 'react';
import { ShopHeader } from '@/components/shop/ShopHeader';
import { ShopProfileList } from '@/components/shop/ShopProfileList';
import { ShopItemsGrid } from '@/components/shop/ShopItemsGrid';
import { CreateItemModal } from '@/components/shop/CreateItemModal';
import { useShopLogic } from '@/hooks/useShopLogic';

export const ShopPage: React.FC = () => {
  const {
    profiles,
    selectedProfileId,
    handleSelectProfile,
    devMode,
    handleAddCoins,
    filteredItems,
    selectedProfile,
    handleEquip,
    handleBuy,
    handleDeleteItem,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    setSelectedTypes,
    isCreatingItem,
    setIsCreatingItem,
    handleCreateItem
  } = useShopLogic();

  return (
    <div className="container mx-auto px-6 py-12 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <ShopHeader onCreateItemClick={() => setIsCreatingItem(true)} />
      </div>

      <div className="max-w-6xl mx-auto space-y-8 mt-8">
        {profiles.length === 0 ? (
          <ShopProfileList
            profiles={profiles}
            selectedProfileId={selectedProfileId}
            onSelectProfile={handleSelectProfile}
            devMode={devMode}
            onAddCoins={handleAddCoins}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
            <ShopProfileList
              profiles={profiles}
              selectedProfileId={selectedProfileId}
              onSelectProfile={handleSelectProfile}
              devMode={devMode}
              onAddCoins={handleAddCoins}
            />

            <ShopItemsGrid
              items={filteredItems}
              selectedProfile={selectedProfile}
              onEquip={handleEquip}
              onBuy={handleBuy}
              onDelete={handleDeleteItem}
              devMode={devMode}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedTypes={selectedTypes}
              onTypeChange={setSelectedTypes}
            />
          </div>
        )}
      </div>

      <CreateItemModal
        isOpen={isCreatingItem}
        onClose={() => setIsCreatingItem(false)}
        onCreate={handleCreateItem}
      />
    </div>
  );
};
