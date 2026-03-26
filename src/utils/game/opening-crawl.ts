import type { Player } from '@/types/game';

type TFunction = (key: string, params?: Record<string, string | number>) => string;

export const getOpeningCrawlText = (
  winner: Player | undefined,
  runnerUp: Player | undefined,
  winnerName: string,
  t: TFunction
) => {

  if (!winner) return {
    title: t('credits.episode_iv'),
    subtitle: t('credits.system_failure'),
    text: t('credits.empty_archives')
  };

  const scoreDiff = runnerUp ? winner.score - runnerUp.score : 0;
  
  // Helper to generate a random funny "achievement" for the winner
  const getWinnerAchievement = () => {
    const achievements = [
      t('credits.achievements.yoda'),
      t('credits.achievements.han'),
      t('credits.achievements.midi'),
      t('credits.achievements.palpatine'),
      t('credits.achievements.jabba'),
      t('credits.achievements.r2d2'),
      t('credits.achievements.chewbacca')
    ];
    return achievements[Math.floor(Math.random() * achievements.length)];
  };

  const winnerAchievement = getWinnerAchievement();
  const randomEpisode = Math.floor(Math.random() * 9) + 1;

  // Scenario 4: High Score (> 10000)
  if (winner.score > 10000) {
     return {
      title: `${t('credits.episode_iv').split(':')[0]} ${randomEpisode}: ${t('credits.galactic_legend')}`,
      subtitle: t('credits.unlimited_power'),
      text: t('credits.grandmaster_level', { name: winnerName })
    };
  }

  // Scenario 1: Crushing Victory (Diff > 3000)
  if (runnerUp && scoreDiff > 3000) {
    return {
      title: `${t('credits.episode_iv').split(':')[0]} ${randomEpisode}: ${t('credits.total_domination')}`,
      subtitle: t('credits.empire_strikes_back'),
      text: t('credits.crushing_victory', { name: winnerName, diff: scoreDiff, achievement: winnerAchievement })
    };
  }

  // Scenario 2: Negative/Low Score (Winner < 1000)
  if (winner.score < 1000) {
    return {
      title: `${t('credits.episode_iv').split(':')[0]} ${randomEpisode}: ${t('credits.phantom_menace')}`,
      subtitle: t('credits.mid_score_crisis'),
      text: t('credits.hard_times', { name: winnerName })
    };
  }

  // Scenario 3: Close Battle (Diff < 1000)
  if (runnerUp && scoreDiff < 1000 && scoreDiff >= 0) {
    return {
      title: `${t('credits.episode_iv').split(':')[0]} ${randomEpisode}: ${t('credits.battle_of_yavin')}`,
      subtitle: t('credits.brink_of_failure'),
      text: t('credits.close_call', { name: winnerName, diff: scoreDiff })
    };
  }

  // Default Scenario
  return {
    title: `${t('credits.episode_iv').split(':')[0]} ${randomEpisode}: ${t('credits.return_of_jedi')}`,
    subtitle: t('credits.new_legend'),
    text: t('credits.balance_restored', { name: winnerName, achievement: winnerAchievement })
  };
};
