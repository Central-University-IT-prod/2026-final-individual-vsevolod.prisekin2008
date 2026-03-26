import { useCallback } from 'react';
import { useSetAtom, useAtom, useAtomValue } from 'jotai';
import { 
  playersAtom, 
  gameRoundsAtom, 
  currentRoundIndexAtom, 
  currentQuestionAtom, 
  answeringPlayerIdAtom, 
  questionShowAnswerAtom, 
  questionTimeLeftAtom, 
  playersWhoAttemptedAtom, 
  activePickerIdAtom,
  experimentalModeAtom
} from '@/store/game';
import type { Question, Player } from '@/types/game';
import type { SoundType } from '@/hooks/useSound';

interface UseQuestionFlowProps {
  question: Question;
  questionValue: number;
  playSound: (sound: SoundType) => void;
  stopSound: (sound: SoundType) => void;
  setPlayerInput: (value: string) => void;
}

export const useQuestionFlow = ({
  question,
  questionValue,
  playSound,
  stopSound,
  setPlayerInput
}: UseQuestionFlowProps) => {
  const [players, setPlayers] = useAtom(playersAtom);
  const setRounds = useSetAtom(gameRoundsAtom);
  const roundIndex = useAtomValue(currentRoundIndexAtom);
  const setCurrentQuestion = useSetAtom(currentQuestionAtom);
  const setAnsweringPlayerId = useSetAtom(answeringPlayerIdAtom);
  const setShowAnswer = useSetAtom(questionShowAnswerAtom);
  const setTimeLeft = useSetAtom(questionTimeLeftAtom);
  const [playersWhoAttempted, setPlayersWhoAttempted] = useAtom(playersWhoAttemptedAtom);
  const setActivePickerId = useSetAtom(activePickerIdAtom);
  const experimentalMode = useAtomValue(experimentalModeAtom);

  const closeQuestion = useCallback(() => {
    // Use setTimeout to avoid "Cannot update a component while rendering" error
    setTimeout(() => {
      setRounds(prevRounds => {
        const newRounds = [...prevRounds];
        const currentRound = { ...newRounds[roundIndex] };
        if (!currentRound || !currentRound.categories) return prevRounds;
        
        currentRound.categories = currentRound.categories.map(cat => ({
          ...cat,
          questions: cat.questions.map(q => 
            q.id === question.id ? { ...q, isAnswered: true } : q
          )
        }));
        newRounds[roundIndex] = currentRound;
        return newRounds;
      });
      
      // Reset all question states for the next time
      setCurrentQuestion(null);
      setAnsweringPlayerId(null);
      setShowAnswer(false);
      setTimeLeft(30);
      setPlayersWhoAttempted([]);
    }, 0);
  }, [question.id, roundIndex, setCurrentQuestion, setRounds, setAnsweringPlayerId, setShowAnswer, setTimeLeft, setPlayersWhoAttempted]);

  const handleScoreChange = useCallback((playerId: string, correct: boolean) => {
    const value = questionValue;
    const delta = correct ? value : -value;

    // Immediately stop timer on any answer
    stopSound('timer_countdown');

    setPlayers((prev: Player[]) => prev.map((p: Player) => 
      p.id === playerId ? { ...p, score: p.score + delta } : p
    ));

    if (correct) {
      stopSound('timer_countdown');
      playSound('correct');
      setActivePickerId(playerId);
      setShowAnswer(true);
      setTimeout(() => {
        closeQuestion();
      }, 3000);
    } else {
      stopSound('timer_countdown');
      playSound('wrong');
      setAnsweringPlayerId(null);
      setPlayerInput('');
      setPlayersWhoAttempted(prev => [...prev, playerId]);
      
      // Per spec: if answer is wrong, others get a chance.
      // We reset the main timer back to 30 seconds for normal questions.
      if (question.type === 'normal' || (question.type === 'blitz' && !experimentalMode)) {
        setTimeLeft(30);
      }
      
      // If it's Cat in a Bag or Auction — only one attempt allowed
      const isSpecial = question.type === 'cat-in-a-bag' || question.type === 'auction';

      // Per spec for special questions, the turn stays with the answerer even if wrong
      if (isSpecial) {
        setActivePickerId(playerId);
      }

      // If all players attempted and failed
      if (isSpecial || playersWhoAttempted.length + 1 >= players.length) {
        setShowAnswer(true);
        setTimeout(() => {
          closeQuestion();
        }, 3000);
      }
    }
  }, [questionValue, question.type, players.length, playersWhoAttempted.length, setPlayers, setActivePickerId, closeQuestion, setAnsweringPlayerId, setPlayersWhoAttempted, setTimeLeft, setShowAnswer, playSound, stopSound, experimentalMode, setPlayerInput]);

  return {
    closeQuestion,
    handleScoreChange
  };
};
