import { type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Moon, Sun, Volume2, VolumeX, Globe, RotateCcw } from 'lucide-react';
import { useSound } from '@/hooks/useSound';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'ru' | 'en';
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onToggleLanguage: () => void;
  onResetProgress: () => void;
}

export const SettingsModal: FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  lang,
  theme,
  soundEnabled,
  onToggleTheme,
  onToggleSound,
  onToggleLanguage,
  onResetProgress
}) => {
  const { playSound } = useSound();

  const handleAction = (action: () => void) => {
    playSound('click2');
    action();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl z-50 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {lang === 'ru' ? 'Настройки' : 'Settings'}
              </h2>
              <button
                onClick={() => handleAction(onClose)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg text-blue-600 dark:text-blue-400">
                    {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    {lang === 'ru' ? 'Тема' : 'Theme'}
                  </span>
                </div>
                <button
                  onClick={() => handleAction(onToggleTheme)}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-gray-600 shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:shadow-md transition-all"
                >
                  {theme === 'dark' 
                    ? (lang === 'ru' ? 'Темная' : 'Dark')
                    : (lang === 'ru' ? 'Светлая' : 'Light')}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/50 rounded-lg text-purple-600 dark:text-purple-400">
                    {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    {lang === 'ru' ? 'Звук' : 'Sound'}
                  </span>
                </div>
                <button
                  onClick={() => handleAction(onToggleSound)}
                  className={`px-4 py-2 rounded-xl shadow-sm text-sm font-medium transition-all ${
                    soundEnabled
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                  }`}
                >
                  {soundEnabled 
                    ? (lang === 'ru' ? 'Вкл' : 'On')
                    : (lang === 'ru' ? 'Выкл' : 'Off')}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/50 rounded-lg text-orange-600 dark:text-orange-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    {lang === 'ru' ? 'Язык' : 'Language'}
                  </span>
                </div>
                <button
                  onClick={() => handleAction(onToggleLanguage)}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-gray-600 shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:shadow-md transition-all"
                >
                  {lang === 'ru' ? 'Русский' : 'English'}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-red-50 dark:bg-red-900/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg text-red-600 dark:text-red-400">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    {lang === 'ru' ? 'Сброс' : 'Reset'}
                  </span>
                </div>
                <button
                  onClick={() => handleAction(onResetProgress)}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-gray-600 shadow-sm text-sm font-medium text-red-600 dark:text-red-400 hover:shadow-md transition-all border border-red-100 dark:border-red-900/30"
                >
                  {lang === 'ru' ? 'Сбросить' : 'Reset'}
                </button>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Version 2.4.0 • Build 2024
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
