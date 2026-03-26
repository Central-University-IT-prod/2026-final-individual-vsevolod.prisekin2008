import { useAtom, useSetAtom } from 'jotai';
import { 
  currentRoundIndexAtom, 
  currentQuestionAtom, 
  gameRoundsAtom,
  playersAtom,
  gameStatusAtom
} from '@/store/game';

export const useGameDevTools = () => {
  const [roundIndex, setRoundIndex] = useAtom(currentRoundIndexAtom);
  const setCurrentQuestion = useSetAtom(currentQuestionAtom);
  const [rounds] = useAtom(gameRoundsAtom);
  const setPlayers = useSetAtom(playersAtom);
  const setGameStatus = useSetAtom(gameStatusAtom);

  const handleNextRoundDev = () => {
    if (roundIndex < rounds.length) {
      setRoundIndex(prev => prev + 1);
      setCurrentQuestion(null);
    }
  };

  const handlePrevRoundDev = () => {
    if (roundIndex > 0) {
      setRoundIndex(prev => prev - 1);
      setCurrentQuestion(null);
    }
  };

  const handleAddCoinsTest = () => {
    setPlayers(prev => prev.map(p => ({
      ...p,
      score: Math.floor(Math.random() * 5000) + 100 // Random score between 100 and 5100
    })));
    setGameStatus('results');
  };

  return {
    handleNextRoundDev,
    handlePrevRoundDev,
    handleAddCoinsTest
  };
};
