import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { nanoid } from 'nanoid';
import { playersAtom } from '@/store/game';
import { useTranslation } from '@/hooks/useTranslation';

const PLAYER_COLORS = [
  '#3b82f6',
  '#ef4444',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
];

const DEFAULT_KEYS = [
  { display: 'A', code: 'KeyA' },
  { display: 'L', code: 'KeyL' },
  { display: 'SPACE', code: 'Space' },
  { display: 'P', code: 'KeyP' },
  { display: 'Z', code: 'KeyZ' }
];

export const useLobbyPlayers = (profilesCount: number) => {
  const { t } = useTranslation();
  const [players, setPlayers] = useAtom(playersAtom);
  const [playerNameErrors, setPlayerNameErrors] = useState<Record<string, string>>({});

  const validatePlayerName = (name: string, playerId: string) => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return t('lobby.enter_name');
    }
    if (name.length > 12) {
      return t('lobby.name_too_long');
    }
    
    // Check for duplicates
    const isDuplicate = players.some(p => 
      p.name.toLowerCase() === trimmedName.toLowerCase() && 
      p.id !== playerId
    );

    if (isDuplicate) return t('lobby.name_taken');

    return "";
  };

  // Initialize 3 default players if profiles and saved players are empty
  useEffect(() => {
    const savedPlayers = localStorage.getItem('jeopardy-players');
    const hasSavedPlayers = savedPlayers && savedPlayers !== '[]';

    if (!hasSavedPlayers && players.length === 0 && (profilesCount === 0)) {
      const initialPlayers = [
        { id: nanoid(), name: t('lobby.player', { number: 1 }), score: 0, key: DEFAULT_KEYS[0].display, keyCode: DEFAULT_KEYS[0].code, color: PLAYER_COLORS[0] },
        { id: nanoid(), name: t('lobby.player', { number: 2 }), score: 0, key: DEFAULT_KEYS[1].display, keyCode: DEFAULT_KEYS[1].code, color: PLAYER_COLORS[1] },
        { id: nanoid(), name: t('lobby.player', { number: 3 }), score: 0, key: DEFAULT_KEYS[2].display, keyCode: DEFAULT_KEYS[2].code, color: PLAYER_COLORS[2] },
      ];
      setPlayers(initialPlayers);
    }
  }, [players.length, setPlayers, profilesCount, t]);

  const addPlayer = () => {
    if (players.length >= 5) return;
    
    const keyConfig = DEFAULT_KEYS[players.length];
    
    const newPlayer = {
      id: nanoid(),
      name: t('lobby.player', { number: players.length + 1 }),
      score: 0,
      key: keyConfig?.display || '',
      keyCode: keyConfig?.code,
      color: PLAYER_COLORS[players.length],
    };
    
    setPlayers([...players, newPlayer]);
  };

  const removePlayer = (id: string) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const updatePlayer = (id: string, updates: Partial<typeof players[0]>) => {
    // Check key uniqueness if changed
    if (updates.keyCode) {
       const isCodeTaken = players.some(p => p.id !== id && p.keyCode === updates.keyCode);
       if (isCodeTaken) return;
    } else if (updates.key) {
      const isKeyTaken = players.some(p => p.id !== id && (!p.keyCode && p.key === updates.key));
      if (isKeyTaken) return; // Or add visual error
    }
    
    // Name validation on change
    if (updates.name !== undefined) {
      const error = validatePlayerName(updates.name, id);
      setPlayerNameErrors(prev => ({ ...prev, [id]: error }));
    }
    
    setPlayers(players.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  return {
    players,
    setPlayers,
    playerNameErrors,
    setPlayerNameErrors,
    addPlayer,
    removePlayer,
    updatePlayer,
    validatePlayerName
  };
};
