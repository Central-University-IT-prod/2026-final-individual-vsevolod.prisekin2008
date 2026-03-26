import { describe, it, expect } from 'vitest';
import { cn } from '@/utils/cn';

describe('cn utility', () => {
  it('should merge classes', () => {
    expect(cn('class1', 'class2')).toBe('class1 class2');
  });

  it('should handle conditionals', () => {
    const isFalse = false;
    expect(cn('class1', isFalse && 'class2', 'class3')).toBe('class1 class3');
  });

  it('should resolve tailwind conflicts', () => {
    expect(cn('p-4', 'p-2')).toBe('p-2');
  });
});
