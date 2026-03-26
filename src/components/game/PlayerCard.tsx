import React, { useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import { PlayerAvatar } from './PlayerAvatar';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { themeAtom } from '@/store/ui';
import { devModeAtom, playersAtom } from '@/store/game';
import { useTranslation } from '@/hooks/useTranslation';
import { useProfiles } from '@/hooks/useProfiles';
import type { Player } from '@/types/game';
import { Input } from '@/components/ui/Input';
import { Check, X } from 'lucide-react';
import { useSound } from '@/hooks/useSound';

interface PlayerCardProps {
  player: Player;
  isActive?: boolean;
  isPicking?: boolean;
  isAnswering?: boolean;
  disableAnimation?: boolean;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ 
  player, 
  isPicking,
  isAnswering,
  disableAnimation
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const devMode = useAtomValue(devModeAtom);
  const setPlayers = useSetAtom(playersAtom);
  const { getDisplayName } = useProfiles();
  const { playSound } = useSound();
  
  const shouldAnimate = !disableAnimation && (isPicking || isAnswering);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editScore, setEditScore] = useState(player.score.toString());

  const displayName = getDisplayName(player);

  const handleSaveScore = (e?: React.FormEvent) => {
    e?.preventDefault();
    const newScore = parseInt(editScore, 10);
    if (!isNaN(newScore)) {
      setPlayers(prev => prev.map(p => p.id === player.id ? { ...p, score: newScore } : p));
    }
    setIsEditing(false);
  };

  return (
    <motion.div
      data-testid={`player-card-${player.name}`}
      animate={{
        scale: shouldAnimate ? 1.02 : 1,
        x: shouldAnimate ? 10 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div 
        className={cn(
          "w-full overflow-hidden transition-all duration-500 border-2 border-b-4 rounded-2xl relative group",
          theme === 'light' ? "bg-white" : "bg-slate-900/40",
          isPicking 
            ? theme === 'light'
              ? "bg-blue-50/50 border-blue-200 shadow-sm"
              : "border-yellow-400 shadow-[0_0_25px_rgba(250,204,21,0.15)] ring-1 ring-yellow-400/20"
            : theme === 'light'
              ? "border-slate-100 hover:border-blue-300"
              : "border-slate-800 hover:border-yellow-400/50",
          isAnswering ? "border-red-400 shadow-[0_0_25px_rgba(239,68,68,0.15)] ring-1 ring-red-400/20" : ""
        )}
      >
        {/* Animated background on selection */}
        {isPicking && (
          <motion.div  
            layoutId="active-bg"
            className={cn(
              "absolute inset-0 pointer-events-none",
              theme === 'light' ? "bg-gradient-to-r from-blue-600/5 to-transparent" : "bg-gradient-to-r from-yellow-400/5 to-transparent"
            )}
          />
        )}

        <div className="p-1 md:p-4 flex items-center gap-2 md:gap-4">
          <PlayerAvatar 
            profileId={player.profileId} 
            name={player.name} 
            color={player.color} 
            size="md" 
            className="w-8 h-8 text-xs md:w-12 md:h-12 md:text-base rounded-lg md:rounded-xl"
          />
          
          <div className="flex-1 min-w-0">
            <h3 className={cn(
              "font-bold text-xs md:text-base truncate transition-colors",
              theme === 'light' ? "text-slate-900 group-hover:text-blue-600" : "text-white group-hover:text-yellow-400"
            )}>
              {displayName}
            </h3>
            {player.profileId && (
              <div className="flex flex-wrap items-center gap-2 mt-1">
                {/* Badges removed */}
              </div>
            )}
            
            <div className="flex items-baseline gap-1 md:gap-2">
              {isEditing ? (
                <form onSubmit={handleSaveScore} className="flex items-center gap-1 z-50 relative">
                  <Input 
                    value={editScore} 
                    onChange={e => setEditScore(e.target.value)}
                    className="w-20 h-8 text-sm px-2 py-1"
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                  />
                  <button 
                    type="submit"
                    className="p-1 rounded bg-emerald-500 text-white hover:bg-emerald-600"
                    onClick={(e) => { 
                      playSound('click2');
                      e.stopPropagation(); 
                      handleSaveScore(); 
                    }}
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button 
                    type="button"
                    className="p-1 rounded bg-rose-500 text-white hover:bg-rose-600"
                    onClick={(e) => { 
                      playSound('click2');
                      e.stopPropagation(); 
                      setIsEditing(false); 
                    }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <span 
                  data-testid="player-score"
                  onClick={(e) => {
                    if (devMode) {
                      playSound('click2');
                      e.stopPropagation();
                      setEditScore(player.score.toString());
                      setIsEditing(true);
                    }
                  }}
                  className={cn(
                    "text-sm md:text-2xl font-black font-mono tracking-tighter tabular-nums",
                    player.score < 0 ? "text-rose-500" : theme === 'light' ? "text-blue-600" : "text-emerald-500",
                    devMode && "cursor-pointer hover:underline decoration-dashed hover:opacity-80 transition-opacity"
                  )}
                  title={devMode ? "Нажмите, чтобы изменить счет" : undefined}
                >
                  {player.score}
                </span>
              )}
              <span className={cn(
                "text-[8px] md:text-[10px] font-bold uppercase tracking-widest",
                theme === 'light' ? "text-slate-400" : "text-slate-500"
              )}>{t('common.points_short')}</span>
            </div>
          </div>

          {/* Клавиша */}
          <div className="hidden xl:flex flex-col items-end gap-1">
             <div className={cn(
               "px-2 py-1 rounded border shadow-sm",
               theme === 'light' ? "bg-slate-50 border-slate-100" : "bg-slate-950 border-slate-800"
             )}>
                <span className={cn(
                  "text-[10px] font-black font-mono uppercase",
                  theme === 'light' ? "text-slate-500" : "text-slate-400"
                )}>
                  {player.key === ' ' ? 'SPC' : player.key}
                </span>
             </div>
          </div>
        </div>

        {/* Индикатор активности (полоса слева) */}
        <div 
          className={cn(
            "absolute left-0 top-0 bottom-0 w-1 transition-all duration-300",
            isPicking 
              ? theme === 'light' ? "bg-blue-500 opacity-100" : "bg-yellow-400 opacity-100"
              : "bg-slate-200 opacity-30"
          )}
        />
      </div>
    </motion.div>
  );
};

