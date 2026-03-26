import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { Player, UserProfile } from '@/types/game';
import { getCreditsStyles, getOpeningCrawlText } from '@/utils/game/credits-helpers';
import { useSound } from '@/hooks/useSound';
import { useTranslation } from '@/hooks/useTranslation';
import { CrawlContent } from './CrawlContent';

interface GameCreditsProps {
  players: Player[];
  profiles: UserProfile[];
  onClose: () => void;
}

export const GameCredits: React.FC<GameCreditsProps> = React.memo(({
  players,
  profiles,
  onClose,
}) => {
  const [stage, setStage] = useState<'logo' | 'crawl'>('logo');
  const endRef = React.useRef<HTMLDivElement>(null);
  const hasSeenEndRef = React.useRef(false);
  const { t } = useTranslation();
  const { playSound, stopSound } = useSound();

  // Play credits music on mount
  useEffect(() => {
    playSound('credits', { loop: true });
    return () => stopSound('credits');
  }, [playSound, stopSound]);

  // Sequence management
  useEffect(() => {
    // Start crawl almost immediately, just a tiny delay for smooth transition
    const logoTimer = setTimeout(() => setStage('crawl'), 500); 
    return () => clearTimeout(logoTimer);
  }, []);

  // Auto-close when "The End" scrolls out of view
  useEffect(() => {
    if (stage !== 'crawl' || !endRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        hasSeenEndRef.current = true;
      } else if (hasSeenEndRef.current && !entry.isIntersecting) {
        onClose();
      }
    }, { threshold: 0 });

    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [stage, onClose]);

  const getPlayerDisplayName = (p: Player) => {
    const profile = profiles.find(prof => prof.id === p.profileId);
    return profile?.name || p.name;
  };

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  // Memoize stars to prevent re-calculation on every render
  const [starsShadow] = useState(() => {
    return Array.from({ length: 200 }).map(() => 
      `${Math.random() * 2000}px ${Math.random() * 2000}px #FFF`
    ).join(',');
  });

  const crawlText = getOpeningCrawlText(
    sortedPlayers[0],
    sortedPlayers[1],
    sortedPlayers[0] ? getPlayerDisplayName(sortedPlayers[0]) : '',
    t
  );

  // Use Portal to isolate credits from main game DOM tree
  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-black overflow-hidden font-sans select-none" style={{ contain: 'strict' }}>
      <style>{getCreditsStyles(starsShadow)}</style>

      {/* Close Button */}
      <button 
        onClick={() => {
          playSound('click2');
          onClose();
        }}
        className="fixed top-6 right-6 p-4 text-white/30 hover:text-white hover:bg-white/10 rounded-full transition-all z-[300]"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Stars Background */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="stars"></div>
      </div>

      {/* Logo */}
      <AnimatePresence>
        {stage === 'logo' && (
          <div className="logo-container z-40">
            <h1 className="game-logo text-[4rem] sm:text-[8rem] md:text-[12rem] text-center">
              {t('credits.game_logo_1')}<br />{t('credits.game_logo_2')}
            </h1>
          </div>
        )}
      </AnimatePresence>

      {/* Crawl */}
      {stage === 'crawl' && (
        <div className="crawl-container star-wars-font z-30">
          <div className="fade-overlay" />
          <CrawlContent 
            crawlText={crawlText}
            sortedPlayers={sortedPlayers}
            profiles={profiles}
            onClose={onClose}
            endRef={endRef}
          />
        </div>
      )}
    </div>,
    document.body
  );
});

GameCredits.displayName = 'GameCredits';
