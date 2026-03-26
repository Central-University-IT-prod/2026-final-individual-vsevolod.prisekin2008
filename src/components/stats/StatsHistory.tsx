import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import type { GameHistoryEntry, UserProfile } from '@/types/game';
import { StatsHistoryTable } from './StatsHistoryTable';

interface StatsHistoryProps {
  history: GameHistoryEntry[];
  profiles: UserProfile[];
  onSelectGame: (game: GameHistoryEntry) => void;
  lang: string;
}

export const StatsHistory: React.FC<StatsHistoryProps> = ({
  history,
  profiles,
  onSelectGame,
  lang,
}) => {
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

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

  return (
    <StatsHistoryTable
      isDark={isDark}
      displayHistory={history}
      profiles={profiles}
      formatDate={formatDate}
      onSelectGame={onSelectGame}
    />
  );
};
