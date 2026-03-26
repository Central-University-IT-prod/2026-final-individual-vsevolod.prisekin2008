import { useTranslation } from '@/hooks/useTranslation';
import type { GameData } from '@/types/game';
import { useEditorState } from './editor/useEditorState';
import { useCategoryActions } from './editor/useCategoryActions';
import { useQuestionActions } from './editor/useQuestionActions';
import { useEditorSave } from './editor/useEditorSave';

export const useGameEditorLogic = (initialData: GameData, onSave: (data: GameData) => void) => {
  const { t } = useTranslation();
  
  const { 
    editorData, 
    setEditorData, 
    searchQuery, 
    setSearchQuery, 
    filteredCategories 
  } = useEditorState(initialData);

  const {
    handleEditorCategoryTitleChange,
    handleAddCategory,
    handleRemoveCategory
  } = useCategoryActions(setEditorData);

  const {
    handleEditorQuestionChange,
    handleAddQuestion,
    handleEditorUpdateAcceptedAnswers,
    handleRemoveQuestion,
    handleFileSelect
  } = useQuestionActions(setEditorData);

  const { handleSaveEditor } = useEditorSave(editorData, onSave);

  return {
    t,
    editorData,
    searchQuery,
    setSearchQuery,
    filteredCategories,
    handleEditorCategoryTitleChange,
    handleEditorQuestionChange,
    handleAddCategory,
    handleAddQuestion,
    handleEditorUpdateAcceptedAnswers,
    handleRemoveQuestion,
    handleRemoveCategory,
    handleSaveEditor,
    handleFileSelect
  };
};
