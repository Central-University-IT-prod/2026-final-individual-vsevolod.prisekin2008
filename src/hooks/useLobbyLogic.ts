import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { useTranslation } from '@/hooks/useTranslation';
import { useLobbyPlayers } from './lobby/useLobbyPlayers';
import { useLobbyProfiles } from './lobby/useLobbyProfiles';
import { useLobbyGame } from './lobby/useLobbyGame';
import { useProfiles } from '@/hooks/useProfiles';

export const useLobbyLogic = () => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const { profiles: allProfiles } = useProfiles();

  const {
    players,
    setPlayers,
    playerNameErrors,
    setPlayerNameErrors,
    addPlayer,
    removePlayer,
    updatePlayer,
    validatePlayerName
  } = useLobbyPlayers(allProfiles.length);

  const {
    profiles,
    showProfileSelector,
    setShowProfileSelector,
    selectProfileForPlayer,
    quickCreateProfile
  } = useLobbyProfiles(players, updatePlayer, setPlayerNameErrors);

  const {
    handleStartGame,
    navigate
  } = useLobbyGame(players, setPlayers, validatePlayerName, setPlayerNameErrors);

  return {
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
    handleStartGame,
    navigate,
  };
};
