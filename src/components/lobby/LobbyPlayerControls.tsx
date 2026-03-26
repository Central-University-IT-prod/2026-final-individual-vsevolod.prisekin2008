import React from 'react';
import { Trash2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import type { Player } from '@/types/game';

interface LobbyPlayerControlsProps {
  player: Player;
  players: Player[];
  canDelete: boolean;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onUpdate: (id: string, updates: Partial<Player>) => void;
  onRemove: (id: string) => void;
}

export const LobbyPlayerControls: React.FC<LobbyPlayerControlsProps> = ({
  player,
  players,
  canDelete,
  theme,
  t,
  onUpdate,
  onRemove,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    
    // Ignore special keys
    if (['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Escape'].includes(e.key)) {
      return;
    }

    const code = e.code;
    let displayKey = e.key.toUpperCase();
    
    // Handle space separately for better display
    if (code === 'Space') {
      displayKey = 'SPACE';
    }

    // Check if key is already taken by another player
    const isTaken = players.some(p => 
      p.id !== player.id && 
      (p.keyCode === code || (!p.keyCode && p.key.toUpperCase() === displayKey))
    );

    if (isTaken) {
      // Visual feedback could be added here (e.g. toast)
      // For now we just block the assignment
      return;
    }

    onUpdate(player.id, { key: displayKey, keyCode: code });
  };

  return (
    <div className="flex items-center gap-2 ml-auto">
      <div className="hidden sm:block">
        <Input
          placeholder={t('lobby.key')}
          value={player.key}
          onKeyDown={handleKeyDown}
          readOnly
          className={cn(
            "h-12 w-24 text-center uppercase font-bold border-2 transition-all rounded-xl cursor-pointer caret-transparent",
            theme === 'light'
              ? "bg-slate-50 border-slate-100 focus:border-blue-400 text-slate-900"
              : "bg-slate-950 border-slate-800 focus:border-yellow-400/50 text-white"
          )}
        />
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onRemove(player.id)}
        disabled={!canDelete}
        title={t('lobby.delete')}
        className={cn(
          "h-12 w-12 rounded-xl transition-all",
          "text-red-500 hover:text-red-600 active:scale-95",
          theme === 'light' 
            ? "hover:bg-red-50 border-transparent hover:border-red-100" 
            : "hover:bg-red-500/10 border-transparent hover:border-red-500/20"
        )}
      >
        <Trash2 className="w-5 h-5" />
      </Button>
    </div>
  );
};
