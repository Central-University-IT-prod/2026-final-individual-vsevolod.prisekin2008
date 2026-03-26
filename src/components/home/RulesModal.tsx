import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, Trophy, Zap, Brain } from 'lucide-react';
import { useSound } from '@/hooks/useSound';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'ru' | 'en';
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose, lang }) => {
  const { playSound } = useSound();

  const handleClose = () => {
    playSound('click2');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl z-50 border border-gray-100 dark:border-gray-700 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6 sticky top-0 bg-white dark:bg-gray-800 z-10 pb-4 border-b border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-xl text-blue-600 dark:text-blue-400">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {lang === 'ru' ? 'Правила игры' : 'Game Rules'}
                </h2>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30">
                <h3 className="flex items-center gap-2 font-bold text-blue-700 dark:text-blue-400 mb-2">
                  <Brain className="w-5 h-5" />
                  {lang === 'ru' ? 'Ход игры' : 'Gameplay'}
                </h3>
                <p className="text-blue-800 dark:text-blue-300 text-sm leading-relaxed">
                  {lang === 'ru' 
                    ? 'Игра состоит из 4 раундов и финала. В каждом раунде вы выбираете категорию и сложность вопроса. За правильные ответы начисляются очки, за неправильные - вычитаются.'
                    : 'The game consists of 4 rounds and a final. In each round, you choose a category and difficulty. Correct answers earn points, incorrect ones deduct them.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/30">
                  <h3 className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-400 mb-2">
                    <Trophy className="w-5 h-5" />
                    {lang === 'ru' ? 'Финал' : 'The Final'}
                  </h3>
                  <p className="text-amber-800 dark:text-amber-300 text-sm leading-relaxed">
                    {lang === 'ru'
                      ? 'В финал проходят игроки с положительным балансом. Вы сможете делать ставки и убирать темы, которые вам не нравятся.'
                      : 'Players with a positive balance advance to the final. You can place bets and eliminate topics you don\'t like.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-900/30">
                  <h3 className="flex items-center gap-2 font-bold text-purple-700 dark:text-purple-400 mb-2">
                    <Zap className="w-5 h-5" />
                    {lang === 'ru' ? 'Бонусы' : 'Bonuses'}
                  </h3>
                  <p className="text-purple-800 dark:text-purple-300 text-sm leading-relaxed">
                    {lang === 'ru'
                      ? 'Используйте заработанные монеты в магазине для покупки аватаров и визуальных эффектов.'
                      : 'Use earned coins in the shop to buy avatars and visual effects.'}
                  </p>
                </div>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed pl-4 border-l-2 border-gray-200 dark:border-gray-700">
                <p>
                  {lang === 'ru'
                    ? 'Цель игры - набрать максимальное количество очков и победить соперников своими знаниями JavaScript.'
                    : 'The goal is to score maximum points and defeat opponents with your JavaScript knowledge.'}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
