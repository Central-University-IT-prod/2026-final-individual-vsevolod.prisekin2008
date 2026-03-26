import React from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { type Player, type Question } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

interface QuestionAuctionControlsProps {
  theme: 'light' | 'dark';
  players: Player[];
  currentBidderIndex: number;
  bidInput: string;
  setBidInput: (value: string) => void;
  highestBid: number;
  onBid: () => void;
  onPass: () => void;
  getPlayerDisplayName: (player: Player) => string;
  question: Question;
}

export const QuestionAuctionControls: React.FC<QuestionAuctionControlsProps> = ({
  theme,
  players,
  currentBidderIndex,
  bidInput,
  setBidInput,
  highestBid,
  onBid,
  onPass,
  getPlayerDisplayName,
  question,
}) => {
  const { t } = useTranslation();
  const currentBidder = players[currentBidderIndex];

  return (
    <div className={cn(
      "px-4 md:px-12 py-4 md:py-8 rounded-2xl md:rounded-[3rem] border-4 md:border-8 flex flex-col items-center gap-2 md:gap-4 shadow-2xl relative w-full max-w-lg",
      theme === 'light' ? "bg-white" : "bg-slate-900"
    )} style={{ borderColor: currentBidder.color }}>
      
      {/* Current bidder indicator */}
      <span className="text-xs md:text-sm font-black uppercase tracking-[0.2em] md:tracking-[0.4em] opacity-40">
        {t('game.player_turn')}
      </span>
      <span 
        data-testid="auction-current-bidder"
        className="text-2xl md:text-4xl font-black" 
        style={{ color: currentBidder.color }}
      >
        {getPlayerDisplayName(currentBidder)}
      </span>
      
      <div className="flex flex-col items-center gap-4 md:gap-6 mt-2 md:mt-4 w-full max-w-md">
        
        {/* Input Area */}
        <div className="w-full flex items-center gap-2">
          <Button
            variant="ghost"
            className="h-12 w-12 md:h-14 md:w-14 rounded-xl md:rounded-xl text-xl md:text-2xl font-black shrink-0"
            onClick={() => {
              const val = parseInt(bidInput) || 0;
              setBidInput(Math.max(highestBid + 100, val - 100).toString());
            }}
          >
            -
          </Button>
          <div className="relative flex-1 min-w-[120px]">
            <input
              type="number"
              value={bidInput}
              onChange={(e) => setBidInput(e.target.value)}
              className={cn(
                "w-full h-12 md:h-14 text-center text-xl md:text-3xl font-black rounded-xl md:rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all",
                 theme === 'light' ? "bg-slate-50 border-slate-200 text-slate-900 focus:ring-blue-500" : "bg-slate-800 border-slate-700 text-white focus:ring-blue-400"
              )}
            />
          </div>
          <Button
             variant="ghost"
             className="h-12 w-12 md:h-14 md:w-14 rounded-xl md:rounded-xl text-xl md:text-2xl font-black shrink-0"
             onClick={() => {
                const val = parseInt(bidInput) || 0;
                const max = currentBidder.score;
                setBidInput(Math.min(max, val + 100).toString());
             }}
          >
            +
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 w-full">
           <Button
              variant="outline"
              size="sm"
              className="flex-1 text-xs font-bold uppercase"
              onClick={() => {
                setBidInput(Math.max(highestBid + 100, question.value).toString());
              }}
           >
             {t('game.min_bet')}
           </Button>
           <Button
              variant="outline"
              size="sm"
              className={cn(
                "flex-1 text-xs font-bold uppercase",
                currentBidder.score <= highestBid ? "opacity-50 cursor-not-allowed" : "text-red-500 border-red-200 hover:bg-red-50 hover:border-red-300 dark:border-red-900/30 dark:hover:bg-red-900/20"
              )}
              onClick={() => {
                setBidInput(currentBidder.score.toString());
              }}
              disabled={currentBidder.score <= highestBid}
           >
             {t('game.va_bank')}
           </Button>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-2 gap-4 w-full mt-2">
          <Button
            onClick={() => {
              onPass();
            }}
            variant="outline"
            className={cn(
              "h-12 md:h-16 rounded-xl md:rounded-2xl font-black text-sm md:text-lg border-2 border-b-4 transition-all active:border-b-2 active:translate-y-0.5",
              theme === 'light' ? "border-slate-200 hover:bg-slate-50" : "border-slate-700 hover:bg-slate-800"
            )}
          >
            {t('game.pass')}
          </Button>
          <Button
            onClick={() => {
              onBid();
            }}
            className={cn(
              "h-12 md:h-16 rounded-xl md:rounded-2xl text-white font-black text-sm md:text-lg shadow-lg border-b-4 active:border-b-0 active:translate-y-1 transition-all",
              parseInt(bidInput) === currentBidder.score 
                ? "bg-red-600 hover:bg-red-500 border-red-800" // Va-bank style
                : "bg-blue-600 hover:bg-blue-500 border-blue-800"
            )}
            disabled={
              !bidInput || 
              parseInt(bidInput) <= highestBid || 
              parseInt(bidInput) > currentBidder.score
            }
          >
            {parseInt(bidInput) === currentBidder.score ? t('game.va_bank') : t('game.make_bid')}
          </Button>
        </div>
      </div>
    </div>
  );
};
