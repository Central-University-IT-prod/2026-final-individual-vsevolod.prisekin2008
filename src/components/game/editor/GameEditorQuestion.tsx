import React from 'react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';
import { GameEditorQuestionHeader } from './question/GameEditorQuestionHeader';
import { GameEditorMediaArea } from './question/GameEditorMediaArea';
import { GameEditorQuestionText } from './question/GameEditorQuestionText';
import { GameEditorAnswerInputs } from './question/GameEditorAnswerInputs';

interface GameEditorQuestionProps {
  question: Question;
  catIndex: number;
  qIndex: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onChange: (catIndex: number, qIndex: number, field: 'text' | 'answer' | 'value' | 'type' | 'mediaUrl' | 'mediaType', value: string) => void;
  onRemove: (catIndex: number, qIndex: number) => void;
  onUpdateAcceptedAnswers: (catIndex: number, qIndex: number, value: string) => void;
}

export const GameEditorQuestion: React.FC<GameEditorQuestionProps> = ({
  question,
  catIndex,
  qIndex,
  theme,
  t,
  onChange,
  onRemove,
  onUpdateAcceptedAnswers,
}) => {
  return (
    <div 
      className={cn(
        "p-4 rounded-2xl border-2 transition-all hover:shadow-md",
        theme === 'light' ? "border-slate-100 bg-slate-50/50" : "border-slate-800 bg-slate-900/50"
      )}
    >
      <GameEditorQuestionHeader
        question={question}
        catIndex={catIndex}
        qIndex={qIndex}
        theme={theme}
        t={t}
        onChange={onChange}
        onRemove={onRemove}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Column: Media & Question Text */}
        <div className="space-y-4">
          <GameEditorMediaArea
            question={question}
            catIndex={catIndex}
            qIndex={qIndex}
            theme={theme}
            t={t}
            onChange={onChange}
          />
          <GameEditorQuestionText
            question={question}
            catIndex={catIndex}
            qIndex={qIndex}
            theme={theme}
            t={t}
            onChange={onChange}
          />
        </div>

        {/* Right Column: Answers */}
        <GameEditorAnswerInputs
          question={question}
          catIndex={catIndex}
          qIndex={qIndex}
          theme={theme}
          t={t}
          onChange={onChange}
          onUpdateAcceptedAnswers={onUpdateAcceptedAnswers}
        />
      </div>
    </div>
  );
};
