import React from 'react';
import { motion } from 'framer-motion';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { profilesAtom, shopItemsAtom, DEFAULT_AVATAR_ITEM, DEFAULT_AVATAR_ITEM_ID } from '@/store/game';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/Button';
import type { Player } from '@/types/game';

interface RoundResultsProps {
  players: Player[];
  roundIndex: number;
  totalRounds: number;
  onNext: () => void;
}

export const RoundResults: React.FC<RoundResultsProps> = ({ 
  players, 
  roundIndex, 
  totalRounds, 
  onNext 
}) => {
  const theme = useAtomValue(themeAtom);
  const profiles = useAtomValue(profilesAtom);
  const shopItems = useAtomValue(shopItemsAtom);
  const { t } = useTranslation();
  const isLastNormalRound = roundIndex === totalRounds - 1;

  // Sort players by score for display
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-xl bg-slate-950/60"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className={cn(
          "w-full max-w-3xl rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.5)] border-2 md:border-4 border-b-4 md:border-b-[8px]",
          theme === 'light' 
            ? "bg-white border-slate-100 text-slate-900" 
            : "bg-slate-900 border-slate-800 text-white"
        )}
      >
        <div className="text-center space-y-6 md:space-y-10">
          <div className="space-y-2 md:space-y-4">
            <h2 className={cn(
              "text-xs md:text-sm font-black uppercase tracking-[0.2em] md:tracking-[0.4em] opacity-60",
              theme === 'light' ? "text-slate-500" : "text-slate-400"
            )}>
              {isLastNormalRound ? t('game.end_of_main_stage') : t('game.end_of_round', { round: roundIndex + 1 })}
            </h2>
            <h3 className={cn(
              "text-3xl md:text-6xl font-black tracking-tight",
              theme === 'light' ? "text-slate-900" : "text-white"
            )}>
              {t('game.intermediate_results')}
            </h3>
          </div>

          <div className="space-y-3 md:space-y-4 my-8 md:my-12">
            {sortedPlayers.map((player, index) => {
              const profile = profiles.find(p => p.id === player.profileId);
              const avatarId = profile?.equippedItems.avatar;
              const avatarItem = shopItems.find(i => i.id === avatarId) || (avatarId === DEFAULT_AVATAR_ITEM_ID ? DEFAULT_AVATAR_ITEM : undefined);
              const displayName = profile?.name || player.name;

              // Rank styling
              const isFirst = index === 0;
              
              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    "flex items-center justify-between p-6 rounded-2xl border-2 border-b-4 transition-all hover:scale-[1.02]",
                    theme === 'light' 
                        ? "bg-white border-slate-100 shadow-sm hover:shadow-md" 
                        : "bg-slate-800/30 border-slate-700 hover:bg-slate-800/50",
                    isFirst && theme === 'light' && "border-yellow-200 bg-yellow-50/50",
                    isFirst && theme === 'dark' && "border-yellow-500/30 bg-yellow-500/10"
                  )}
                >
                  <div className="flex items-center gap-6">
                    <div 
                      className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center font-black text-white shadow-lg text-xl transform -rotate-3 border-2 border-b-4",
                         !avatarItem?.imageUrl && "bg-slate-200"
                      )}
                      style={{ 
                        backgroundColor: avatarItem?.imageUrl ? 'transparent' : player.color,
                        borderColor: avatarItem?.imageUrl ? 'transparent' : 'rgba(0,0,0,0.1)'
                      }}
                    >
                      {avatarItem?.imageUrl ? (
                         <img src={avatarItem.imageUrl} alt="" className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div className="text-left">
                        <span className="block text-xl font-black">{displayName}</span>
                        {isFirst && (
                          <div className="flex items-center gap-1 text-xs font-black uppercase tracking-wider text-yellow-500 mt-1">
                            {t('game.leader')}
                          </div>
                        )}
                    </div>
                  </div>
                  <div className={cn(
                      "text-3xl font-black tabular-nums tracking-tight",
                      player.score > 0 
                        ? (theme === 'light' ? "text-emerald-600" : "text-emerald-400") 
                        : player.score < 0 
                          ? (theme === 'light' ? "text-red-600" : "text-red-400")
                          : "opacity-40"
                  )}>
                    {player.score}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <Button
            onClick={() => {
              onNext();
            }}
            className="h-20 px-16 rounded-[2rem] bg-blue-600 hover:bg-blue-500 text-white text-xl font-black uppercase shadow-2xl shadow-blue-500/40 border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
          >
            {isLastNormalRound ? t('game.go_to_final') : t('game.next_round')}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};
