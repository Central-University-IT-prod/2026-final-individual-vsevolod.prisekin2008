import { useSetAtom, useAtomValue } from 'jotai';
import { useNavigate } from 'react-router-dom';
import { 
  gameStatusAtom, 
  gameRoundsAtom,
  currentRoundIndexAtom,
  activePickerIdAtom,
  currentQuestionAtom,
  finalQuestionsAtom,
  gameNumberAtom,
  answeringPlayerIdAtom,
  questionTimeLeftAtom,
  playersWhoAttemptedAtom,
  questionShowAnswerAtom,
  questionLockedByAtom,
  blitzIsActiveAtom,
  gameHistoryAtom
} from '@/store/game';
import { useMottiReaction } from '@/hooks/useMottiReaction';
import type { Player } from '@/types/game';

export const useLobbyGame = (
  players: Player[],
  setPlayers: (players: Player[] | ((prev: Player[]) => Player[])) => void,
  validatePlayerName: (name: string, playerId: string) => string,
  setPlayerNameErrors: (errors: Record<string, string>) => void
) => {
  const setStatus = useSetAtom(gameStatusAtom);
  const navigate = useNavigate();
  const gameHistory = useAtomValue(gameHistoryAtom);

  const setGameRounds = useSetAtom(gameRoundsAtom);
  const setCurrentRoundIndex = useSetAtom(currentRoundIndexAtom);
  const setActivePickerId = useSetAtom(activePickerIdAtom);
  const setCurrentQuestion = useSetAtom(currentQuestionAtom);
  const setFinalQuestions = useSetAtom(finalQuestionsAtom);
  const setGameNumber = useSetAtom(gameNumberAtom);
  const setAnsweringPlayerId = useSetAtom(answeringPlayerIdAtom);
  const setQuestionTimeLeft = useSetAtom(questionTimeLeftAtom);
  const setPlayersWhoAttempted = useSetAtom(playersWhoAttemptedAtom);
  const setQuestionShowAnswer = useSetAtom(questionShowAnswerAtom);
  const setQuestionLockedBy = useSetAtom(questionLockedByAtom);
  const setBlitzIsActive = useSetAtom(blitzIsActiveAtom);
  const { triggerReaction } = useMottiReaction();

  const handleStartGame = () => {
    // Validate all names before start
    const errors: Record<string, string> = {};
    let hasErrors = false;
    
    players.forEach(player => {
      const error = validatePlayerName(player.name, player.id);
      if (error) {
        errors[player.id] = error;
        hasErrors = true;
      }
    });
    
    if (hasErrors) {
      setPlayerNameErrors(errors);
      return;
    }

    if (players.length < 2) return;

    // Reset game state for a fresh start
    setGameRounds([]);
    setCurrentRoundIndex(0);
    setActivePickerId(null);
    setCurrentQuestion(null);
    setFinalQuestions([]);
    setGameNumber(gameHistory.length + 1);
    setAnsweringPlayerId(null);
    setQuestionTimeLeft(30);
    setPlayersWhoAttempted([]);
    setQuestionShowAnswer(false);
    setQuestionLockedBy(null);
    setBlitzIsActive(false);
    
    // Reset player scores
    setPlayers(prev => prev.map(p => ({ ...p, score: 0 })));

    setStatus('round1');

    // Trigger Motti Reaction
    triggerReaction('start');

    navigate('/game');
  };

  return {
    handleStartGame,
    navigate
  };
};
