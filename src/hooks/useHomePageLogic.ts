import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { gameStatusAtom } from '@/store/game';
import { themeAtom, soundEnabledAtom } from '@/store/ui';
import { languageAtom } from '@/store/language';
import { useSound } from '@/hooks/useSound';
import { useGameLanguageSync } from '@/hooks/useGameLanguageSync';

export const useHomePageLogic = () => {
  const navigate = useNavigate();
  const [gameStatus, setGameStatus] = useAtom(gameStatusAtom);
  const [theme, setTheme] = useAtom(themeAtom);
  const [soundEnabled, setSoundEnabled] = useAtom(soundEnabledAtom);
  const [lang, setLang] = useAtom(languageAtom);
  const { playSound } = useSound();
  
  // Custom hook for language synchronization
  useGameLanguageSync();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isRulesOpen, setIsRulesOpen] = useState(false);

  const handleStartGame = () => {
    playSound('special'); // using 'special' instead of 'click' as click is not in SoundType
    setGameStatus('lobby');
    navigate('/lobby');
  };

  const toggleTheme = () => {
    playSound('special');
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleSound = () => {
    playSound('special');
    setSoundEnabled(prev => !prev);
  };

  const toggleLanguage = () => {
    playSound('special');
    setLang(lang === 'ru' ? 'en' : 'ru');
  };

  const resetProgress = () => {
    playSound('special');
    if (window.confirm(lang === 'ru' ? 'Вы уверены? Весь прогресс будет сброшен.' : 'Are you sure? All progress will be lost.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return {
    gameStatus,
    theme,
    soundEnabled,
    lang,
    isSettingsOpen,
    setIsSettingsOpen,
    isRulesOpen,
    setIsRulesOpen,
    handleStartGame,
    toggleTheme,
    toggleSound,
    toggleLanguage,
    resetProgress,
    navigate
  };
};
