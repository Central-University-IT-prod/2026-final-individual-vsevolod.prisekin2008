import { describe, it, expect } from 'vitest';
import { formatQuestionValue, getRandomDelay } from '@/utils/game/formatting';

describe('formatQuestionValue', () => {
  it('should convert number to string', () => {
    expect(formatQuestionValue(100)).toBe('100');
    expect(formatQuestionValue(0)).toBe('0');
  });
});

describe('getRandomDelay', () => {
  it('should return a number within range', () => {
    const min = 10;
    const max = 20;
    const result = getRandomDelay(min, max);
    expect(result).toBeGreaterThanOrEqual(min);
    expect(result).toBeLessThanOrEqual(max);
  });

  it('should handle same min and max', () => {
    const min = 10;
    const max = 10;
    const result = getRandomDelay(min, max);
    expect(result).toBe(10);
  });
});
