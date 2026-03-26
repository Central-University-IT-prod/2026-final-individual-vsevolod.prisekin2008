import { useTranslation } from '@/hooks/useTranslation';
import type { GameData } from '@/types/game';

export const useEditorSave = (editorData: GameData, onSave: (data: GameData) => void) => {
  const { t } = useTranslation();

  const handleSaveEditor = () => {
    if (!Array.isArray(editorData.categoriesPool) || editorData.categoriesPool.length === 0) {
      alert(t('game.editor_need_category'));
      return;
    }
    onSave(editorData);
  };

  return { handleSaveEditor };
};
