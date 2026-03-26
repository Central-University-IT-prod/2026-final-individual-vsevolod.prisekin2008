import React from 'react';
import type { Player, UserProfile } from '@/types/game';
import { getPlayerTitle } from '@/utils/game/credits-helpers';
import { useTranslation } from '@/hooks/useTranslation';

interface CrawlContentProps {
  crawlText: {
    title: string;
    subtitle: string;
    text: string;
  };
  sortedPlayers: Player[];
  profiles: UserProfile[];
  onClose: () => void;
  endRef: React.RefObject<HTMLDivElement | null>;
}

export const CrawlContent: React.FC<CrawlContentProps> = ({
  crawlText,
  sortedPlayers,
  profiles,
  onClose,
  endRef,
}) => {
  const { t } = useTranslation();

  const getPlayerDisplayName = (p: Player) => {
    const profile = profiles.find(prof => prof.id === p.profileId);
    return profile?.name || p.name;
  };

  return (
    <div 
      className="crawl-content"
      onAnimationEnd={onClose}
    >
      <div className="text-center mb-[2em]">
        <p className="crawl-title-sm">{crawlText.title}</p>
        <h1 className="crawl-title-lg">{crawlText.subtitle}</h1>
      </div>

      <p className="mb-[3em] whitespace-pre-line">{crawlText.text}</p>

      <div className="space-y-[2em]">
        <h2 className="text-[1.2em] text-center mb-[1em] text-[#FFE81F]">
          {t('credits.heroes_of_battle')}
        </h2>
        {sortedPlayers.map((player, index) => (
          <p key={player.id} className="flex justify-between items-center mb-[0.5em] border-b border-yellow-900/30 pb-[0.5em] text-[0.8em]">
            <span className="flex flex-col">
              <span>{index + 1}. {getPlayerDisplayName(player)}</span>
              <span className="text-[0.6em] opacity-70 italic text-[#FFE81F]">
                {getPlayerTitle(player.score, index + 1, index === 0, t)}
              </span>
            </span>
            <span>{player.score}</span>
          </p>
        ))}
      </div>

      <p className="mb-[1.5em] mt-[3em]">
         {t('credits.fallen_heroes')}
      </p>

      <p className="mb-[1.5em]">
         {t('credits.challenge_fate')}
      </p>

      <div className="mt-[4em] text-center text-[0.6em]">
          <p className="mb-[0.5em]">
              {t('credits.developed_using')}
          </p>
          <p className="text-[0.8em] opacity-70">
              {t('credits.developed_using_sub')}
          </p>
      </div>
      
       <div ref={endRef} className="mt-[8em] text-center text-[1.5em] font-black">
          {t('credits.end')}
        </div>
    </div>
  );
};
