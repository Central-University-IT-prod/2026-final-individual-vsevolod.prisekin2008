import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import type { Player } from '@/types/game';
import { useGameResultsLogic } from '@/hooks/useGameResultsLogic';
import { GameResultsHeader } from './GameResultsHeader';
import { GameResultsPodium } from './GameResultsPodium';
import { GameResultsActions } from './GameResultsActions';
import { GameCredits } from './GameCredits';

import { useSound } from '@/hooks/useSound';

interface GameResultsProps {
  players: Player[];
  onRestart: () => void;
}

export const GameResults: React.FC<GameResultsProps> = ({ players, onRestart }) => {
  const { t } = useTranslation();
  const { isDark, profiles, shopItems, pedestal, earnedCoinsMap } = useGameResultsLogic(players);
  const [showCredits, setShowCredits] = useState(false);
  const { playSound, stopSound } = useSound();

  // Handle music lifecycle
  React.useEffect(() => {
    if (showCredits) {
      stopSound('ending');
    } else {
      playSound('ending', { loop: true });
    }

    return () => {
      stopSound('ending');
    };
  }, [showCredits, playSound, stopSound]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "fixed inset-0 z-[150] flex flex-col items-center justify-center p-6 overflow-hidden",
        isDark ? "bg-slate-950" : "bg-slate-50"
      )}
    >
      <AnimatePresence>
        {showCredits && (
          <GameCredits 
            players={players} 
            profiles={profiles}
            onClose={() => setShowCredits(false)} 
          />
        )}
      </AnimatePresence>

      <GameResultsHeader isDark={isDark} t={t} />

      <GameResultsPodium
        pedestal={pedestal}
        profiles={profiles}
        shopItems={shopItems}
        isDark={isDark}
        earnedCoinsMap={earnedCoinsMap}
      />

      <GameResultsActions
        onRestart={onRestart}
        onShowCredits={() => setShowCredits(true)}
        t={t}
      />
    </motion.div>
  );
};
