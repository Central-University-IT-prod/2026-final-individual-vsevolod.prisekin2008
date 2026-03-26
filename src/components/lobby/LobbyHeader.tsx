import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useSound } from '@/hooks/useSound';

interface LobbyHeaderProps {
  theme: 'light' | 'dark';
}

export const LobbyHeader: React.FC<LobbyHeaderProps> = ({ theme }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { playSound } = useSound();

  return (
    <>
      <div className="fixed top-4 left-4 sm:top-6 sm:left-6 z-50">
        <button
          onClick={() => {
            playSound('click2');
            navigate('/');
          }}
          className="inline-flex items-center justify-center font-medium duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] hover:bg-[var(--border-color)] h-10 w-10 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl border-2 shadow-lg hover:scale-105 active:scale-95 transition-all bg-[var(--bg-color)] border-[var(--border-color)]"
          aria-label={t('common.back')}
        >
          <ArrowLeft className="w-5 h-5 sm:w-7 sm:h-7 text-[var(--text-color)]" />
        </button>
      </div>

      <div className="text-center space-y-2 sm:space-y-4">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase leading-none">
          {t('lobby.lobby_title')} <span className={cn(
            theme === 'dark' 
              ? "text-amber-400" 
              : "text-[var(--brand-color)]"
          )}>{t('lobby.lobby_subtitle')}</span>
        </h1>
        <p className="text-sm sm:text-xl text-[var(--text-color)] font-medium">{t('lobby.lobby_desc')}</p>
      </div>
    </>
  );
};
