import React from 'react';
import { useLobbyLogic } from '@/hooks/useLobbyLogic';
import { LobbyHeader } from '@/components/lobby/LobbyHeader';
import { LobbyMainContent } from '@/components/lobby/LobbyMainContent';
import { cn } from '@/utils/cn';

export const LobbyPage: React.FC = () => {
  const {
    players,
    profiles,
    theme,
    t,
    showProfileSelector,
    setShowProfileSelector,
    playerNameErrors,
    addPlayer,
    removePlayer,
    updatePlayer,
    selectProfileForPlayer,
    quickCreateProfile,
    handleStartGame
  } = useLobbyLogic();
  
  return (
    <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-12 min-h-screen flex flex-col items-center justify-center font-raleway">
      <LobbyHeader theme={theme} />

      <div className="max-w-4xl w-full mx-auto space-y-8 sm:space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div id="create-game-btn">
          <LobbyMainContent 
            theme={theme}
            players={players}
            addPlayer={addPlayer}
            handleStartGame={handleStartGame}
            profiles={profiles}
            playerNameErrors={playerNameErrors}
            showProfileSelector={showProfileSelector}
            setShowProfileSelector={setShowProfileSelector}
            updatePlayer={updatePlayer}
            removePlayer={removePlayer}
            quickCreateProfile={quickCreateProfile}
            selectProfileForPlayer={selectProfileForPlayer}
          />
        </div>

        <div className={cn(
          "text-center text-sm",
          theme === 'light' ? "text-slate-600" : "text-slate-400"
        )}> 
          <p>{t('lobby.min_players_warning')}</p> 
        </div>
      </div>
    </div>
  ); 
};
