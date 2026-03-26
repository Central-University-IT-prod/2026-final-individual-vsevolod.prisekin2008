import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAtomValue } from 'jotai';
import { devModeAtom } from '@/store/game';
import { cn } from '@/utils/cn';
import { useQuestionOverlayLogic } from '@/hooks/useQuestionOverlayLogic';
import type { Question } from '@/types/game';

import { QuestionBuzzer } from './QuestionBuzzer';
import { QuestionAnswerInput } from './QuestionAnswerInput';
import { QuestionCatSelection } from './QuestionCatSelection';
import { QuestionAuction } from './QuestionAuction';
import { QuestionAnswerReveal } from './QuestionAnswerReveal';
import { QuestionBackground } from './QuestionBackground';
import { QuestionTimer } from './QuestionTimer';
import { QuestionContent } from './QuestionContent';

interface StandardQuestionOverlayProps {
  question: Question;
}

export const StandardQuestionOverlay: React.FC<StandardQuestionOverlayProps> = ({ question }) => {
  const devMode = useAtomValue(devModeAtom);
  const {
    t,
    theme,
    players,
    answeringPlayer,
    answeringPlayerId,
    setAnsweringPlayerId,
    setPlayerTimeLeft,
    playersWhoAttempted,
    playerInput,
    setPlayerInput,
    isVerifying,
    playerTimeLeft,
    specialState,
    questionValue,
    currentBidderIndex,
    highestBid,
    highestBidderId,
    passedPlayerIds,
    bidInput,
    setBidInput,
    isSpeaking,
    handleSpeakQuestion,
    getPlayerDisplayName,
    handleCatPlayerSelect,
    handleAuctionBid,
    handleAuctionPass,
    handleSubmitAnswer,
    playSound,
    lang,
    timeLeft,
    showAnswer
  } = useQuestionOverlayLogic(question);

  return (
    <div data-testid="question-modal" className="fixed inset-0 z-50">
    <QuestionBackground theme={theme}>
      <QuestionTimer 
        timeLeft={timeLeft}
        answeringPlayerId={answeringPlayerId}
        showAnswer={showAnswer}
        specialState={specialState}
      />

      <div className={cn(
        "relative z-10 max-w-5xl w-full flex flex-col items-center transition-all duration-500",
        answeringPlayer ? "gap-2 md:gap-4 h-full justify-center" : "gap-6 md:gap-12"
      )}>
        <AnimatePresence mode="wait">
          {specialState === 'selecting-player' ? (
            <QuestionCatSelection 
              players={players}
              onSelectPlayer={handleCatPlayerSelect}
              theme={theme}
              getPlayerDisplayName={getPlayerDisplayName}
            />
          ) : specialState === 'bidding' ? (
            <QuestionAuction
              question={question}
              players={players}
              currentBidderIndex={currentBidderIndex}
              highestBid={highestBid}
              highestBidderId={highestBidderId}
              passedPlayerIds={passedPlayerIds}
              bidInput={bidInput}
              setBidInput={setBidInput}
              onBid={handleAuctionBid}
              onPass={handleAuctionPass}
              theme={theme}
              getPlayerDisplayName={getPlayerDisplayName}
            />
          ) : !showAnswer ? (
            <>
              <QuestionContent
                question={question}
                theme={theme}
                answeringPlayer={answeringPlayer || null}
                showAnswer={showAnswer}
                specialState={specialState}
                questionValue={questionValue}
                isSpeaking={isSpeaking}
                onSpeak={handleSpeakQuestion}
                t={t}
              />

              {/* Player Indicators (waiting for press) */}
              {!answeringPlayer && (
                <QuestionBuzzer 
                  players={players}
                  playersWhoAttempted={playersWhoAttempted}
                  onBuzz={(playerId) => {
                    if (!playersWhoAttempted.includes(playerId)) {
                      setAnsweringPlayerId(playerId);
                      setPlayerTimeLeft(15);
                      playSound('buzzer');
                    }
                  }}
                  theme={theme}
                />
              )}

              {/* Answer Input Interface */}
              {answeringPlayer && (
                <QuestionAnswerInput 
                  player={answeringPlayer}
                  playerInput={playerInput}
                  setPlayerInput={setPlayerInput}
                  onSubmit={handleSubmitAnswer}
                  isVerifying={isVerifying}
                  playerTimeLeft={playerTimeLeft}
                  theme={theme}
                  lang={lang}
                />
              )}
            </>
          ) : (
            <QuestionAnswerReveal 
              question={question}
              theme={theme}
            />
          )}
        </AnimatePresence>
      </div>
    </QuestionBackground>
    
    {devMode && (
        <div className={cn(
          "absolute bottom-4 right-4 p-4 rounded-xl border shadow-2xl backdrop-blur-md z-[60] max-w-sm pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-300",
          theme === 'light' 
            ? "bg-white/95 text-slate-900 border-slate-200/50 shadow-slate-200/50" 
            : "bg-slate-900/95 text-white border-slate-700/50"
        )}>
          <div className="flex items-center gap-2 mb-2">
            <span className={cn(
              "text-[10px] font-mono font-bold uppercase tracking-widest",
              theme === 'light' ? "text-emerald-600" : "text-emerald-400"
            )}>ANSWER</span>
          </div>
          <div className="font-bold text-xl leading-snug">{question.answer}</div>
        </div>
      )}
    </div>
  );
};
