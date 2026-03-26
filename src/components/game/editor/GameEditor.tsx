import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { GameData } from '@/types/game';
import { useGameEditorLogic } from '@/hooks/useGameEditorLogic';
import { GameEditorHeader } from './GameEditorHeader';
import { GameEditorCategory } from './GameEditorCategory';
import { useSound } from '@/hooks/useSound';

interface GameEditorProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: GameData | null;
  onSave: (data: GameData) => void;
  theme: 'light' | 'dark';
}

export const GameEditor: React.FC<GameEditorProps> = ({
  isOpen,
  onClose,
  initialData,
  onSave,
  theme
}) => {
  // Use a stable initialData object if null is passed, though it shouldn't be if isOpen is true
  const safeInitialData = initialData || { categoriesPool: [], finalPool: [] } as unknown as GameData;
  
  const {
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
  } = useGameEditorLogic(safeInitialData, onSave);

  const { playSound } = useSound();

  // Wrapper to handle string -> string[] conversion for accepted answers
  const onUpdateAcceptedAnswersWrapper = (catIndex: number, qIndex: number, value: string) => {
    const answers = value.split(/[;\n]/).map(s => s.trim()).filter(Boolean);
    handleEditorUpdateAcceptedAnswers(catIndex, qIndex, answers);
  };

  return (
    <AnimatePresence>
      {isOpen && editorData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "w-full max-w-6xl h-[90vh] flex flex-col rounded-2xl border-2 shadow-2xl overflow-hidden",
              theme === 'light' ? "bg-white border-slate-200" : "bg-slate-900 border-slate-700"
            )}
          >
            <GameEditorHeader
              t={t}
              theme={theme}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSave={handleSaveEditor}
              onClose={onClose}
            />

            <div className={cn(
              "flex-1 overflow-y-auto p-6 space-y-8",
              theme === 'light' ? "bg-slate-100" : "bg-slate-950"
            )}>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => {
                  // Find the original index in the full pool to update state correctly
                  const originalCatIndex = editorData.categoriesPool.findIndex(c => c.id === category.id);
                  
                  if (originalCatIndex === -1) return null;

                  return (
                    <GameEditorCategory
                      key={category.id}
                      category={category}
                      index={originalCatIndex}
                      theme={theme}
                      t={t}
                      onTitleChange={handleEditorCategoryTitleChange}
                      onRemove={handleRemoveCategory}
                      onQuestionChange={handleEditorQuestionChange}
                      onAddQuestion={handleAddQuestion}
                      onRemoveQuestion={handleRemoveQuestion}
                      onUpdateAcceptedAnswers={onUpdateAcceptedAnswersWrapper}
                    />
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center py-20 opacity-50">
                  <div className="text-xl font-bold">{t('game.editor_no_results') || "Ничего не найдено"}</div>
                </div>
              )}

              {!searchQuery && (
                <button
                  onClick={() => {
                    playSound('click2');
                    handleAddCategory();
                  }}
                  data-testid="add-category-btn"
                  className={cn(
                    "w-full py-6 rounded-xl border-2 border-dashed transition-all flex items-center justify-center gap-3 group",
                    theme === 'light'
                      ? "border-slate-300 hover:border-blue-500 hover:bg-blue-50 text-slate-400 hover:text-blue-600"
                      : "border-slate-700 hover:border-blue-500 hover:bg-blue-900/10 text-slate-500 hover:text-blue-400"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-full transition-colors",
                    theme === 'light' ? "bg-slate-100 group-hover:bg-blue-200" : "bg-slate-800 group-hover:bg-blue-900"
                  )}>
                    <Plus size={24} />
                  </div>
                  <span className="font-bold uppercase tracking-wider">{t('game.editor_add_category') || "Добавить категорию"}</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
