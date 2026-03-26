import React from 'react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';

interface GameEditorQuestionAnswersProps {
  question: Question;
  catIndex: number;
  qIndex: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onChange: (catIndex: number, qIndex: number, field: 'text' | 'answer' | 'value' | 'type' | 'mediaUrl' | 'mediaType', value: string) => void;
  onUpdateAcceptedAnswers: (catIndex: number, qIndex: number, answers: string[]) => void;
}

export const GameEditorQuestionAnswers: React.FC<GameEditorQuestionAnswersProps> = ({
  question,
  catIndex,
  qIndex,
  theme,
  t,
  onChange,
  onUpdateAcceptedAnswers,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className={cn("block text-xs font-bold uppercase mb-2 ml-1", theme === 'light' ? "text-slate-400" : "text-slate-500")}>
          {t('game.editor_correct_answer')}
        </label>
        <textarea
          value={question.answer}
          onChange={(e) => onChange(catIndex, qIndex, 'answer', e.target.value)}
          placeholder={t('game.editor_answer_placeholder')}
          className={cn(
            "w-full h-24 p-4 rounded-xl border-2 text-sm font-bold outline-none resize-none transition-all",
            theme === 'light' 
              ? "bg-emerald-50 border-emerald-100 text-emerald-800 placeholder:text-emerald-800/30 focus:border-emerald-500 focus:bg-white" 
              : "bg-emerald-900/10 border-emerald-900/30 text-emerald-400 placeholder:text-emerald-400/30 focus:border-emerald-500 focus:bg-emerald-900/20"
          )}
        />
      </div>

      <div>
        <label className={cn("block text-xs font-bold uppercase mb-2 ml-1", theme === 'light' ? "text-slate-400" : "text-slate-500")}>
          {t('game.editor_accepted_answers')}
        </label>
        <textarea
          value={question.acceptedAnswers?.join('\n') || ''}
          onChange={(e) => onUpdateAcceptedAnswers(catIndex, qIndex, e.target.value.split('\n'))}
          placeholder={t('game.editor_accepted_answers_placeholder')}
          className={cn(
            "w-full h-24 p-4 rounded-xl border-2 text-xs font-mono outline-none resize-none transition-all",
            theme === 'light' 
              ? "bg-slate-50 border-slate-200 text-slate-600 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white" 
              : "bg-slate-900/50 border-slate-700 text-slate-400 placeholder:text-slate-600 focus:border-blue-500 focus:bg-slate-900"
          )}
        />
      </div>
    </div>
  );
};
