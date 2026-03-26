import { useState, useCallback } from 'react';
import type { Player } from '@/types/game';

export const useFinalRoundBetting = (
  players: Player[],
  finalPlayers: Player[],
  onAllBetsPlaced: () => void
) => {
  const [bets, setBets] = useState<Record<string, number>>({});
  const [bettingPlayerIndex, setBettingPlayerIndex] = useState(0);
  const [currentBetInput, setCurrentBetInput] = useState('');
  const [betError, setBetError] = useState('');

  const currentBetPlayer = finalPlayers[bettingPlayerIndex];

  const validateBet = useCallback((input: string, maxScore: number) => {
    const amount = parseInt(input, 10);
    if (input === '') return "Введите сумму ставки";
    if (Number.isNaN(amount)) return "Введите корректное число";
    if (amount <= 0) return "Ставка должна быть больше 0";
    if (amount > maxScore) return `Ставка не может превышать ваш счет (${maxScore})`;
    return "";
  }, []);

  const handlePlaceBet = useCallback((playerId: string, amount: number) => {
    const player = players.find(p => p.id === playerId);
    const maxScore = player?.score || 0;
    const validatedAmount = Math.max(1, Math.min(amount, maxScore));
    setBets(prev => ({ ...prev, [playerId]: validatedAmount }));
  }, [players]);

  const handleConfirmBet = useCallback(() => {
    if (!currentBetPlayer) return;
    const error = validateBet(currentBetInput, currentBetPlayer.score);
    if (error) {
      setBetError(error);
      return;
    }
    
    const amount = parseInt(currentBetInput, 10);
    handlePlaceBet(currentBetPlayer.id, amount);
    if (bettingPlayerIndex < finalPlayers.length - 1) {
      setBettingPlayerIndex(prev => prev + 1);
      setCurrentBetInput('');
      setBetError('');
    } else {
      onAllBetsPlaced();
    }
  }, [currentBetPlayer, currentBetInput, validateBet, handlePlaceBet, bettingPlayerIndex, finalPlayers.length, onAllBetsPlaced]);

  return {
    bets,
    bettingPlayerIndex,
    setBettingPlayerIndex,
    currentBetInput,
    setCurrentBetInput,
    betError,
    setBetError,
    currentBetPlayer,
    handleConfirmBet,
    validateBet
  };
};
