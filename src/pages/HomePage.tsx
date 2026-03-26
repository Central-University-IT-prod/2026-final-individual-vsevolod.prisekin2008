import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { themeAtom, soundEnabledAtom } from '@/store/ui';
import { languageAtom } from '@/store/language';
import { useTranslation } from '@/hooks/useTranslation';
import { 
  Play, 
  Users, 
  ShoppingBag, 
  BarChart3, 
  Settings,
  HelpCircle
} from 'lucide-react';
import { initAudio, useSound } from '@/hooks/useSound';
import { HomeTitle } from '@/components/home/HomeTitle';
import { HomeMenuGrid, type MenuItem } from '@/components/home/HomeMenuGrid';
import { HomeSettings } from '@/components/home/HomeSettings';
import { useGameContentSync } from '@/hooks/useGameContentSync';
import { startOnboardingAtom, isOnboardingActiveAtom, onboardingStepIndexAtom } from '@/store/onboarding';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useAtom(themeAtom);
  const [soundEnabled, setSoundEnabled] = useAtom(soundEnabledAtom);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
  const { t } = useTranslation();
  const [lang, setLang] = useAtom(languageAtom);
  const [isActive] = useAtom(isOnboardingActiveAtom);
  const [currentStepIndex] = useAtom(onboardingStepIndexAtom);
  const [, startOnboarding] = useAtom(startOnboardingAtom);
  const { playSound } = useSound();

  // Play menu music on mount with robust autoplay handling
  React.useEffect(() => {
    let cleanupListeners: (() => void) | undefined;

    const attemptPlay = async () => {
      try {
        const p = playSound('menu_music', { loop: true });
        if (p) await p;
      } catch {
        // Autoplay failed, wait for interaction
        const handleInteraction = () => {
          playSound('menu_music', { loop: true });
          cleanupListeners?.();
        };

        const removeListeners = () => {
          document.removeEventListener('click', handleInteraction);
          document.removeEventListener('keydown', handleInteraction);
          document.removeEventListener('touchstart', handleInteraction);
          cleanupListeners = undefined;
        };

        document.addEventListener('click', handleInteraction);
        document.addEventListener('keydown', handleInteraction);
        document.addEventListener('touchstart', handleInteraction);
        cleanupListeners = removeListeners;
      }
    };

    // Small delay to allow audio context to initialize if possible
    const timer = setTimeout(attemptPlay, 100);

    return () => {
      clearTimeout(timer);
      cleanupListeners?.();
    };
  }, [playSound]);

  // Auto-open settings if onboarding step requires it
  React.useEffect(() => {
    if (isActive && currentStepIndex === 7) { // 7 is settings step index (see Onboarding.tsx)
      setIsSettingsOpen(true);
    } else if (isActive && currentStepIndex !== 7) {
      setIsSettingsOpen(false);
    }
  }, [isActive, currentStepIndex]);

  useGameContentSync();

  // Инициализируем аудио при первом взаимодействии
  const handleStartGame = () => {
    initAudio();
    navigate('/lobby');
  };

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleSound = () => setSoundEnabled(prev => !prev);

  const menuItems = [
    {
      id: 'play',
      title: t('home.play'),
      description: t('home.play_desc'),
      icon: Play,
      color: 'bg-blue-600',
      path: '/lobby',
      large: true,
      onClick: handleStartGame
    },
    {
      id: 'profiles',
      title: t('home.profile'),
      description: t('home.profile_desc'),
      icon: Users,
      color: 'bg-purple-600',
      path: '/profiles'
    },
    {
      id: 'shop',
      title: t('home.shop'),
      description: t('home.shop_desc'),
      icon: ShoppingBag,
      color: 'bg-yellow-500',
      path: '/shop'
    },
    {
      id: 'stats',
      title: t('home.stats'),
      description: t('home.stats_desc'),
      icon: BarChart3,
      color: 'bg-emerald-500',
      path: '/stats'
    },
    {
      id: 'settings',
      title: t('home.settings'),
      description: t('home.settings_desc'),
      icon: Settings,
      color: 'bg-slate-500',
      path: '#settings',
      onClick: () => setIsSettingsOpen(true)
    }
  ];

  const handleItemClick = (item: MenuItem) => {
    playSound('click2');
    if (item.onClick) {
      item.onClick();
    } else {
      navigate(item.path);
    }
  };

  return (
    <div className="relative min-h-screen p-4 sm:p-8 md:p-12 lg:p-16 flex flex-col items-center justify-center font-raleway">
      <div className="w-full max-w-7xl mx-auto space-y-8 sm:space-y-16 relative z-10">
        <HomeTitle t={t} theme={theme} />
        <HomeMenuGrid menuItems={menuItems} theme={theme} handleItemClick={handleItemClick} />
      </div>

      <HomeSettings
        isSettingsOpen={isSettingsOpen}
        setIsSettingsOpen={setIsSettingsOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
        lang={lang}
        setLang={setLang}
      />

      <button
        onClick={() => {
          playSound('click2');
          startOnboarding();
        }}
        className="fixed bottom-4 right-4 z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        title={t('common.help') || "Обучение"}
      >
        <HelpCircle className="w-6 h-6" />
      </button>
    </div>
  );
};
