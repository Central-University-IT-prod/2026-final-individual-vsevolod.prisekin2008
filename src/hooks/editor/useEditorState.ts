import { useState, useMemo } from 'react';
import type { GameData } from '@/types/game';

export const useEditorState = (initialData: GameData) => {
  const [editorData, setEditorData] = useState<GameData>(() => JSON.parse(JSON.stringify(initialData)));
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return editorData.categoriesPool;

    const lowerQuery = searchQuery.toLowerCase();
    
    return editorData.categoriesPool.map(category => {
      // Check if category title matches
      const categoryMatches = category.title.toLowerCase().includes(lowerQuery);

      // Filter questions
      const matchingQuestions = category.questions.filter(q => 
        q.text.toLowerCase().includes(lowerQuery) || 
        q.answer.toLowerCase().includes(lowerQuery) ||
        (q.acceptedAnswers && q.acceptedAnswers.some(a => a.toLowerCase().includes(lowerQuery)))
      );

      // If category matches, return it with all questions
      if (categoryMatches) {
        return category;
      }

      // If category doesn't match but has matching questions, return category with ONLY matching questions
      if (matchingQuestions.length > 0) {
        return {
          ...category,
          questions: matchingQuestions
        };
      }

      return null;
    }).filter(Boolean) as typeof editorData.categoriesPool;
  }, [editorData, searchQuery]);

  return { editorData, setEditorData, searchQuery, setSearchQuery, filteredCategories };
};
