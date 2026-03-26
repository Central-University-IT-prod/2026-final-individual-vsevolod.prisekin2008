import { useEffect, useMemo, useRef } from 'react';
import { useAtom, useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { profilesAtom, gameHistoryAtom, gameNumberAtom, shopItemsAtom } from '@/store/game';
import { nanoid } from 'nanoid';
import type { Player } from '@/types/game';

export const useGameResultsLogic = (players: Player[]) => {
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';
  const [profiles, setProfiles] = useAtom(profilesAtom);
  const shopItems = useAtomValue(shopItemsAtom);
  const [, setHistory] = useAtom(gameHistoryAtom);
  const gameNumber = useAtomValue(gameNumberAtom);

  // Sort players by score
  const sorted = useMemo(() => [...players].sort((a, b) => b.score - a.score), [players]);
  
  // Podium: [2nd place, 1st place, 3rd place]
  const pedestal = useMemo(() => [
    sorted[1] || null,
    sorted[0] || null,
    sorted[2] || null
  ], [sorted]);

  // Calculate earned coins derived from state
  const earnedCoinsMap = useMemo(() => {
    const map: Record<string, number> = {};
    players.forEach(player => {
      const isWinner = player.id === sorted[0]?.id;
      const isSecond = player.id === sorted[1]?.id;
      const isThird = player.id === sorted[2]?.id;

      // Base coins: 10% of score (min 0)
      const baseCoins = Math.max(0, Math.floor(player.score * 0.1));
      
      // Bonus coins based on placement
      let bonusCoins = 0;
      if (isWinner) bonusCoins = 300;
      else if (isSecond) bonusCoins = 150;
      else if (isThird) bonusCoins = 50;

      map[player.id] = baseCoins + bonusCoins;
    });
    return map;
  }, [players, sorted]);

  // Track if we already updated the stats to prevent double updates
  const processedRef = useRef(false);

  // Update stats and history once when showing results
  useEffect(() => {
    if (players.length === 0 || processedRef.current) return;
    processedRef.current = true;

    const newHistoryEntry = {
      id: nanoid(),
      date: new Date().toISOString(),
      players: sorted.map(p => {
        const profile = profiles.find(prof => prof.id === p.profileId);
        return { 
          name: profile?.name || p.name, 
          score: p.score, 
          isWinner: p.id === sorted[0].id 
        };
      }),
      gameNumber
    };
    setHistory(prev => [newHistoryEntry, ...prev.slice(0, 49)]); // Keep last 50 games

    // Update profiles with earned coins
    setProfiles(prev => prev.map(profile => {
      const player = players.find(p => p.profileId === profile.id);
      if (!player) return profile;

      const earnedCoins = earnedCoinsMap[player.id] || 0;
      const isWinner = player.id === sorted[0].id;

      return {
        ...profile,
        coins: profile.coins + earnedCoins,
        stats: {
          ...profile.stats,
          gamesPlayed: (profile.stats?.gamesPlayed || 0) + 1,
          gamesWon: (profile.stats?.gamesWon || 0) + (isWinner ? 1 : 0),
          totalScore: (profile.stats?.totalScore || 0) + player.score,
          correctAnswers: profile.stats?.correctAnswers || 0,
          wrongAnswers: profile.stats?.wrongAnswers || 0
        }
      };
    }));
  }, [players, sorted, gameNumber, earnedCoinsMap, profiles, setHistory, setProfiles]); // Dependencies added but guarded by ref

  return {
    isDark,
    profiles,
    shopItems,
    pedestal,
    earnedCoinsMap,
  };
};
