import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { DEFAULT_AVATAR_ITEM, DEFAULT_AVATAR_ITEM_ID } from '@/store/game';
import type { Player, UserProfile, ShopItem } from '@/types/game';

import { Coins } from 'lucide-react';

interface GameResultsPodiumProps {
  pedestal: (Player | null)[];
  profiles: UserProfile[];
  shopItems: ShopItem[];
  isDark: boolean;
  earnedCoinsMap: Record<string, number>;
}

export const GameResultsPodium: React.FC<GameResultsPodiumProps> = ({
  pedestal,
  profiles,
  shopItems,
  isDark,
  earnedCoinsMap,
}) => {
  const getPedestalHeight = (index: number) => {
    if (index === 1) return "h-72 md:h-[28rem]"; // 1st place (highest)
    if (index === 0) return "h-56 md:h-80";      // 2nd place
    return "h-40 md:h-56";                       // 3rd place (lowest)
  };

  const getDelay = (index: number) => {
    if (index === 1) return 0.6; // 1st place
    if (index === 0) return 0.9; // 2nd place
    return 1.2; // 3rd place
  };

  return (
    <div className="flex items-end justify-center gap-1 md:gap-8 w-full max-w-6xl px-2 md:px-4 mb-8 md:mb-12">
      {pedestal.map((player, index) => {
        if (!player) return <div key={index} className="flex-1" />;
        
        const isWinner = index === 1;
        const place = index === 1 ? 1 : (index === 0 ? 2 : 3);
        
        const profile = profiles.find(p => p.id === player.profileId);
        const avatarId = profile?.equippedItems.avatar;
        const avatarItem = shopItems.find(i => i.id === avatarId) || (avatarId === DEFAULT_AVATAR_ITEM_ID ? DEFAULT_AVATAR_ITEM : undefined);
        const displayName = profile?.name || player.name;

        return (
          <div key={player.id} className="flex-1 flex flex-col items-center">
            {/* Карточка игрока над пьедесталом */}
            <motion.div
              initial={{ opacity: 0, y: 200 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: getDelay(index), 
                duration: 1, 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="mb-6 text-center z-10 flex flex-col items-center"
            >
              <div 
                className={cn(
                  "w-16 h-16 md:w-32 md:h-32 rounded-full border-4 flex items-center justify-center text-2xl md:text-5xl font-black text-white shadow-2xl mb-4 relative overflow-hidden",
                  isWinner && "scale-125 md:mb-8"
                )}
                style={{ 
                  backgroundColor: avatarItem?.imageUrl ? 'transparent' : player.color, 
                  borderColor: isDark ? '#0f172a' : '#f8fafc' 
                }}
              >
                {avatarItem?.imageUrl ? (
                  <img src={avatarItem.imageUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  displayName[0]
                )}
              </div>
              
              <div className={cn(
                "font-black truncate max-w-[120px] md:max-w-none mb-1",
                isWinner ? "text-2xl md:text-4xl" : "text-lg md:text-2xl",
                isDark ? "text-white" : "text-slate-900"
              )}>
                {displayName}
              </div>
              
              <div className={cn(
                "font-mono font-black tabular-nums",
                isWinner ? "text-2xl md:text-4xl" : "text-xl md:text-2xl",
                isDark ? "text-white opacity-50" : "text-slate-500"
              )}>
                {player.score}
              </div>

              {/* Отображение заработанных монет */}
              {earnedCoinsMap[player.id] !== undefined && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: getDelay(index) + 0.5, type: 'spring' }}
                  className={cn(
                    "mt-2 flex items-center gap-1.5 px-3 py-1 rounded-full text-sm md:text-base font-bold shadow-lg",
                    "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white border border-yellow-300"
                  )}
                >
                  <Coins className="w-4 h-4 md:w-5 md:h-5 fill-white" />
                  <span>+{earnedCoinsMap[player.id]}</span>
                </motion.div>
              )}
            </motion.div>

            {/* Пьедестал */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ 
                delay: getDelay(index) - 0.2, 
                duration: 1.2, 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className={cn(
                "w-full rounded-t-[2rem] md:rounded-t-[3rem] flex flex-col items-center justify-start pt-8 relative overflow-hidden",
                getPedestalHeight(index),
                place === 1 && (isDark 
                  ? "bg-gradient-to-b from-blue-600 to-blue-900 shadow-[0_-20px_50px_-10px_rgba(30,58,138,0.5)]" 
                  : "bg-gradient-to-b from-blue-500 to-blue-700 shadow-[0_-20px_50px_-10px_rgba(59,130,246,0.3)]"),
                place === 2 && (isDark 
                  ? "bg-gradient-to-b from-slate-500 to-slate-800" 
                  : "bg-gradient-to-b from-slate-400 to-slate-600"),
                place === 3 && (isDark 
                  ? "bg-gradient-to-b from-orange-800 to-orange-950" 
                  : "bg-gradient-to-b from-orange-600 to-orange-800")
              )}
            >
              <div className={cn(
                "font-black italic leading-none select-none",
                place === 1 ? "text-8xl md:text-[12rem]" : "text-6xl md:text-9xl",
                isDark ? "text-white/20" : "text-white/30"
              )}>
                {place}
              </div>
              
              {/* Эффекты для 1 места */}
              {place === 1 && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10 pointer-events-none" />
                  <motion.div 
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-0 left-0 w-full h-1 bg-white/20 blur-sm"
                  />
                </>
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};
