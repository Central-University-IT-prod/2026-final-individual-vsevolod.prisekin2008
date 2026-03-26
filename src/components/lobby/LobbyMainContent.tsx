import React from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { useTranslation } from '@/hooks/useTranslation';
import type { Player, UserProfile } from '@/types/game';
import { LobbyPlayerCard } from './LobbyPlayerCard';

interface LobbyMainContentProps {
  theme: 'light' | 'dark';
  players: Player[];
  addPlayer: () => void;
  handleStartGame: () => void;
  profiles: UserProfile[];
  playerNameErrors: Record<string, string>;
  showProfileSelector: string | null;
  setShowProfileSelector: (id: string | null) => void;
  updatePlayer: (id: string, updates: Partial<Player>) => void;
  removePlayer: (id: string) => void;
  quickCreateProfile: (id: string) => void;
  selectProfileForPlayer: (playerId: string, profileId: string) => void;
}

export const LobbyMainContent: React.FC<LobbyMainContentProps> = ({
  theme,
  players,
  addPlayer,
  handleStartGame,
  profiles,
  playerNameErrors,
  showProfileSelector,
  setShowProfileSelector,
  updatePlayer,
  removePlayer,
  quickCreateProfile,
  selectProfileForPlayer
}) => {
  const { t } = useTranslation();

  return (
    <div className={cn(
      "md:col-span-2 p-4 sm:p-8 rounded-2xl sm:rounded-3xl border-2 shadow-xl transition-all relative",
       theme === 'dark' 
          ? "bg-slate-900/50 border-slate-800 shadow-black/20" 
          : "bg-white border-slate-200 shadow-blue-500/5"
    )}>
      <div className="flex flex-row items-center justify-between mb-4 sm:mb-8 relative z-10">
        <h3 className={cn(
          "text-lg sm:text-2xl font-black uppercase tracking-tight flex items-center gap-2 sm:gap-3",
          theme === 'light' ? "text-slate-900" : "text-white"
        )}>
          {t('lobby.participants_list')} ({players.length}/5)
        </h3>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={addPlayer} 
          disabled={players.length >= 5} 
          className={cn(
            "h-10 w-10 sm:w-auto sm:px-4 gap-2 border-2 transition-all font-bold rounded-xl p-0 justify-center",
            theme === 'light' 
              ? "border-blue-100 text-blue-600 hover:bg-blue-50 hover:border-blue-200" 
              : "border-yellow-400/20 text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400/40"
          )}
        >
          <Plus className="w-5 h-5 sm:w-4 sm:h-4" /> <span className="hidden sm:inline">{t('lobby.add_player')}</span>
        </Button>
      </div>
      
      <div className="space-y-4 relative z-20">
        {players.length === 0 ? (
          <div className={cn(
            "text-center py-16 border-2 border-dashed rounded-3xl",
            theme === 'light' ? "border-slate-100 text-slate-400" : "border-slate-800 text-slate-600"
          )}>
            <p className="text-lg font-medium">{t('lobby.no_players_yet')}</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {players.map(player => (
              <LobbyPlayerCard
                key={player.id}
                player={player}
                theme={theme}
                profiles={profiles}
                playerNameErrors={playerNameErrors}
                showProfileSelector={showProfileSelector === player.id}
                setShowProfileSelector={(id) => setShowProfileSelector(id ? player.id : null)} // Logic adaption
                updatePlayer={updatePlayer}
                removePlayer={removePlayer}
                quickCreateProfile={quickCreateProfile}
                selectProfileForPlayer={selectProfileForPlayer}
                playersLength={players.length}
                players={players}
              />
            ))}
          </div>
        )}
      </div>
      
      <div className={cn(
        "flex justify-center border-t pt-8 mt-8 relative z-10",
        theme === 'light' ? "border-slate-50" : "border-slate-800"
      )}> 
        <Button 
          size="lg" 
          className={cn(
            "w-full sm:w-64 text-xl font-bold h-14 transition-all shadow-xl rounded-2xl",
            theme === 'light'
              ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20"
              : "bg-yellow-400 hover:bg-yellow-500 text-slate-950 shadow-yellow-400/10"
          )} 
          disabled={
            players.length < 2 ||
            players.some(p => !p.name.trim()) ||
            Object.values(playerNameErrors).some(Boolean) ||
            (() => {
              const names = players.map(p => p.name.trim().toLowerCase()).filter(n => n);
              const set = new Set(names);
              return set.size !== names.length;
            })()
          } 
          onClick={handleStartGame} 
        > 
          {t('lobby.start_game')} 
        </Button> 
      </div> 
    </div>
  );
};
