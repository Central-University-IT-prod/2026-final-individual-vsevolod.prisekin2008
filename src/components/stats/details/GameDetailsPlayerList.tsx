import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import type { GameHistoryEntry, UserProfile } from '@/types/game';

interface GameDetailsPlayerListProps {
  game: GameHistoryEntry;
  profiles: UserProfile[];
  isDark: boolean;
}

export const GameDetailsPlayerList: React.FC<GameDetailsPlayerListProps> = ({ game, profiles, isDark }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">{t('stats.players_rating')}</span>
        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">{t('stats.score')}</span>
      </div>
      <div className="space-y-3">
        {game.players
          .slice()
          .sort((a, b) => b.score - a.score)
          .map((player) => {
            const profile = profiles.find(p => p.name === player.name);
            return (
              <div
                key={`${game.id}-${player.name}`}
                className={cn(
                  'flex items-center justify-between p-4 rounded-[1.5rem] border-2 border-b-[4px] transition-all duration-300 hover:scale-[1.02]',
                  player.isWinner
                    ? isDark
                      ? 'bg-emerald-500/10 border-emerald-500/30 shadow-[0_4px_15px_rgba(16,185,129,0.1)]'
                      : 'bg-emerald-50 border-emerald-200 shadow-sm'
                    : isDark
                      ? 'bg-slate-950/40 border-slate-800'
                      : 'bg-white border-slate-200'
                )}
              >
                <div className="flex items-center gap-3">
                  <PlayerAvatar
                    profileId={profile?.id}
                    name={player.name}
                    size="sm"
                  />
                  <div className="flex flex-col">
                    <span
                      className={cn(
                        'text-sm font-bold',
                        player.isWinner
                          ? isDark
                            ? 'text-emerald-400'
                            : 'text-emerald-700'
                          : isDark
                            ? 'text-slate-200'
                            : 'text-slate-900'
                      )}
                    >
                      {player.name}
                    </span>
                    {player.isWinner && (
                      <span className="text-[9px] font-black uppercase tracking-wider text-emerald-500">
                        {t('stats.winner')}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span
                    className={cn(
                      'text-base font-black tabular-nums',
                      player.isWinner
                        ? isDark
                          ? 'text-emerald-400'
                          : 'text-emerald-600'
                        : isDark
                          ? 'text-slate-300'
                          : 'text-slate-600'
                    )}
                  >
                    {player.score}
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
