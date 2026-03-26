import React from 'react';
import { useAtom, useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { gameHistoryAtom, profilesAtom } from '@/store/game';
import { useTranslation } from '@/hooks/useTranslation';

export const useStatsLogic = () => {
  const { t, lang } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';
  const [history] = useAtom(gameHistoryAtom);
  const profiles = useAtomValue(profilesAtom);
  const [devHistory, setDevHistory] = React.useState<typeof history | null>(null);
  const [selectedGame, setSelectedGame] = React.useState<typeof history[0] | null>(null);

  const displayHistory = devHistory || history;
  const totalGames = displayHistory.length;

  const bestGame = React.useMemo(() => {
    if (displayHistory.length === 0) return null;
    return displayHistory.reduce<{
      score: number;
      player: string;
      gameNumber: number;
    } | null>((acc, entry) => {
      const topPlayer = entry.players.reduce(
        (max, p) => (p.score > max.score ? p : max),
        entry.players[0]
      );
      if (!acc || topPlayer.score > acc.score) {
        return {
          score: topPlayer.score,
          player: topPlayer.name,
          gameNumber: entry.gameNumber,
        };
      }
      return acc;
    }, null);
  }, [displayHistory]);

  const lastGame = displayHistory[0] ?? null;

  const handleGenerateDevData = () => {
    const names = ['Илья', 'Аня', 'Богдан', 'Соня', 'Марина', 'Кирилл'];
    const now = Date.now();

    const demoGames = Array.from({ length: 50 }).map((_, index) => {
      const playerCount = 3 + (index % 2);
      const shuffledNames = [...names].sort(() => Math.random() - 0.5);
      const players = shuffledNames.slice(0, playerCount).map(name => {
        const base = 500 + (49 - index) * 20;
        const score = base + Math.floor(Math.random() * 300);
        return {
          name,
          score,
          isWinner: false,
        };
      });

      const winner = players.reduce(
        (max, p) => (p.score > max.score ? p : max),
        players[0]
      );
      
      const playersWithWinner = players.map(p => ({
        ...p,
        isWinner: p.name === winner.name,
      }));

      const minutesAgo = index * 45;
      const date = new Date(now - minutesAgo * 60 * 1000).toISOString();

      return {
        id: `dev-${now}-${index}`,
        date,
        players: playersWithWinner,
        gameNumber: 50 - index,
      };
    });

    setDevHistory(demoGames);
  };

  const handleResetStats = () => {
    setDevHistory(null);
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return {
    t,
    lang,
    isDark,
    displayHistory,
    totalGames,
    bestGame,
    lastGame,
    devHistory,
    selectedGame,
    setSelectedGame,
    handleGenerateDevData,
    handleResetStats,
    formatDate,
    profiles
  };
};
