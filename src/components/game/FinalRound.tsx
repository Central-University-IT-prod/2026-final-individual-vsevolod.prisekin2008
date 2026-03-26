import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { profilesAtom, shopItemsAtom } from '@/store/game';
import { Button } from '@/components/ui/Button';
import { FinalRoundElimination } from './final/FinalRoundElimination';
import { FinalRoundBetting } from './final/FinalRoundBetting';
import { FinalRoundQuestion } from './final/FinalRoundQuestion';
import { FinalRoundReveal } from './final/FinalRoundReveal';
import { useFinalRoundLogic } from '@/hooks/game/useFinalRoundLogic';

interface FinalRoundProps {
  onFinish: () => void;
}

export const FinalRound: React.FC<FinalRoundProps> = ({ onFinish }) => {
  const theme = useAtomValue(themeAtom);
  const profiles = useAtomValue(profilesAtom);
  const shopItems = useAtomValue(shopItemsAtom);

  const {
    step,
    finalPlayers,
    categories,
    selectedQuestion,
    currentPlayer,
    currentBetPlayer,
    bettingPlayerIndex,
    currentBetInput,
    betError,
    isReady,
    timeLeft,
    isTimeUp,
    answers,
    activePlayerIndex,
    setCurrentBetInput,
    setBetError,
    setIsReady,
    handleEliminate,
    handleConfirmBet,
    handleAnswer,
    nextPlayer,
    validateBet
  } = useFinalRoundLogic(onFinish);

  // If no players with positive score, game is over
  if (finalPlayers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Игра завершена</h2>
        <p className="text-slate-500">Ни один игрок не набрал положительное количество баллов для участия в финале.</p>
        <Button
          onClick={onFinish}
          className="h-20 px-16 rounded-[2rem] bg-blue-600 hover:bg-blue-500 text-white text-xl font-black uppercase shadow-2xl shadow-blue-500/40 border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 mt-8"
        >
          Посмотреть итоги
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-6">
      <AnimatePresence mode="wait">
        {step === 'elimination' && (
          <FinalRoundElimination
            key="elimination"
            categories={categories}
            onEliminate={handleEliminate}
            theme={theme}
          />
        )}

        {step === 'betting' && currentBetPlayer && (
          <FinalRoundBetting
            key="betting"
            player={currentBetPlayer}
            category={selectedQuestion?.category || ''}
            profiles={profiles}
            shopItems={shopItems}
            currentBet={currentBetInput}
            betError={betError}
            onBetChange={(value) => {
              setCurrentBetInput(value);
              setBetError(validateBet(value, currentBetPlayer.score));
            }}
            onConfirmBet={handleConfirmBet}
            isLastPlayer={bettingPlayerIndex === finalPlayers.length - 1}
            theme={theme}
          />
        )}

        {step === 'question' && (
          <FinalRoundQuestion
            key="question"
            player={currentPlayer}
            question={selectedQuestion!}
            isReady={isReady}
            onReady={() => setIsReady(true)}
            timeLeft={timeLeft}
            isTimeUp={isTimeUp}
            currentAnswer={answers[currentPlayer.id] || ''}
            onAnswerChange={(value) => handleAnswer(currentPlayer.id, value)}
            onNextPlayer={nextPlayer}
            isLastPlayer={activePlayerIndex === finalPlayers.length - 1}
            profiles={profiles}
            shopItems={shopItems}
            theme={theme}
          />
        )}

        {step === 'reveal' && (
          <FinalRoundReveal
            key="reveal"
            answer={selectedQuestion?.answer || ''}
            onFinish={onFinish}
            theme={theme}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
