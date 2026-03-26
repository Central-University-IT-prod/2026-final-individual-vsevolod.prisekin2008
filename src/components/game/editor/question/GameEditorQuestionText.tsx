import React from 'react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';

interface GameEditorQuestionTextProps {
  question: Question;
  catIndex: number;
  qIndex: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onChange: (catIndex: number, qIndex: number, field: 'text', value: string) => void;
}

export const GameEditorQuestionText: React.FC<GameEditorQuestionTextProps> = ({
  question,
  catIndex,
  qIndex,
  theme,
  t,
  onChange,
}) => {
  return (
    <textarea
      value={question.text}
      onChange={(e) => onChange(catIndex, qIndex, 'text', e.target.value)}
      data-testid="question-text-input"
      aria-label={t('game.editor_question_placeholder') || "Текст вопроса"}
      placeholder={t('game.editor_question_placeholder') || "Текст вопроса"}
      rows={4}
      className={cn(
        "w-full px-4 py-3 rounded-xl border-2 text-sm outline-none focus:ring-2 transition-all resize-none",
        theme === 'light' 
          ? "bg-white border-slate-200 text-slate-900 focus:border-blue-500 placeholder:text-slate-400" 
          : "bg-slate-900 border-slate-700 text-white focus:border-blue-500 placeholder:text-slate-600"
      )}
    />
  );
};
