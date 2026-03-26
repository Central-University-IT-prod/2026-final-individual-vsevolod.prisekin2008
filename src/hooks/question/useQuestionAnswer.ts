import { useCallback } from 'react';
import type { Question } from '@/types/game';

export const useQuestionAnswer = () => {
  const normalizeAnswer = (value: string) => {
    return value
      .trim()
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/\s+/g, ' ');
  };

  const levenshteinDistance = (a: string, b: string) => {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  };

  const isAnswerCorrectFuzzy = useCallback((inputRaw: string, question: Question) => {
    const input = normalizeAnswer(inputRaw);
    if (!input) return false;

    const expected = normalizeAnswer(question.answer);
    const alternatives = question.acceptedAnswers?.map(normalizeAnswer) ?? [];
    const candidates = [expected, ...alternatives].filter(Boolean);

    if (candidates.some(c => c === input)) return true;

    return candidates.some(candidate => {
      const maxLen = Math.max(candidate.length, input.length);
      if (maxLen === 0) return false;
      const dist = levenshteinDistance(candidate, input);
      const similarity = 1 - dist / maxLen;
      const threshold = maxLen <= 4 ? 0.6 : 0.8;
      return similarity >= threshold;
    });
  }, []);

  return {
    isAnswerCorrectFuzzy
  };
};
