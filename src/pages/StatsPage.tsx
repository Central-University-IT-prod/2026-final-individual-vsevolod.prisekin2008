import React from 'react';
import { cn } from '@/utils/cn';
import { StatsHeader } from '@/components/stats/StatsHeader';
import { StatsOverview } from '@/components/stats/StatsOverview';
import { StatsHistory } from '@/components/stats/StatsHistory';
import { GameDetailsModal } from '@/components/stats/GameDetailsModal';
import { useStatsLogic } from '@/hooks/useStatsLogic';

export const StatsPage: React.FC = () => {
  const {
    t,
    lang,
    isDark,
    displayHistory,
    totalGames,
    bestGame,
    lastGame,
    devHistory,
    selectedGame,
    setSelectedGame,
    handleGenerateDevData,
    handleResetStats,
    profiles
  } = useStatsLogic();

  return (
    <div
      className={cn(
        'min-h-screen px-6 py-10',
        isDark ? 'bg-slate-950 text-slate-50' : 'bg-slate-50 text-slate-900'
      )}
    >
      <div className="max-w-6xl mx-auto">
        <StatsHeader
          onReset={handleResetStats}
          onGenerate={handleGenerateDevData}
          hasDevData={!!devHistory}
        />
      </div>

      <div className="max-w-6xl mx-auto pt-10 md:pt-16">
        {displayHistory.length === 0 ? (
          <div
            className={cn(
              'mt-8 rounded-[2.5rem] border-4 border-b-[8px] px-8 py-16 flex flex-col items-center justify-center text-center shadow-xl',
              isDark
                ? 'bg-slate-900/60 border-slate-800'
                : 'bg-white border-slate-200'
            )}
          >
            <p className="text-sm md:text-base font-medium mb-2">
              {t('stats.empty_title')}
            </p>
            <p
              className={cn(
                'text-xs md:text-sm mb-4',
                isDark ? 'text-slate-400' : 'text-slate-500'
              )}
            >
              {t('stats.empty_desc')}
            </p>
          </div>
        ) : (
          <>
            <StatsOverview
              totalGames={totalGames}
              bestGame={bestGame}
              lastGame={lastGame ? { date: lastGame.date, players: lastGame.players.length } : null}
            />

            <StatsHistory
              history={displayHistory}
              profiles={profiles}
              onSelectGame={setSelectedGame}
              lang={lang}
            />
          </>
        )}
      </div>

      <GameDetailsModal
        game={selectedGame}
        onClose={() => setSelectedGame(null)}
        profiles={profiles}
        lang={lang}
      />
    </div>
  );
};
