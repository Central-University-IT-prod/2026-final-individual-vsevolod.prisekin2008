import React from 'react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';

interface GameEditorAnswerInputsProps {
  question: Question;
  catIndex: number;
  qIndex: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onChange: (catIndex: number, qIndex: number, field: 'answer', value: string) => void;
  onUpdateAcceptedAnswers: (catIndex: number, qIndex: number, value: string) => void;
}

export const GameEditorAnswerInputs: React.FC<GameEditorAnswerInputsProps> = ({
  question,
  catIndex,
  qIndex,
  theme,
  t,
  onChange,
  onUpdateAcceptedAnswers,
}) => {
  return (
    <div className="space-y-3">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-40 mb-1 block">{t('game.correct_answer') || "Правильный ответ"}</span>
        <textarea
          value={question.answer}
          onChange={(e) => onChange(catIndex, qIndex, 'answer', e.target.value)}
          data-testid="answer-input"
          aria-label={t('game.correct_answer') || "Правильный ответ"}
          placeholder={t('game.answer') || "Ответ"}
          rows={2}
          className={cn(
            "w-full px-3 py-2 rounded-xl border-2 bg-transparent text-sm outline-none focus:ring-2 transition-all resize-none font-medium",
            theme === 'light' 
              ? "border-emerald-200 text-emerald-800 bg-emerald-50/50 focus:border-emerald-500" 
              : "border-emerald-900/50 text-emerald-400 bg-emerald-900/10 focus:border-emerald-400"
          )}
        />
      </div>
      
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-40 mb-1 block">{t('game.editor_alt_answers') || "Допустимые ответы"}</span>
        <textarea
          value={Array.isArray(question.acceptedAnswers) ? question.acceptedAnswers.join('; ') : (question.acceptedAnswers || '')}
          onChange={(e) => onUpdateAcceptedAnswers(catIndex, qIndex, e.target.value)}
          aria-label={t('game.editor_alt_answers') || "Допустимые ответы"}
          className={cn(
            "w-full px-3 py-2 rounded-xl border-2 transition-all text-sm outline-none focus:ring-2",
            theme === 'light'
              ? "bg-white border-slate-200 focus:border-blue-500"
              : "bg-slate-900 border-slate-700 focus:border-yellow-400"
          )}
          rows={4}
          placeholder={t('game.accepted_answers_placeholder') || "Допустимые формулировки (через ; или с новой строки)"}
        />
      </div>
    </div>
  );
};
