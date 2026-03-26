import { useState } from 'react';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { 
  blitzCurrentIndexAtom, 
  blitzCorrectCountAtom, 
  blitzTimeLeftAtom, 
  blitzIsActiveAtom,
  playersAtom,
  answeringPlayerIdAtom,
  activePickerIdAtom,
  gameRoundsAtom,
  currentRoundIndexAtom,
  currentQuestionAtom,
  playersWhoAttemptedAtom,
  questionShowAnswerAtom,
  questionTimeLeftAtom
} from '../../store/game';
import { themeAtom } from '../../store/ui';
import { useSound } from '../useSound';
import { useSpeechRecognition } from '../useSpeechRecognition';
import { useTranslation } from '../useTranslation';
import type { Question } from '../../types/game';

export const useBlitzState = (question: Question) => {
  const { t, lang: uiLang } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const { playSound, stopSound } = useSound();
  
  // Game State Atoms
  const [blitzIndex, setBlitzIndex] = useAtom(blitzCurrentIndexAtom);
  const [blitzCorrect, setBlitzCorrect] = useAtom(blitzCorrectCountAtom);
  const [blitzTime, setBlitzTime] = useAtom(blitzTimeLeftAtom);
  const setBlitzActive = useSetAtom(blitzIsActiveAtom);
  
  const [players, setPlayers] = useAtom(playersAtom);
  const activePickerId = useAtomValue(activePickerIdAtom);
  const [answeringPlayerId, setAnsweringPlayerId] = useAtom(answeringPlayerIdAtom);
  const setCurrentQuestion = useSetAtom(currentQuestionAtom);
  const setRounds = useSetAtom(gameRoundsAtom);
  const roundIndex = useAtomValue(currentRoundIndexAtom);
  const setShowAnswer = useSetAtom(questionShowAnswerAtom);
  const setTimeLeft = useSetAtom(questionTimeLeftAtom);
  const setPlayersWhoAttempted = useSetAtom(playersWhoAttemptedAtom);

  // Local State
  const [blitzPhase, setBlitzPhase] = useState<'intro' | 'playing' | 'result'>('intro');
  const [playerInput, setPlayerInput] = useState('');
  const [results, setResults] = useState<boolean[]>(() => new Array(question.subQuestions?.length || 3).fill(false));
  
  const { transcript, startListening, stopListening, isListening, lang, setLang } = useSpeechRecognition(uiLang === 'ru' ? 'ru-RU' : 'en-US');

  // Helper: Get active player
  const activePlayer = players.find(p => p.id === (answeringPlayerId || activePickerId));

  return {
    t,
    theme,
    playSound,
    stopSound,
    blitzIndex, setBlitzIndex,
    blitzCorrect, setBlitzCorrect,
    blitzTime, setBlitzTime,
    setBlitzActive,
    players, setPlayers,
    activePickerId,
    answeringPlayerId, setAnsweringPlayerId,
    setCurrentQuestion,
    setRounds,
    roundIndex,
    setShowAnswer,
    setTimeLeft,
    setPlayersWhoAttempted,
    blitzPhase, setBlitzPhase,
    playerInput, setPlayerInput,
    results, setResults,
    transcript, startListening, stopListening, isListening, lang, setLang,
    activePlayer,
    uiLang
  };
};
