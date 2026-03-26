import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { 
  Sun, 
  Moon, 
  Volume2, 
  VolumeX, 
  Globe 
} from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { HomeSettingsHeader } from './settings/HomeSettingsHeader';
import { HomeSettingsItem } from './settings/HomeSettingsItem';

interface HomeSettingsProps {
  isSettingsOpen: boolean;
  setIsSettingsOpen: (isOpen: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  lang: 'ru' | 'en';
  setLang: (lang: 'ru' | 'en') => void;
}

export const HomeSettings: React.FC<HomeSettingsProps> = ({
  isSettingsOpen,
  setIsSettingsOpen,
  theme,
  toggleTheme,
  soundEnabled,
  toggleSound,
  lang,
  setLang
}) => {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSettingsOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "relative w-full max-w-lg rounded-[2.5rem] border-4 border-b-[8px] shadow-2xl overflow-hidden",
              theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            )}
            transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
          >
            <div className="p-8 space-y-8">
              <HomeSettingsHeader title={t('settings.title')} onClose={() => setIsSettingsOpen(false)} />

              <div className="space-y-6">
                <HomeSettingsItem
                  title={t('settings.theme')}
                  description={t('settings.theme_desc')}
                  onClick={toggleTheme}
                  theme={theme}
                >
                  {theme === 'dark' ? (
                    <Sun className="w-7 h-7 text-yellow-400" />
                  ) : (
                    <Moon className="w-7 h-7 text-blue-600" />
                  )}
                </HomeSettingsItem>

                <HomeSettingsItem
                  title={t('settings.sound')}
                  description={t('settings.sound_desc')}
                  onClick={toggleSound}
                  theme={theme}
                >
                  {soundEnabled ? (
                    <Volume2 className="w-7 h-7 text-blue-500" />
                  ) : (
                    <VolumeX className="w-7 h-7 text-red-500" />
                  )}
                </HomeSettingsItem>

                <HomeSettingsItem
                  title={t('settings.language')}
                  description={lang === 'ru' ? 'Русский' : 'English'}
                  onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
                  theme={theme}
                >
                  <div className="flex flex-col items-center justify-center gap-0.5">
                    <Globe className="w-6 h-6 text-emerald-500" />
                    <span className="text-[10px] font-black uppercase text-emerald-500 leading-none">
                      {lang === 'ru' ? 'RUS' : 'ENG'}
                    </span>
                  </div>
                </HomeSettingsItem>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

