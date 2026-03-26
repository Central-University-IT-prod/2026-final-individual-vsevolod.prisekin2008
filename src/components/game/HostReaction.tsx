import React, { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { hostReactionAtom } from '@/store/game';
import { motion, AnimatePresence } from 'framer-motion';
import type { HostReactionType } from '@/types/game';
import { cn } from '@/utils/cn';

// Import images directly
import imgStart from '@/img/motti/motti-reaction-start.png';
import imgCorrect from '@/img/motti/motti-reaction-correct.png';
import imgWrong from '@/img/motti/motti-reaction-wrong.png';
import imgWaiting from '@/img/motti/motti-reaction-waiting.png';
import imgAuction from '@/img/motti/motti-reaction-auction.png';
import imgCat from '@/img/motti/motti-reaction-cat.png';
import imgRound from '@/img/motti/motti-reaction-next-round.png';
import imgFinal from '@/img/motti/motti-reaction-final.png';
import imgIdle from '@/img/motti/motti-1.png';

const IMAGE_MAP: Record<HostReactionType, string> = {
  start: imgStart,
  correct: imgCorrect,
  wrong: imgWrong,
  waiting: imgWaiting,
  auction: imgAuction,
  cat: imgCat,
  round: imgRound,
  final: imgFinal,
  idle: imgIdle,
  blitz: imgStart,
  blitzWin: imgCorrect,
  blitzLose: imgWrong,
  begemotBlitz: imgStart,
  begemotBlitzWin: imgCorrect,
  begemotBlitzLose: imgWrong,
};

export const HostReaction: React.FC = () => {
  const { type, message, isVisible } = useAtomValue(hostReactionAtom);
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (isVisible && message) {
      setDisplayedText('');
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(message.substring(0, i + 1));
        i++;
        if (i > message.length) clearInterval(interval);
      }, 30); // Typing speed
      return () => clearInterval(interval);
    }
  }, [message, isVisible]);

  return (
    <div className={cn(
      "fixed z-[100] flex items-end pointer-events-none transition-all duration-300",
      "bottom-[4.5rem] right-0 pr-2 pb-2", // Mobile: Lifted up for bottom bar
      "md:bottom-0 md:pr-4 md:pb-4" // Desktop: Standard position
    )}>
      <AnimatePresence mode="wait">
        {isVisible && (
          <React.Fragment key="content">
             {/* Speech Bubble */}
             {message && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8, x: 20 }}
                animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                className={cn(
                  "bg-white shadow-xl border-slate-100 relative z-50",
                  // Mobile styles
                  "mb-28 mr-[-2rem] p-4 rounded-2xl border-2 max-w-[240px]",
                  // Desktop styles
                  "md:mb-64 md:mr-[-20px] md:p-6 md:rounded-3xl md:border-4 md:max-w-sm"
                )}
              >
                <p className={cn(
                  "font-bold text-slate-800 font-sans",
                  "text-xs leading-tight", // Mobile
                  "md:text-lg md:leading-snug" // Desktop
                )}>
                  {displayedText}
                </p>
                {/* Bubble Tail */}
                <div className={cn(
                  "absolute bg-white transform rotate-45 border-slate-100",
                  // Mobile tail
                  "bottom-3 -right-1.5 w-4 h-4 border-r-2 border-b-2 rounded-br-sm",
                  // Desktop tail
                  "md:bottom-4 md:-right-2 md:w-6 md:h-6 md:border-r-4 md:border-b-4 md:rounded-br"
                )}></div>
              </motion.div>
            )}

            {/* Motti Image */}
            <motion.img
              key={type}
              src={IMAGE_MAP[type] || imgIdle}
              alt="Motti Host"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={cn(
                "object-contain drop-shadow-2xl z-40 origin-bottom-right",
                "h-40", // Mobile height
                "md:h-96" // Desktop height
              )}
            />
          </React.Fragment>
        )}
      </AnimatePresence>
    </div>
  );
};
