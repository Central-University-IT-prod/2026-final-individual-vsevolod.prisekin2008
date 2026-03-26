import { useState, useCallback, useEffect, useRef } from 'react';
import type { Question, Player } from '@/types/game';
import type { SoundType } from '@/hooks/useSound';

interface UseAuctionMechanicsProps {
  question: Question;
  players: Player[];
  activePickerId: string | null;
  playSound: (type: SoundType) => void;
  setAnsweringPlayerId: (id: string | null) => void;
  setPlayerTimeLeft: (time: number) => void;
  setQuestionValue: (value: number) => void;
  setSpecialState: (state: 'selecting-player' | 'bidding' | 'normal') => void;
}

export const useAuctionMechanics = ({
  question,
  players,
  activePickerId,
  playSound,
  setAnsweringPlayerId,
  setPlayerTimeLeft,
  setQuestionValue,
  setSpecialState,
}: UseAuctionMechanicsProps) => {
  const [currentBidderIndex, setCurrentBidderIndex] = useState(0);
  const [highestBid, setHighestBid] = useState(question.value);
  const [highestBidderId, setHighestBidderId] = useState<string | null>(null);
  const [passedPlayerIds, setPassedPlayerIds] = useState<string[]>([]);
  const [bidInput, setBidInput] = useState<string>('');

  const isInitialized = useRef(false);

  // Helper to find next active player
  const getNextActivePlayerIndex = useCallback((currentIndex: number, passedIds: string[]) => {
    let nextIndex = (currentIndex + 1) % players.length;
    let loopCount = 0;
    while (passedIds.includes(players[nextIndex].id) && loopCount < players.length) {
      nextIndex = (nextIndex + 1) % players.length;
      loopCount++;
    }
    return nextIndex;
  }, [players]);

  // Initialize auction
  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    if (question.type === 'auction') {
      setTimeout(() => {
        setHighestBid(question.value);
        setHighestBidderId(activePickerId);
        setPassedPlayerIds([]);

        const suggestion = Math.max(question.value + 100, question.value);
        const player = players[currentBidderIndex];
        const newBid = Math.min(suggestion, player?.score || 0).toString();
        
        setBidInput(newBid);
      }, 0);
      playSound('auction');
    }
  }, [question.type, question.value, activePickerId, playSound, players, currentBidderIndex]);

  const handleAuctionBid = (closeQuestion: () => void) => {
    void closeQuestion;
    const bidder = players[currentBidderIndex];
    const bid = parseInt(bidInput, 10);
    
    if (!bidder || isNaN(bid)) return;

    if (bid > highestBid && bid <= bidder.score) {
      setHighestBid(bid);
      setHighestBidderId(bidder.id);
      
      const nextIndex = getNextActivePlayerIndex(currentBidderIndex, passedPlayerIds);
      setCurrentBidderIndex(nextIndex);
      playSound('special');

      const nextPlayer = players[nextIndex];
      const suggestion = Math.max(bid + 100, question.value);
      const newBid = Math.min(suggestion, nextPlayer.score).toString();
      setBidInput(newBid);
    }
  };

  const handleAuctionPass = (closeQuestion: () => void) => {
    const bidder = players[currentBidderIndex];
    const newPassed = [...passedPlayerIds, bidder.id];
    setPassedPlayerIds(newPassed);

    const activePlayersCount = players.length - newPassed.length;

    if (activePlayersCount <= 1) {
      // Find the winner (last player standing)
      const winnerIndex = players.findIndex(p => !newPassed.includes(p.id));
      const winner = players[winnerIndex];
      
      if (winner) {
        // Winner takes the question at current highest bid
        setHighestBidderId(winner.id);
        setQuestionValue(highestBid);
        setAnsweringPlayerId(winner.id);
        setSpecialState('normal');
        setPlayerTimeLeft(15);
      } else {
         // Everyone passed - close question
         closeQuestion();
      }
    } else {
      const nextIndex = getNextActivePlayerIndex(currentBidderIndex, newPassed);
      setCurrentBidderIndex(nextIndex);
    
      const nextPlayer = players[nextIndex];
      const suggestion = Math.max(highestBid + 100, question.value);
      const newBid = Math.min(suggestion, nextPlayer.score).toString();
      setBidInput(newBid);
    }
  };

  return {
    currentBidderIndex,
    highestBid,
    highestBidderId,
    passedPlayerIds,
    bidInput,
    setBidInput,
    handleAuctionBid,
    handleAuctionPass,
  };
};
