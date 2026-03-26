import React from 'react';
import { Trash2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface GameEditorQuestionHeaderProps {
  question: Question;
  catIndex: number;
  qIndex: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onChange: (catIndex: number, qIndex: number, field: 'value' | 'type', value: string) => void;
  onRemove: (catIndex: number, qIndex: number) => void;
}

export const GameEditorQuestionHeader: React.FC<GameEditorQuestionHeaderProps> = ({
  question,
  catIndex,
  qIndex,
  theme,
  t,
  onChange,
  onRemove,
}) => {
  const { playSound } = useSound();
  return (
    <div className="flex items-center gap-4 mb-4">
      <div className={cn(
        "text-xs font-black uppercase tracking-wider px-3 py-1 rounded-lg",
        theme === 'light' ? "bg-slate-200 text-slate-500" : "bg-slate-800 text-slate-400"
      )}>
        {t('game.question') || "Вопрос"} {qIndex + 1}
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-40">{t('game.value') || "Очки"}</span>
        <input
          type="number"
          value={question.value}
          onChange={(e) => onChange(catIndex, qIndex, 'value', e.target.value)}
          aria-label={t('game.value') || "Очки"}
          className={cn(
            "w-20 px-2 py-1 rounded-lg border-2 text-sm font-bold outline-none focus:border-blue-500 transition-all text-center",
            theme === 'light' ? "bg-white border-slate-200" : "bg-slate-950 border-slate-700"
          )}
        />
      </div>

      <select
        value={question.type || 'normal'}
        onChange={(e) => onChange(catIndex, qIndex, 'type', e.target.value)}
        data-testid="question-type-select"
        aria-label={t('game.question_type') || "Тип вопроса"}
        className={cn(
          "px-3 py-1 rounded-lg border-2 text-xs font-bold outline-none focus:border-blue-500 transition-all uppercase tracking-wider",
          theme === 'light' ? "bg-white border-slate-200" : "bg-slate-950 border-slate-700"
        )}
      >
        <option value="normal">{t('game.type_normal') || "Обычный"}</option>
        <option value="auction">{t('game.type_auction') || "Аукцион"}</option>
        <option value="cat-in-a-bag">{t('game.type_cat_bag') || "Кот в мешке"}</option>
      </select>

      <div className="flex-1" />

      <button
        onClick={() => {
          playSound('click2');
          onRemove(catIndex, qIndex);
        }}
        data-testid="delete-question-btn"
        className={cn(
          "p-2 rounded-lg transition-colors opacity-60 hover:opacity-100 text-red-500 hover:bg-red-50",
          theme !== 'light' && "hover:bg-red-900/20"
        )}
        title={t('game.delete_question') || "Удалить"}
        aria-label={t('game.delete_question') || "Удалить"}
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};
