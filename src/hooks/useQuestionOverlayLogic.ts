import { useState } from 'react';
import { useAtomValue, useSetAtom, useAtom } from 'jotai';
import { 
  playersAtom, 
  answeringPlayerIdAtom,
  playersWhoAttemptedAtom,
  questionShowAnswerAtom,
  questionTimeLeftAtom,
} from '@/store/game';
import { themeAtom } from '@/store/ui';
import { useSound } from '@/hooks/useSound';
import { useTranslation } from '@/hooks/useTranslation';
import { useProfiles } from '@/hooks/useProfiles';
import type { Question, Player } from '@/types/game';
import { useQuestionTTS } from './question/useQuestionTTS';
import { useQuestionMechanics } from './question/useQuestionMechanics';
import { useQuestionTimer } from './question/useQuestionTimer';
import { useQuestionFlow } from './question/useQuestionFlow';
import { useQuestionBuzzer } from './question/useQuestionBuzzer';
import { useQuestionSubmission } from './question/useQuestionSubmission';

export const useQuestionOverlayLogic = (question: Question) => {
  const { t, lang } = useTranslation();
  const players = useAtomValue(playersAtom);
  const theme = useAtomValue(themeAtom);
  const { getDisplayName } = useProfiles();

  const [answeringPlayerId, setAnsweringPlayerId] = useAtom(answeringPlayerIdAtom);
  const answeringPlayer = players.find(p => p.id === answeringPlayerId);

  const showAnswer = useAtomValue(questionShowAnswerAtom);
  const timeLeft = useAtomValue(questionTimeLeftAtom);
  const playersWhoAttempted = useAtomValue(playersWhoAttemptedAtom);

  const [playerInput, setPlayerInput] = useState('');
  const [playerTimeLeft, setPlayerTimeLeft] = useState(15);

  const { playSound, stopSound } = useSound();

  // Mechanics Logic
  const {
    specialState,
    questionValue,
    currentBidderIndex,
    highestBid,
    highestBidderId,
    passedPlayerIds,
    bidInput,
    setBidInput,
    handleCatPlayerSelect,
    handleAuctionBid: handleAuctionBidMechanic,
    handleAuctionPass: handleAuctionPassMechanic
  } = useQuestionMechanics({
    question,
    players,
    playSound,
    setAnsweringPlayerId,
    setPlayerTimeLeft
  });

  // Flow Logic (Lifecycle)
  const { closeQuestion, handleScoreChange } = useQuestionFlow({
    question,
    questionValue,
    playSound,
    stopSound,
    setPlayerInput
  });

  // TTS Logic
  const { isSpeaking, handleSpeakQuestion } = useQuestionTTS(question.text, lang);

  // Submission Logic
  const { isVerifying, handleSubmitAnswer } = useQuestionSubmission({
    playerInput,
    question,
    answeringPlayerId,
    handleScoreChange
  });

  // Timers Logic
  useQuestionTimer({
    answeringPlayerId,
    showAnswer,
    specialState,
    isVerifying,
    playSound,
    stopSound,
    setShowAnswer: useSetAtom(questionShowAnswerAtom),
    closeQuestion,
    handleScoreChange,
    setPlayerTimeLeft,
    playerTimeLeft
  });

  // Buzzer Logic
  useQuestionBuzzer({
    specialState,
    setPlayerTimeLeft,
    playSound
  });

  const getPlayerDisplayName = (player: Player) => getDisplayName(player);

  const handleAuctionBid = () => {
    handleAuctionBidMechanic(closeQuestion);
  };

  const handleAuctionPass = () => {
    handleAuctionPassMechanic(closeQuestion);
  };

  return {
    t,
    lang,
    theme,
    players,
    answeringPlayer,
    answeringPlayerId,
    setAnsweringPlayerId,
    showAnswer,
    timeLeft,
    setPlayerTimeLeft,
    playersWhoAttempted,
    playerInput,
    setPlayerInput,
    isVerifying,
    playerTimeLeft,
    specialState,
    questionValue,
    currentBidderIndex,
    highestBid,
    highestBidderId,
    passedPlayerIds,
    bidInput,
    setBidInput,
    isSpeaking,
    handleSpeakQuestion,
    getPlayerDisplayName,
    handleCatPlayerSelect,
    handleAuctionBid,
    handleAuctionPass,
    handleSubmitAnswer,
    playSound
  };
};
