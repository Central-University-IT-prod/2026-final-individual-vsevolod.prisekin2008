import React from 'react';
import { useAtomValue } from 'jotai';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { useTranslation } from '@/hooks/useTranslation';

interface StatsOverviewProps {
  totalGames: number;
  bestGame: { score: number; player: string } | null;
  lastGame: { date: string; players: number } | null;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({
  totalGames,
  bestGame,
  lastGame,
}) => {
  const { t } = useTranslation();
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card
        className={cn(
          'border-2 border-b-4 transform transition-all hover:translate-y-[-2px]',
          isDark
            ? 'bg-slate-900/50 border-slate-800'
            : 'bg-white border-slate-100'
        )}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-black uppercase tracking-widest opacity-60">
            {t('stats.total_games')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-black tracking-tighter">
            {totalGames}
          </div>
        </CardContent>
      </Card>

      <Card
        className={cn(
          'border-2 border-b-4 transform transition-all hover:translate-y-[-2px]',
          isDark
            ? 'bg-slate-900/50 border-slate-800'
            : 'bg-white border-slate-100'
        )}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-black uppercase tracking-widest opacity-60">
            {t('stats.best_result')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-black tracking-tighter">
            {bestGame ? bestGame.score : '-'}
          </div>
          {bestGame && (
            <div className="text-xs font-bold opacity-50 mt-1 uppercase tracking-wider">
              {t('stats.by')} {bestGame.player}
            </div>
          )}
        </CardContent>
      </Card>

      <Card
        className={cn(
          'border-2 border-b-4 transform transition-all hover:translate-y-[-2px]',
          isDark
            ? 'bg-slate-900/50 border-slate-800'
            : 'bg-white border-slate-100'
        )}
      >
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-black uppercase tracking-widest opacity-60">
            {t('stats.last_game')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-black tracking-tighter">
            {lastGame ? new Date(lastGame.date).toLocaleDateString() : '-'}
          </div>
          {lastGame && (
            <div className="text-xs font-bold opacity-50 mt-1 uppercase tracking-wider">
              {lastGame.players} {t('stats.players')}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
