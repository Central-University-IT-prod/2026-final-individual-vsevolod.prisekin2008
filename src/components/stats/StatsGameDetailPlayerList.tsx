import React from 'react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import type { UserProfile, GameHistoryEntry } from '@/types/game';

interface StatsGameDetailPlayerListProps {
  selectedGame: GameHistoryEntry;
  profiles: UserProfile[];
  isDark: boolean;
}

export const StatsGameDetailPlayerList: React.FC<StatsGameDetailPlayerListProps> = ({
  selectedGame,
  profiles,
  isDark
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      {selectedGame.players
        .sort((a, b) => b.score - a.score)
        .map((player, index) => {
          const profile = profiles.find(p => p.name === player.name);
          return (
            <div
              key={player.name}
              className={cn(
                'flex items-center justify-between p-4 rounded-2xl border-2 border-b-4 transition-all',
                player.isWinner
                  ? isDark
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-emerald-50 border-emerald-100'
                  : isDark
                    ? 'bg-slate-800/30 border-slate-800'
                    : 'bg-slate-50 border-slate-100'
              )}
            >
              <div className="flex items-center gap-4">
                <span className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-lg text-xs font-black",
                  player.isWinner
                    ? isDark ? "bg-emerald-500/20 text-emerald-400" : "bg-emerald-100 text-emerald-600"
                    : isDark ? "bg-slate-800 text-slate-500" : "bg-slate-200 text-slate-500"
                )}>
                  {index + 1}
                </span>
                <div className="flex items-center gap-3">
                  <PlayerAvatar
                    profileId={profile?.id}
                    name={player.name}
                    size="md"
                  />
                  <div className="flex flex-col">
                    <span className={cn(
                      "font-bold text-sm",
                      player.isWinner
                        ? isDark ? "text-emerald-400" : "text-emerald-700"
                        : isDark ? "text-slate-200" : "text-slate-700"
                    )}>
                      {player.name}
                    </span>
                    {player.isWinner && (
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-wider",
                        isDark ? "text-emerald-500/70" : "text-emerald-600/70"
                      )}>
                        {t('stats.winner')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <span className={cn(
                "text-xl font-black tabular-nums",
                player.isWinner
                  ? isDark ? "text-emerald-400" : "text-emerald-600"
                  : isDark ? "text-slate-500" : "text-slate-400"
              )}>
                {player.score}
              </span>
            </div>
          );
        })}
    </div>
  );
};