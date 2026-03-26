import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import type { Player, UserProfile, ShopItem } from '@/types/game';
import { DEFAULT_AVATAR_ITEM, DEFAULT_AVATAR_ITEM_ID } from '@/store/game';

interface FinalRoundBettingProps {
  player: Player;
  category: string;
  profiles: UserProfile[];
  shopItems: ShopItem[];
  currentBet: string;
  betError: string;
  onBetChange: (value: string) => void;
  onConfirmBet: () => void;
  isLastPlayer: boolean;
  theme?: 'light' | 'dark';
}

export const FinalRoundBetting: React.FC<FinalRoundBettingProps> = ({
  player,
  category,
  profiles,
  shopItems,
  currentBet,
  betError,
  onBetChange,
  onConfirmBet,
  isLastPlayer,
}) => {
  const getPlayerDisplayName = (p: Player) => {
    const profile = profiles.find(prof => prof.id === p.profileId);
    return profile?.name || p.name;
  };

  return (
    <motion.div
      key="betting"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-10"
    >
      <div className="space-y-3">
        <h2 className="text-4xl font-black uppercase">Тема: {category}</h2>
        <p className="text-lg font-bold opacity-60">
          Ставка игрока {getPlayerDisplayName(player)}
        </p>
        <p className="text-sm opacity-40">
          Остальные игроки отвернулись от экрана и не видят сумму ставки.
        </p>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div 
          className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black text-white overflow-hidden shadow-xl" 
          style={{ backgroundColor: player.color }}
        >
          {(() => {
            const profile = profiles.find(prof => prof.id === player.profileId);
            const avatarId = profile?.equippedItems.avatar;
            const avatarItem = shopItems.find(i => i.id === avatarId) || (avatarId === DEFAULT_AVATAR_ITEM_ID ? DEFAULT_AVATAR_ITEM : undefined);
            const displayName = profile?.name || player.name;
            
            return avatarItem?.imageUrl ? (
              <img src={avatarItem.imageUrl} alt="" className="w-full h-full object-cover" />
            ) : (
              displayName[0].toUpperCase()
            );
          })()}
        </div>
        <div className="font-black text-xl">
          {getPlayerDisplayName(player)}
        </div>
        <div className="text-xs uppercase tracking-[0.2em] opacity-40">
          Текущий счет: {player.score}
        </div>

        <div className="w-48">
          <Input
            type="number"
            min={1}
            max={player.score}
            placeholder="Ставка"
            value={currentBet}
            error={betError}
            className={cn(
              "text-center font-black text-lg h-12",
              // We need to pass if a valid bet exists, but logic is handled by parent validation mostly
              // Here we just style based on input presence and error
              !betError && currentBet && parseInt(currentBet) > 0 && "border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            )}
            onChange={(e) => onBetChange(e.target.value)}
          />
        </div>
        <div className="text-xs opacity-40">
          Можно поставить от 1 до {player.score} очков.
        </div>
      </div>

      <Button
        onClick={() => {
          onConfirmBet();
        }}
        disabled={currentBet === ''}
        className="h-20 px-12 rounded-[2rem] bg-blue-600 hover:bg-blue-500 text-white text-xl font-black uppercase shadow-2xl shadow-blue-500/40 border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
      >
        {isLastPlayer ? 'Готово, к вопросу' : 'Готово, следующий игрок'}
      </Button>
    </motion.div>
  );
};
