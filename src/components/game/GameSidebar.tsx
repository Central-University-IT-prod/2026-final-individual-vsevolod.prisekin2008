import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { PlayerCard } from '@/components/game/PlayerCard';
import type { Player } from '@/types/game';
import { useSound } from '@/hooks/useSound';
import { Users, ChevronUp, X } from 'lucide-react';

interface GameSidebarProps {
  players: Player[];
  activePickerId: string | null;
  devMode: boolean;
  onAdjustScore: (playerId: string, delta: number) => void;
  activePickerName?: string;
}

export const GameSidebar: React.FC<GameSidebarProps> = ({
  players,
  activePickerId,
  devMode,
  onAdjustScore,
  activePickerName
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const { playSound } = useSound();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderPlayers = (isMobileView: boolean) => (
    <div className={cn(
      "w-full",
      isMobileView ? "grid grid-cols-1 sm:grid-cols-2 gap-2 p-1" : "flex flex-col gap-3"
    )}>
      <AnimatePresence>
        {players.map((player) => (
          <div key={player.id} className="group w-full min-w-0">
            <PlayerCard 
              player={player} 
              isPicking={player.id === activePickerId}
              disableAnimation={isMobileView}
            />
            
            <AnimatePresence>
              {devMode && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex justify-start gap-1 md:gap-2 mt-1 md:mt-2 pl-0 md:pl-2">
                    <button 
                      onClick={() => {
                        playSound('click2');
                        onAdjustScore(player.id, -100);
                      }}
                      className={cn(
                        "w-6 h-6 md:w-10 md:h-10 rounded-lg md:rounded-xl text-xs md:text-lg font-black transition-all border-b-2 md:border-b-4 active:border-b-0 active:translate-y-0.5 md:active:translate-y-1 flex items-center justify-center",
                        "bg-rose-500 text-white border-rose-700 hover:bg-rose-600 shadow-sm"
                      )}
                    >
                      -
                    </button>
                    <button 
                      onClick={() => {
                        playSound('click2');
                        onAdjustScore(player.id, 100);
                      }}
                      className={cn(
                        "w-6 h-6 md:w-10 md:h-10 rounded-lg md:rounded-xl text-xs md:text-lg font-black transition-all border-b-2 md:border-b-4 active:border-b-0 active:translate-y-0.5 md:active:translate-y-1 flex items-center justify-center",
                        "bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600 shadow-sm"
                      )}
                    >
                      +
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className={cn(
          "hidden md:flex w-80 border-r-4 p-6 flex-col gap-6 overflow-y-auto shrink-0 h-full",
          theme === 'light' ? "bg-slate-50/30 border-slate-100" : "bg-slate-950/20 border-slate-900"
        )}
        aria-label={t('game.participants')}
      >
        <div className="flex items-center justify-between px-2">
          <h2 className={cn(
            "text-[10px] font-black uppercase tracking-[0.2em]",
            theme === 'light' ? "text-slate-400" : "text-slate-500"
          )}>
            {t('game.participants')}
          </h2>
        </div>

        {renderPlayers(false)}

        <div className={cn(
          "mt-auto pt-6 border-t-2",
          theme === 'light' ? "border-slate-100" : "border-slate-800"
        )}>
          <div className={cn(
            "rounded-2xl p-4 border-2 border-b-4 shadow-sm transition-all",
            theme === 'light' ? "bg-white border-slate-100" : "bg-slate-900/50 border-slate-800"
          )}>
             <span className={cn(
               "text-[9px] font-black uppercase tracking-widest block mb-2 text-center",
               theme === 'light' ? "text-slate-400" : "text-slate-500"
             )}>
               {t('game.picking_now')}
             </span>
             <div className="flex items-center justify-center">
                <span className={cn(
                  "text-sm font-black uppercase tracking-tight truncate",
                  theme === 'light' ? "text-slate-900" : "text-white"
                )}>
                  {activePickerName || '—'}
                </span>
             </div>
          </div>
        </div>
      </aside>

      {/* Mobile Compact Bar */}
      <div className={cn(
        "md:hidden w-full p-3 border-b-2 flex items-center justify-between shrink-0 relative z-30",
        theme === 'light' ? "bg-white border-slate-100" : "bg-slate-900 border-slate-800"
      )}>
        <div className="flex items-center gap-2">
          <div className={cn(
            "p-2 rounded-lg",
            theme === 'light' ? "bg-slate-100 text-slate-500" : "bg-slate-800 text-slate-400"
          )}>
            <Users className="w-4 h-4" />
          </div>
          <span className={cn(
            "text-xs font-black uppercase tracking-wider",
            theme === 'light' ? "text-slate-600" : "text-slate-400"
          )}>
            {t('game.participants')} <span className="opacity-50">({players.length})</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {activePickerName && (
            <div className={cn(
              "flex items-center gap-2 px-3 py-1 rounded-xl border-2 border-b-4 max-w-[150px]",
              theme === 'light' 
                ? "bg-blue-50 border-blue-100 text-blue-700" 
                : "bg-blue-900/20 border-blue-900/30 text-blue-400"
            )}>
              <span className="text-[10px] uppercase font-black tracking-wider opacity-70 hidden sm:inline">
                {t('game.picking_now')}:
              </span>
              <span className="text-xs font-black truncate">
                {activePickerName}
              </span>
            </div>
          )}
          
          <button 
            onClick={() => {
              playSound('click2');
              setIsMobileOpen(true);
            }}
            className={cn(
              "p-2 rounded-lg border-2 transition-all active:scale-95",
              theme === 'light'
                ? "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
            )}
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-[100] md:hidden flex flex-col justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => {
                playSound('click2');
                setIsMobileOpen(false);
              }}
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={cn(
                "relative w-full rounded-t-3xl p-4 pb-8 border-t-2 shadow-2xl max-h-[85vh] flex flex-col",
                theme === 'light' ? "bg-white border-slate-200" : "bg-slate-900 border-slate-800"
              )}
            >
              {/* Handle bar */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-slate-300/50" />

              <div className="flex items-center justify-between mb-6 mt-4 px-2">
                <h3 className={cn(
                  "text-lg font-black uppercase tracking-widest",
                  theme === 'light' ? "text-slate-900" : "text-white"
                )}>
                  {t('game.participants')}
                </h3>
                <button
                  className={cn(
                    "p-2 rounded-xl transition-colors border-2",
                    theme === 'light' 
                      ? "bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-400" 
                      : "bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-500"
                  )}
                  onClick={() => {
                    playSound('click2');
                    setIsMobileOpen(false);
                  }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto min-h-0 pr-1 custom-scrollbar pb-4">
                 {renderPlayers(true)}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
