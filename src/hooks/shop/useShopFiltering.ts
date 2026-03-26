import React from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ShopItem } from '@/types/game';

export const useShopFiltering = (items: ShopItem[], t: (key: string) => string) => {
  const [searchParams, setSearchParams] = useSearchParams();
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

  const filteredItems = React.useMemo(() => items.filter(item => {
    const matchesSearch = t(item.name).toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedTypes.includes(item.type);
    return matchesSearch && matchesType;
  }), [items, searchQuery, selectedTypes, t]);

  return {
    searchQuery,
    setSearchQuery,
    selectedTypes,
    setSelectedTypes,
    filteredItems
  };
};
