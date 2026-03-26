import { type FC } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Edit3, 
  ShoppingBag, 
  Trophy, 
  Zap,
  Sparkles
} from 'lucide-react';
import { useSound } from '@/hooks/useSound';
import type { NavigateFunction } from 'react-router-dom';

interface HomeMenuProps {
  onStartGame: () => void;
  navigate: NavigateFunction;
  lang: 'ru' | 'en';
}

export const HomeMenu: FC<HomeMenuProps> = ({ onStartGame, navigate, lang }) => {
  const { playSound } = useSound();
  const menuItems = [
    {
      icon: Play,
      label: lang === 'ru' ? 'Начать игру' : 'Start Game',
      desc: lang === 'ru' ? 'Классический режим' : 'Classic Mode',
      action: onStartGame,
      primary: true,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: Edit3,
      label: lang === 'ru' ? 'Редактор' : 'Editor',
      desc: lang === 'ru' ? 'Создать вопросы' : 'Create Questions',
      action: () => {
        navigate('/editor');
      },
      primary: false,
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: ShoppingBag,
      label: lang === 'ru' ? 'Магазин' : 'Shop',
      desc: lang === 'ru' ? 'Купить улучшения' : 'Buy Upgrades',
      action: () => {
        navigate('/shop');
      },
      primary: false,
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: Trophy,
      label: lang === 'ru' ? 'Статистика' : 'Stats',
      desc: lang === 'ru' ? 'Ваш прогресс' : 'Your Progress',
      action: () => {
        navigate('/profiles');
      },
      primary: false,
      color: 'from-green-500 to-emerald-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      {menuItems.map((item, index) => (
        <motion.button
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => {
            playSound('click2');
            item.action();
          }}
          className={`relative group p-6 rounded-2xl text-left transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
            item.primary
              ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-500/20'
              : 'bg-white dark:bg-gray-800 hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-black/20 border border-gray-100 dark:border-gray-700'
          }`}
        >
          {item.primary && (
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles className="w-24 h-24 transform rotate-12" />
            </div>
          )}
          
          <div className="relative flex items-start justify-between">
            <div>
              <div className={`p-3 rounded-xl mb-4 inline-block ${
                item.primary 
                  ? 'bg-white/10 backdrop-blur-sm' 
                  : `bg-gradient-to-br ${item.color} bg-opacity-10`
              }`}>
                <item.icon className={`w-6 h-6 ${
                  item.primary ? 'text-white' : 'text-gray-700 dark:text-white'
                }`} />
              </div>
              <h3 className={`text-xl font-bold mb-1 ${
                item.primary ? 'text-white' : 'text-gray-900 dark:text-white'
              }`}>
                {item.label}
              </h3>
              <p className={`text-sm ${
                item.primary ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
              }`}>
                {item.desc}
              </p>
            </div>
          </div>
        </motion.button>
      ))}

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        onClick={() => {
          playSound('click2');
          navigate('/blitz');
        }}
        className="col-span-1 md:col-span-2 relative overflow-hidden group p-6 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-xl shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
      >
        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-white">
                {lang === 'ru' ? 'Блиц-режим' : 'Blitz Mode'}
              </h3>
              <p className="text-blue-50">
                {lang === 'ru' ? 'Быстрые вопросы на время' : 'Fast-paced timed questions'}
              </p>
            </div>
          </div>
          <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-bold text-white">
            NEW
          </div>
        </div>
      </motion.button>
    </div>
  );
};
