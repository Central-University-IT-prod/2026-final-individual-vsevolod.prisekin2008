import { useTranslation } from '@/hooks/useTranslation';
import type { GameData, Category } from '@/types/game';

export const useCategoryActions = (setEditorData: React.Dispatch<React.SetStateAction<GameData>>) => {
  const { t } = useTranslation();

  const handleEditorCategoryTitleChange = (index: number, value: string) => {
    setEditorData(prev => {
      const categories = [...prev.categoriesPool];
      categories[index] = { ...categories[index], title: value };
      return { ...prev, categoriesPool: categories };
    });
  };

  const handleAddCategory = () => {
    setEditorData(prev => {
      const idBase = `custom-cat-${Date.now()}-${prev.categoriesPool.length}`;
      const newCategory: Category = {
        id: idBase,
        title: t('game.editor_new_category'),
        questions: [],
      };
      return { ...prev, categoriesPool: [...prev.categoriesPool, newCategory] };
    });
  };

  const handleRemoveCategory = (index: number) => {
    setEditorData(prev => {
      const categories = prev.categoriesPool.filter((_, i) => i !== index);
      return { ...prev, categoriesPool: categories };
    });
  };

  return {
    handleEditorCategoryTitleChange,
    handleAddCategory,
    handleRemoveCategory
  };
};
