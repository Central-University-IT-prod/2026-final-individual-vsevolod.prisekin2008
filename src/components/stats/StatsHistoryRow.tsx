import React from 'react';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import { type UserProfile, type GameHistoryEntry } from '@/types/game';

interface StatsHistoryRowProps {
  entry: GameHistoryEntry;
  gameNum: number;
  isDark: boolean;
  profiles: UserProfile[];
  formatDate: (iso: string) => string;
  onSelectGame: (game: GameHistoryEntry) => void;
}

export const StatsHistoryRow: React.FC<StatsHistoryRowProps> = ({
  entry,
  gameNum,
  isDark,
  profiles,
  formatDate,
  onSelectGame,
}) => {
  const winners = entry.players.filter((p) => p.isWinner);

  return (
    <tr
      onClick={() => onSelectGame(entry)}
      className={cn(
        'transition-colors group cursor-pointer',
        isDark
          ? 'hover:bg-slate-800/30'
          : 'hover:bg-slate-50'
      )}
    >
      <td className="px-4 py-4 align-top">
        <span className={cn(
          "inline-flex items-center justify-center w-8 h-8 rounded-lg font-mono text-[11px] font-bold tabular-nums transition-colors",
          isDark 
            ? "bg-slate-800 text-slate-300 group-hover:bg-slate-700" 
            : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
        )}>
          #{gameNum}
        </span>
      </td>
      <td className="px-4 py-4 align-top">
        <div className="flex flex-col">
          <span className={cn(
            "text-xs font-bold",
            isDark ? "text-slate-200" : "text-slate-900"
          )}>
            {formatDate(entry.date).split(',')[0]}
          </span>
          <span className={cn(
            "text-[10px] font-medium mt-0.5",
            isDark ? "text-slate-500" : "text-slate-400"
          )}>
            {formatDate(entry.date).split(',')[1]}
          </span>
        </div>
      </td>
      <td className="px-4 py-4 align-top">
        <div className="flex flex-col gap-2 min-w-[180px]">
          {entry.players.map((player) => {
            const profile = profiles.find(p => p.name === player.name);
            return (
              <div
                key={`${entry.id}-${player.name}`}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <PlayerAvatar
                    profileId={profile?.id}
                    name={player.name}
                    size="sm"
                  />
                  <span
                    className={cn(
                      'text-xs truncate transition-colors',
                      player.isWinner
                        ? isDark
                          ? 'text-emerald-400 font-bold'
                          : 'text-emerald-600 font-bold'
                        : isDark
                          ? 'text-slate-400'
                          : 'text-slate-600'
                    )}
                  >
                    {player.name}
                  </span>
                </div>
                <span
                  className={cn(
                    'text-xs font-mono font-bold tabular-nums shrink-0',
                    player.isWinner
                      ? isDark
                        ? 'text-emerald-400'
                        : 'text-emerald-600'
                      : isDark
                        ? 'text-slate-500'
                        : 'text-slate-400'
                  )}
                >
                  {player.score}
                </span>
              </div>
            );
          })}
        </div>
      </td>
      <td className="px-4 py-4 align-middle">
        {winners.length === 0 ? (
          <div className="flex justify-center">
            <span className="text-xs text-slate-500">—</span>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-1.5">
            {winners.map((player) => (
              <span
                key={player.name}
                className={cn(
                  'inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300',
                  isDark
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_2px_10px_rgba(16,185,129,0.1)] group-hover:bg-emerald-500/20'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-100 group-hover:bg-emerald-100'
                )}
              >
                {player.name}
              </span>
            ))}
          </div>
        )}
      </td>
    </tr>
  );
};
