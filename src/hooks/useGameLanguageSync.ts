import { useEffect } from 'react';
import { useAtom } from 'jotai';
import {
  gameDataAtom,
  gameRoundsAtom,
  finalQuestionsAtom,
  currentQuestionAtom,
  QUESTIONS_RU,
  QUESTIONS_EN,
} from '@/store/game';
import { languageAtom } from '@/store/language';
import {
  translateGameData,
  translateRounds,
  findQuestionInTarget,
} from '@/utils/game-helpers';

export const useGameLanguageSync = () => {
  const [lang] = useAtom(languageAtom);
  const [gameData, setGameData] = useAtom(gameDataAtom);
  const [rounds, setRounds] = useAtom(gameRoundsAtom);
  const [finalQuestions, setFinalQuestions] = useAtom(finalQuestionsAtom);
  const [currentQuestion, setCurrentQuestion] = useAtom(currentQuestionAtom);

  useEffect(() => {
    if (lang === 'ru') {
      const isEnContent = gameData.categoriesPool?.[0]?.title === 'JS Basics';
      if (isEnContent) {
        setGameData(translateGameData(gameData, QUESTIONS_RU, QUESTIONS_EN));
        
        if (rounds.length > 0) {
          setRounds(translateRounds(rounds, QUESTIONS_RU));
        }
        
        if (currentQuestion) {
          const translatedQ = findQuestionInTarget(currentQuestion.id, QUESTIONS_RU);
          if (translatedQ) {
            const newSubQuestions = currentQuestion.subQuestions?.map((subQ, idx) => {
              const targetSubQ = translatedQ.subQuestions?.[idx];
              if (targetSubQ) {
                return {
                  ...subQ,
                  text: targetSubQ.text,
                  answer: targetSubQ.answer,
                };
              }
              return subQ;
            });

            setCurrentQuestion({
              ...currentQuestion,
              text: translatedQ.text,
              answer: translatedQ.answer,
              subQuestions: newSubQuestions,
            });
          }
        }
      }
    } else if (lang === 'en') {
      const isRuContent = gameData.categoriesPool?.[0]?.title === 'Основы JS';
      if (isRuContent) {
        setGameData(translateGameData(gameData, QUESTIONS_EN, QUESTIONS_RU));
        
        if (rounds.length > 0) {
          setRounds(translateRounds(rounds, QUESTIONS_EN));
        }
        
        if (currentQuestion) {
          const translatedQ = findQuestionInTarget(currentQuestion.id, QUESTIONS_EN);
          if (translatedQ) {
            const newSubQuestions = currentQuestion.subQuestions?.map((subQ, idx) => {
              const targetSubQ = translatedQ.subQuestions?.[idx];
              if (targetSubQ) {
                return {
                  ...subQ,
                  text: targetSubQ.text,
                  answer: targetSubQ.answer,
                };
              }
              return subQ;
            });

            setCurrentQuestion({
              ...currentQuestion,
              text: translatedQ.text,
              answer: translatedQ.answer,
              subQuestions: newSubQuestions,
            });
          }
        }
      }
    }
  }, [lang, gameData, rounds, currentQuestion, finalQuestions, setGameData, setRounds, setCurrentQuestion, setFinalQuestions]);
};
