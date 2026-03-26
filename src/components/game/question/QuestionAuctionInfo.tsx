import React from 'react';
import { type Player } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

interface QuestionAuctionInfoProps {
  highestBid: number;
  highestBidderId: string | null;
  players: Player[];
  getPlayerDisplayName: (player: Player) => string;
}

export const QuestionAuctionInfo: React.FC<QuestionAuctionInfoProps> = ({
  highestBid,
  highestBidderId,
  players,
  getPlayerDisplayName,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
      <span className="text-lg md:text-xl font-bold opacity-40">{t('game.current_bid')}</span>
      <span className="text-3xl md:text-4xl font-black text-blue-500">{highestBid}</span>
      {highestBidderId && (
        <span className="text-lg md:text-xl font-bold" style={{ color: players.find(p => p.id === highestBidderId)?.color }}>
          ({(() => {
            const bidder = players.find(p => p.id === highestBidderId);
            return bidder ? getPlayerDisplayName(bidder) : '';
          })()})
        </span>
      )}
    </div>
  );
};
