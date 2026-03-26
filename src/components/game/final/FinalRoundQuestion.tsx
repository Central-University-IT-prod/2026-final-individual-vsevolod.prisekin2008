import React from 'react';
import { motion } from 'framer-motion';
import { useAtomValue } from 'jotai';
import { devModeAtom } from '@/store/game';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import type { Player, UserProfile, ShopItem, FinalQuestion } from '@/types/game';
import { DEFAULT_AVATAR_ITEM, DEFAULT_AVATAR_ITEM_ID } from '@/store/game';

interface FinalRoundQuestionProps {
  player: Player;
  question: FinalQuestion;
  isReady: boolean;
  onReady: () => void;
  timeLeft: number;
  isTimeUp: boolean;
  currentAnswer: string;
  onAnswerChange: (value: string) => void;
  onNextPlayer: () => void;
  isLastPlayer: boolean;
  profiles: UserProfile[];
  shopItems: ShopItem[];
  theme: 'light' | 'dark';
}

export const FinalRoundQuestion: React.FC<FinalRoundQuestionProps> = ({
  player,
  question,
  isReady,
  onReady,
  timeLeft,
  isTimeUp,
  currentAnswer,
  onAnswerChange,
  onNextPlayer,
  isLastPlayer,
  profiles,
  shopItems,
  theme,
}) => {
  const devMode = useAtomValue(devModeAtom);

  const getPlayerDisplayName = (p: Player) => {
    const profile = profiles.find(prof => prof.id === p.profileId);
    return profile?.name || p.name;
  };

  return (
    <motion.div
      key="question"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center space-y-12"
    >
      {!isReady ? (
        <div className="space-y-8 py-20">
          <div 
            className="w-24 h-24 rounded-full mx-auto flex items-center justify-center text-3xl font-black text-white shadow-xl mb-6 overflow-hidden" 
            style={{ backgroundColor: player.color }}
          >
            {(() => {
              const profile = profiles.find(p => p.id === player.profileId);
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
          <h2 className="text-5xl font-black">{getPlayerDisplayName(player)}, вы готовы?</h2>
          <p className="text-xl opacity-60">Другие игроки должны отвернуться или выйти.</p>
          <Button
            onClick={() => {
              onReady();
            }}
            className="h-20 px-12 rounded-[2rem] bg-blue-600 hover:bg-blue-500 text-white text-xl font-black uppercase shadow-2xl shadow-blue-500/40 border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 mt-8"
          >
            Я готов!
          </Button>
        </div>
      ) : (
        <>
          <div className="space-y-8">
            <div className="flex justify-center gap-4">
              <div className={cn(
                "px-6 py-2 rounded-xl border-2 font-black text-xs uppercase tracking-[0.2em] shadow-sm",
                theme === 'light' 
                  ? "bg-blue-50 border-blue-200 text-blue-600" 
                  : "bg-blue-900/20 border-blue-800 text-blue-400"
              )}>
                {question.category}
              </div>
              <div className={cn(
                "px-6 py-2 rounded-xl border-2 font-black text-xs uppercase tracking-[0.2em] shadow-sm transition-all duration-300",
                timeLeft < 10 
                  ? "bg-red-500 border-red-400 text-white animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.4)]" 
                  : theme === 'light'
                    ? "bg-slate-50 border-slate-200 text-slate-600"
                    : "bg-slate-900 border-slate-800 text-slate-400"
              )}>
                ВРЕМЯ: {timeLeft}с
              </div>
            </div>
            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              {question.text}
            </h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            <div className="font-black text-sm uppercase opacity-40 text-center" style={{ color: player.color }}>
              Ваш ответ, {getPlayerDisplayName(player)}
            </div>
            <input
              type="text"
              id={`answer-${player.id}`}
              name={`answer-${player.id}`}
              placeholder={isTimeUp ? "Время вышло!" : "Ответ..."}
              disabled={isTimeUp}
              autoFocus
              className={cn(
                "w-full px-6 py-4 rounded-2xl border-4 text-center font-bold text-xl transition-all",
                theme === 'light' ? "bg-white border-slate-100" : "bg-slate-900 border-slate-800",
                isTimeUp && "opacity-50 grayscale"
              )}
              style={{ borderColor: player.color }}
              value={currentAnswer}
              onChange={(e) => onAnswerChange(e.target.value)}
            />
          </div>

          <Button
            onClick={() => {
              onNextPlayer();
            }}
            className="h-20 px-12 rounded-[2rem] bg-emerald-600 hover:bg-emerald-500 text-white text-xl font-black uppercase shadow-2xl shadow-emerald-500/40 border-b-4 border-emerald-800 active:border-b-0 active:translate-y-1 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 mt-12"
          >
            {isLastPlayer ? 'К результатам!' : 'Следующий игрок'}
          </Button>
        </>
      )}
      
      {isReady && devMode && (
        <div className="fixed bottom-4 right-4 bg-slate-900/95 text-white p-4 rounded-xl border border-slate-700/50 shadow-2xl backdrop-blur-md z-[60] max-w-sm pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-300">
           <div className="flex items-center gap-2 mb-2">
             <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-widest">ANSWER</span>
           </div>
           <div className="font-bold text-xl leading-snug">{question.answer}</div>
        </div>
      )}
    </motion.div>
  );
};
