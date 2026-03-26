import { useState } from 'react';
import { useAtomValue } from 'jotai';
import { activePickerIdAtom, currentRoundIndexAtom } from '@/store/game';
import type { Question, Player } from '@/types/game';
import type { SoundType } from '@/hooks/useSound';
import { useCatInBagMechanics } from './useCatInBagMechanics';
import { useAuctionMechanics } from './useAuctionMechanics';

interface UseQuestionMechanicsProps {
  question: Question;
  players: Player[];
  playSound: (type: SoundType) => void;
  setAnsweringPlayerId: (id: string | null) => void;
  setPlayerTimeLeft: (time: number) => void;
}

export const useQuestionMechanics = ({
  question,
  players,
  playSound,
  setAnsweringPlayerId,
  setPlayerTimeLeft
}: UseQuestionMechanicsProps) => {
  const activePickerId = useAtomValue(activePickerIdAtom);
  const roundIndex = useAtomValue(currentRoundIndexAtom);

  const [specialState, setSpecialState] = useState<'selecting-player' | 'bidding' | 'normal'>(
    question.type === 'cat-in-a-bag' ? 'selecting-player' : 
    question.type === 'auction' ? 'bidding' : 'normal'
  );
  const [questionValue, setQuestionValue] = useState(question.value);

  const { handleCatPlayerSelect } = useCatInBagMechanics({
    question,
    roundIndex,
    playSound,
    setQuestionValue,
    setAnsweringPlayerId,
    setSpecialState,
    setPlayerTimeLeft,
  });

  const {
    currentBidderIndex,
    highestBid,
    highestBidderId,
    passedPlayerIds,
    bidInput,
    setBidInput,
    handleAuctionBid,
    handleAuctionPass
  } = useAuctionMechanics({
    question,
    players,
    activePickerId,
    playSound,
    setAnsweringPlayerId,
    setPlayerTimeLeft,
    setQuestionValue,
    setSpecialState,
  });

  return {
    specialState,
    setSpecialState,
    questionValue,
    currentBidderIndex,
    highestBid,
    highestBidderId,
    passedPlayerIds,
    bidInput,
    setBidInput,
    handleCatPlayerSelect,
    handleAuctionBid, // This needs to match signature
    handleAuctionPass
  };
};
