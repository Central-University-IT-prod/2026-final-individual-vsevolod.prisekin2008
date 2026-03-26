import { useState, useCallback, useEffect } from 'react';
import type { FinalQuestion, Player } from '@/types/game';

export const useFinalRoundElimination = (
  initialCategories: FinalQuestion[],
  finalPlayers: Player[],
  setActivePlayerIndex: React.Dispatch<React.SetStateAction<number>>,
  onEliminationComplete: (selected: FinalQuestion) => void
) => {
  const [categories, setCategories] = useState<FinalQuestion[]>(initialCategories);
  const [selectedQuestion, setSelectedQuestion] = useState<FinalQuestion | null>(null);

  // Auto-select if started with only 1 category
  useEffect(() => {
    if (initialCategories.length === 1 && !selectedQuestion) {
      const question = initialCategories[0];
      setTimeout(() => {
        setSelectedQuestion(question);
        onEliminationComplete(question);
      }, 0);
    }
  }, [initialCategories, selectedQuestion, onEliminationComplete]);

  const handleEliminate = useCallback((index: number) => {
    if (categories.length > 1) {
      const newCategories = categories.filter((_, i) => i !== index);
      setCategories(newCategories);
      
      if (newCategories.length === 1) {
        setSelectedQuestion(newCategories[0]);
        onEliminationComplete(newCategories[0]);
      } else {
        // Pass turn to next player for elimination
        setActivePlayerIndex(prev => (prev + 1) % finalPlayers.length);
      }
    }
  }, [categories, finalPlayers.length, onEliminationComplete, setActivePlayerIndex]);

  return {
    categories,
    selectedQuestion,
    handleEliminate
  };
};
