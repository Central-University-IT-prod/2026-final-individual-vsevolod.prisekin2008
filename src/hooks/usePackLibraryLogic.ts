import { useState } from 'react';
import { useAtom } from 'jotai';
import { savedPacksAtom, gameDataAtom } from '@/store/game';
import { themeAtom } from '@/store/ui';
import { useTranslation } from '@/hooks/useTranslation';
import type { GamePack, GameData } from '@/types/game';

export const usePackLibraryLogic = (onClose: () => void, onLoadPack: (data: GameData) => void) => {
  const { t } = useTranslation();
  const [theme] = useAtom(themeAtom);
  const [savedPacks, setSavedPacks] = useAtom(savedPacksAtom);
  const [gameData] = useAtom(gameDataAtom);
  const [newPackName, setNewPackName] = useState('');

  const handleDeletePack = (id: string) => {
    if (confirm(t('library.confirm_delete'))) {
      setSavedPacks(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleExportPack = (pack: GamePack) => {
    const dataStr = JSON.stringify(pack.data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pack.name}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveCurrentAsPack = () => {
    if (!newPackName.trim()) return;

    const newPack: GamePack = {
      id: `pack-${Date.now()}`,
      name: newPackName,
      date: new Date().toISOString(),
      data: gameData,
      isBuiltIn: false,
    };

    setSavedPacks(prev => [...prev, newPack]);
    setNewPackName('');
  };

  const handleLoadPack = (packData: GameData) => {
    onLoadPack(packData);
    onClose();
  };

  return {
    t,
    theme,
    savedPacks,
    newPackName,
    setNewPackName,
    handleDeletePack,
    handleExportPack,
    handleSaveCurrentAsPack,
    handleLoadPack,
  };
};
