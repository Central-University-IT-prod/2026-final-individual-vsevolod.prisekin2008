import { useEffect, useRef } from 'react';
import type { Question } from '@/types/game';
import type { SoundType } from '@/hooks/useSound';

interface UseCatInBagMechanicsProps {
  question: Question;
  roundIndex: number;
  playSound: (type: SoundType) => void;
  setQuestionValue: (value: number) => void;
  setAnsweringPlayerId: (id: string | null) => void;
  setSpecialState: (state: 'selecting-player' | 'bidding' | 'normal') => void;
  setPlayerTimeLeft: (time: number) => void;
}

export const useCatInBagMechanics = ({
  question,
  roundIndex,
  playSound,
  setQuestionValue,
  setAnsweringPlayerId,
  setSpecialState,
  setPlayerTimeLeft,
}: UseCatInBagMechanicsProps) => {
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    if (question.type === 'cat-in-a-bag') {
      // Per spec: 100/500 in round 1, 200/1000 in round 2
      const isFirstRound = roundIndex === 0;
      const newValue = isFirstRound ? (Math.random() > 0.5 ? 100 : 500) : (Math.random() > 0.5 ? 200 : 1000);
      setTimeout(() => {
        setQuestionValue(newValue);
      }, 0);
      playSound('cat_in_bag');
    }
  }, [question.type, roundIndex, playSound, setQuestionValue]);

  const handleCatPlayerSelect = (playerId: string) => {
    setAnsweringPlayerId(playerId);
    setSpecialState('normal');
    setPlayerTimeLeft(15);
  };

  return {
    handleCatPlayerSelect,
  };
};
