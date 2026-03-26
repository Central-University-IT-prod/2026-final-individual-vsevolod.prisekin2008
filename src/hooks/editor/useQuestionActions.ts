import { useTranslation } from '@/hooks/useTranslation';
import type { GameData, Question } from '@/types/game';

export const useQuestionActions = (setEditorData: React.Dispatch<React.SetStateAction<GameData>>) => {
  const { t } = useTranslation();

  const handleEditorQuestionChange = (
    catIndex: number,
    qIndex: number,
    field: 'text' | 'answer' | 'value' | 'type' | 'mediaUrl' | 'mediaType',
    value: string
  ) => {
    setEditorData(prev => {
      const categories = [...prev.categoriesPool];
      const category = categories[catIndex];
      const questions = [...category.questions];
      const question = { ...questions[qIndex] };
      
      if (field === 'value') {
        const parsed = parseInt(value, 10);
        question.value = Number.isNaN(parsed) ? 0 : parsed;
      } else if (field === 'type') {
        if (value === 'normal' || value === 'auction' || value === 'cat-in-a-bag') {
          question.type = value as Question['type'];
        }
      } else if (field === 'mediaType') {
        if (value === 'image' || value === 'video' || value === 'audio') {
          question.mediaType = value as Question['mediaType'];
        } else {
          delete question.mediaType;
        }
      } else if (field === 'text' || field === 'answer' || field === 'mediaUrl') {
        question[field] = value;
      }
      
      questions[qIndex] = question;
      categories[catIndex] = { ...category, questions };
      return { ...prev, categoriesPool: categories };
    });
  };

  const handleAddQuestion = (catIndex: number) => {
    setEditorData(prev => {
      const categories = [...prev.categoriesPool];
      const category = categories[catIndex];
      const idBase = `custom-q-${Date.now()}-${catIndex}-${category.questions.length}`;
      const newQuestion: Question = {
        id: idBase,
        text: t('game.editor_new_question'),
        answer: '',
        value: 100,
        type: 'normal',
        isAnswered: false,
        acceptedAnswers: [],
      };
      categories[catIndex] = { ...category, questions: [...category.questions, newQuestion] };
      return { ...prev, categoriesPool: categories };
    });
  };

  const handleEditorUpdateAcceptedAnswers = (catIndex: number, qIndex: number, answers: string[]) => {
    setEditorData(prev => {
      const categories = [...prev.categoriesPool];
      const category = categories[catIndex];
      const questions = [...category.questions];
      const question = { ...questions[qIndex] };
      question.acceptedAnswers = answers.length > 0 ? answers : undefined;
      questions[qIndex] = question;
      categories[catIndex] = { ...category, questions };
      return { ...prev, categoriesPool: categories };
    });
  };

  const handleRemoveQuestion = (catIndex: number, qIndex: number) => {
    setEditorData(prev => {
      const categories = [...prev.categoriesPool];
      const category = categories[catIndex];
      const questions = category.questions.filter((_, i) => i !== qIndex);
      categories[catIndex] = { ...category, questions };
      return { ...prev, categoriesPool: categories };
    });
  };

  const handleFileSelect = (
    e: React.DragEvent<HTMLDivElement> | React.ChangeEvent<HTMLInputElement>,
    catIndex: number, 
    qIndex: number
  ) => {
    let file: File | null = null;
    
    if ('dataTransfer' in e) {
      e.preventDefault();
      e.stopPropagation();
      file = e.dataTransfer.files[0];
    } else {
      file = e.target.files?.[0] || null;
    }
    
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          handleEditorQuestionChange(catIndex, qIndex, 'mediaType', 'image');
          handleEditorQuestionChange(catIndex, qIndex, 'mediaUrl', event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return {
    handleEditorQuestionChange,
    handleAddQuestion,
    handleEditorUpdateAcceptedAnswers,
    handleRemoveQuestion,
    handleFileSelect
  };
};
