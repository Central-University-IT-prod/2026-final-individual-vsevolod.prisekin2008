import React from 'react';
import { cn } from '@/utils/cn';
import type { Category } from '@/types/game';
import { GameEditorQuestion } from './GameEditorQuestion';
import { useSound } from '@/hooks/useSound';

interface GameEditorCategoryProps {
  category: Category;
  index: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onTitleChange: (index: number, value: string) => void;
  onRemove: (index: number) => void;
  onQuestionChange: (catIndex: number, qIndex: number, field: 'text' | 'answer' | 'value' | 'type' | 'mediaUrl' | 'mediaType', value: string) => void;
  onAddQuestion: (catIndex: number) => void;
  onRemoveQuestion: (catIndex: number, qIndex: number) => void;
  onUpdateAcceptedAnswers: (catIndex: number, qIndex: number, value: string) => void;
}

export const GameEditorCategory: React.FC<GameEditorCategoryProps> = ({
  category,
  index,
  theme,
  t,
  onTitleChange,
  onRemove,
  onQuestionChange,
  onAddQuestion,
  onRemoveQuestion,
  onUpdateAcceptedAnswers,
}) => {
  const { playSound } = useSound();
  return (
    <div className={cn(
      "rounded-2xl border p-4 space-y-3",
      theme === 'light'
        ? "bg-slate-50/60 border-slate-200"
        : "bg-slate-900/60 border-slate-800"
    )}>
      <div className="flex items-center gap-2">
        <div className="p-3 bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center min-w-[48px]">
          <span className="font-black text-lg">#{index + 1}</span>
        </div>
        
        <input
          value={category.title}
          onChange={(e) => onTitleChange(index, e.target.value)}
          data-testid="category-title-input"
          className={cn(
            "flex-1 px-3 py-2 rounded-xl text-sm font-semibold outline-none border transition-all",
            theme === 'light'
              ? "bg-white border-slate-200 focus:border-blue-500"
              : "bg-slate-950 border-slate-700 focus:border-yellow-400"
          )}
          placeholder={t('game.category_name') || "Название категории"}
        />
        <button
          type="button"
          onClick={() => {
            playSound('click2');
            onRemove(index);
          }}
          data-testid="delete-category-btn"
          className={cn(
            "px-4 h-10 rounded-xl font-bold uppercase tracking-wider border-b-4 transition-all active:border-b-0 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:border-b-0 disabled:translate-y-1 text-xs",
            theme === 'light'
              ? "bg-red-500 text-white border-red-700 hover:bg-red-600"
              : "bg-red-600 text-white border-red-800 hover:bg-red-700"
          )}
        >
          {t('common.delete') || "Удалить"}
        </button>
      </div>

      <div className="space-y-3">
        {category.questions.map((q, qIndex) => (
          <GameEditorQuestion
            key={q.id}
            question={q}
            catIndex={index}
            qIndex={qIndex}
            theme={theme}
            t={t}
            onChange={onQuestionChange}
            onRemove={onRemoveQuestion}
            onUpdateAcceptedAnswers={onUpdateAcceptedAnswers}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          playSound('click2');
          onAddQuestion(index);
        }}
        data-testid="add-question-btn"
        className={cn(
          "mt-2 inline-flex items-center justify-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
          theme === 'light'
            ? "border-blue-200 text-blue-600 hover:bg-blue-50"
            : "border-blue-900/50 text-blue-400 hover:bg-blue-900/30"
        )}
      >
        {t('game.editor_add_question') || "Добавить вопрос"}
      </button>
    </div>
  );
};
