import React from 'react';
import { useSearchParams } from 'react-router-dom';
import type { UserProfile, ShopItem } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

export const useShopSelection = (
  profiles: UserProfile[],
  items: ShopItem[]
) => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedProfileId, setSelectedProfileId] = React.useState<string | null>(
    profiles.length > 0 ? profiles[0].id : null
  );

  const [searchQuery, setSearchQuery] = React.useState(searchParams.get('search') || '');
  const [selectedTypes, setSelectedTypes] = React.useState<string[]>(
    searchParams.get('filters')?.split(',').filter(f => f) || ['avatar', 'accessory', 'frame', 'background']
  );

  // Sync URL on search or filter change
  React.useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedTypes.length < 4) { // If not all types are selected
      params.set('filters', selectedTypes.join(','));
    }
    setSearchParams(params, { replace: true });
  }, [searchQuery, selectedTypes, setSearchParams]);

  const selectedProfile = profiles.find(p => p.id === selectedProfileId) || null;

  const filteredItems = items.filter(item => {
    const matchesSearch = t(item.name).toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedTypes.includes(item.type);
    return matchesSearch && matchesType;
  });

  const handleSelectProfile = (id: string) => {
    setSelectedProfileId(id);
  };

  return {
    selectedProfileId,
    selectedProfile,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    setSelectedTypes,
    filteredItems,
    handleSelectProfile
  };
};
