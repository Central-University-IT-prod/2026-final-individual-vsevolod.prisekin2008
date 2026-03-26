import React from 'react';
import { useAtom, useAtomValue } from 'jotai';
import { 
  gameDataAtom, 
  gameNumberAtom,
  playersAtom
} from '@/store/game';
import type { GameData } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';
import { useGameInitialization } from './useGameInitialization';

export const useGameFileOperations = (
  setShowResults: (show: boolean) => void,
  setShowGameResults: (show: boolean) => void
) => {
  const { t } = useTranslation();
  const [gameData, setGameData] = useAtom(gameDataAtom);
  const gameNumber = useAtomValue(gameNumberAtom);
  const players = useAtomValue(playersAtom);

  const { resetGameState } = useGameInitialization();

  const handleLoadPack = (data: GameData) => {
    setGameData(data);
    resetGameState(data, gameNumber, players, { setShowResults, setShowGameResults });
  };

  const handleExportQuestions = () => {
    const dataStr = JSON.stringify(gameData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'questions-pack.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportQuestionsFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as GameData;

      if (!parsed || !Array.isArray(parsed.categoriesPool) || !Array.isArray(parsed.finalPool)) {
        alert(t('game.pack_error_format'));
        return;
      }

      setGameData(parsed);
      resetGameState(parsed, gameNumber, players, { setShowResults, setShowGameResults });

    } catch {
      alert(t('game.pack_read_error'));
    } finally {
      event.target.value = '';
    }
  };

  const handleSaveEditor = (newData: GameData, setIsEditorOpen: (open: boolean) => void) => {
    setGameData(newData);
    resetGameState(newData, gameNumber, players, { setShowResults, setShowGameResults });
    setIsEditorOpen(false);
  };

  return {
    handleExportQuestions,
    handleImportQuestionsFile,
    handleLoadPack,
    handleSaveEditor
  };
};
