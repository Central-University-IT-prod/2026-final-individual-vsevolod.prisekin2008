import React from 'react';
import { motion } from 'framer-motion';
import { type Player, type Question } from '@/types/game';
import { QuestionAuctionHeader } from './QuestionAuctionHeader';
import { QuestionAuctionControls } from './QuestionAuctionControls';
import { QuestionAuctionInfo } from './QuestionAuctionInfo';

interface QuestionAuctionProps {
  question: Question;
  players: Player[];
  currentBidderIndex: number;
  highestBid: number;
  highestBidderId: string | null;
  passedPlayerIds: string[];
  bidInput: string;
  setBidInput: (value: string) => void;
  onBid: () => void;
  onPass: () => void;
  theme: 'light' | 'dark';
  getPlayerDisplayName: (player: Player) => string;
}

export const QuestionAuction: React.FC<QuestionAuctionProps> = ({
  question,
  players,
  currentBidderIndex,
  highestBid,
  highestBidderId,
  passedPlayerIds,
  bidInput,
  setBidInput,
  onBid,
  onPass,
  theme,
  getPlayerDisplayName,
}) => {
  return (
    <motion.div
      key="auction-bidding"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.1, opacity: 0 }}
      className="flex flex-col items-center gap-6 md:gap-12 text-center w-full px-4"
    >
      <QuestionAuctionHeader
        theme={theme}
        question={question}
        passedPlayerIds={passedPlayerIds}
        players={players}
        getPlayerDisplayName={getPlayerDisplayName}
      />

      <div className="flex flex-col items-center gap-4 md:gap-8 w-full">
        <QuestionAuctionControls
          theme={theme}
          players={players}
          currentBidderIndex={currentBidderIndex}
          bidInput={bidInput}
          setBidInput={setBidInput}
          highestBid={highestBid}
          onBid={onBid}
          onPass={onPass}
          getPlayerDisplayName={getPlayerDisplayName}
          question={question}
        />

        <QuestionAuctionInfo
          highestBid={highestBid}
          highestBidderId={highestBidderId}
          players={players}
          getPlayerDisplayName={getPlayerDisplayName}
        />
      </div>
    </motion.div>
  );
};
