import { describe, it, expect, vi } from 'vitest';
import { getOpeningCrawlText, getPlayerTitle } from '@/utils/game/credits-helpers';
import type { Player } from '@/types/game';

// Mock translation function
const t = vi.fn((key: string, params?: Record<string, string | number>) => {
  if (key === 'credits.ranks.grandmaster') return 'Jedi Grandmaster';
  if (key === 'credits.ranks.knight') return 'Jedi Knight';
  if (key === 'credits.ranks.padawan') return 'Padawan';
  if (key === 'credits.ranks.jarjar') return 'Jar Jar Binks Supporter';
  if (key === 'credits.ranks.youngling') return 'Youngling';
  if (key === 'credits.ranks.sith_apprentice') return 'Sith Apprentice';
  if (key === 'credits.ranks.tatooine') return 'Tatooine Resident';
  
  // Opening crawl mocks
  if (key === 'credits.episode_iv') return 'EPISODE IV: A NEW HOPE';
  if (key === 'credits.system_failure') return 'SYSTEM FAILURE';
  if (key === 'credits.empty_archives') return 'The galactic archives are empty...';
  if (key === 'credits.galactic_legend') return 'GALACTIC LEGEND';
  if (key === 'credits.unlimited_power') return 'UNLIMITED POWER';
  if (key === 'credits.grandmaster_level') return `The galaxy stands in awe. ${params?.name} has scored over 10,000 points!`;
  if (key === 'credits.total_domination') return 'TOTAL DOMINATION';
  if (key === 'credits.empire_strikes_back') return 'THE EMPIRE STRIKES BACK';
  if (key === 'credits.crushing_victory') return `Attention all stations! ${params?.name} has usurped the pedestal.`;
  if (key === 'credits.phantom_menace') return 'THE PHANTOM MENACE';
  if (key === 'credits.mid_score_crisis') return 'MID-SCORE CRISIS';
  if (key === 'credits.hard_times') return `Hard times have come for the Republic. ${params?.name} barely scraped together enough points.`;
  if (key === 'credits.battle_of_yavin') return 'BATTLE OF YAVIN';
  if (key === 'credits.brink_of_failure') return 'ON THE BRINK OF FAILURE';
  if (key === 'credits.close_call') return `Memo: Valium supplies are running low. ${params?.name} snatched victory.`;
  if (key === 'credits.return_of_jedi') return 'RETURN OF THE JEDI';
  if (key === 'credits.new_legend') return 'A NEW LEGEND';
  if (key === 'credits.balance_restored') return `The balance of the Force has been restored. ${params?.name} has proven their superiority.`;
  
  if (key.startsWith('credits.achievements.')) return 'Achievement Unlocked';

  return key;
});

const createPlayer = (id: string, name: string, score: number): Player => ({
  id,
  name,
  score,
  key: id,
  color: '#000000',
  profileId: undefined, 
});

describe('getPlayerTitle', () => {
  it('should return correct titles for winner', () => {
    expect(getPlayerTitle(12000, 1, true, t)).toBe('Jedi Grandmaster');
    expect(getPlayerTitle(6000, 1, true, t)).toBe('Jedi Knight');
    expect(getPlayerTitle(3000, 1, true, t)).toBe('Padawan');
  });

  it('should return correct titles for non-winners', () => {
    expect(getPlayerTitle(-100, 2, false, t)).toBe('Jar Jar Binks Supporter');
    expect(getPlayerTitle(500, 2, false, t)).toBe('Youngling');
    expect(getPlayerTitle(2000, 2, false, t)).toBe('Sith Apprentice');
    expect(getPlayerTitle(2000, 3, false, t)).toBe('Tatooine Resident');
  });
});

describe('getOpeningCrawlText', () => {
  describe('English Language (en)', () => {
    it('should return default scenario for standard victory', () => {
      const winner = createPlayer('1', 'Winner', 5000);
      const runnerUp = createPlayer('2', 'RunnerUp', 3000); // Diff 2000
      
      const result = getOpeningCrawlText(winner, runnerUp, 'Winner', t);
      
      expect(result.title).toContain('EPISODE');
      expect(result.title).toContain('RETURN OF THE JEDI');
      expect(result.subtitle).toBe('A NEW LEGEND');
      expect(result.text).toContain('The balance of the Force has been restored');
    });

    it('should return "Crushing Victory" scenario when diff > 3000', () => {
      const winner = createPlayer('1', 'Winner', 8000);
      const runnerUp = createPlayer('2', 'RunnerUp', 4000); // Diff 4000
      
      const result = getOpeningCrawlText(winner, runnerUp, 'Winner', t);
      
      expect(result.title).toContain('TOTAL DOMINATION');
      expect(result.subtitle).toBe('THE EMPIRE STRIKES BACK');
      expect(result.text).toContain('Attention all stations!');
    });

    it('should return "Close Battle" scenario when diff < 1000', () => {
      const winner = createPlayer('1', 'Winner', 5000);
      const runnerUp = createPlayer('2', 'RunnerUp', 4500); // Diff 500
      
      const result = getOpeningCrawlText(winner, runnerUp, 'Winner', t);
      
      expect(result.title).toContain('BATTLE OF YAVIN');
      expect(result.subtitle).toBe('ON THE BRINK OF FAILURE');
      expect(result.text).toContain('Memo: Valium supplies are running low');
    });

    it('should return "Low Score" scenario when winner score < 1000', () => {
      const winner = createPlayer('1', 'Winner', 500);
      const runnerUp = createPlayer('2', 'RunnerUp', 100);
      
      const result = getOpeningCrawlText(winner, runnerUp, 'Winner', t);
      
      expect(result.title).toContain('THE PHANTOM MENACE');
      expect(result.subtitle).toBe('MID-SCORE CRISIS');
      expect(result.text).toContain('Hard times have come for the Republic');
    });
    
    it('should return "High Score" scenario when winner score > 10000', () => {
      const winner = createPlayer('1', 'Winner', 12000);
      const runnerUp = createPlayer('2', 'RunnerUp', 5000);
      
      const result = getOpeningCrawlText(winner, runnerUp, 'Winner', t);
      
      expect(result.title).toContain('GALACTIC LEGEND');
      expect(result.subtitle).toBe('UNLIMITED POWER');
      expect(result.text).toContain('The galaxy stands in awe');
    });

    it('should return fallback when no winner provided', () => {
      const result = getOpeningCrawlText(undefined, undefined, '', t);
      
      expect(result.title).toBe('EPISODE IV: A NEW HOPE');
      expect(result.subtitle).toBe('SYSTEM FAILURE');
      expect(result.text).toBe('The galactic archives are empty...');
    });
  });
});
