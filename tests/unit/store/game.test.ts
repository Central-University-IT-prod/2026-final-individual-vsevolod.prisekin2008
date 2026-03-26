import { describe, it, expect, beforeEach } from 'vitest';
import { createStore } from 'jotai';
import { gameStatusAtom, questionTimeLeftAtom } from '@/store/game';

describe('Game Store Atoms', () => {
  let store: ReturnType<typeof createStore>;

  beforeEach(() => {
    store = createStore();
    localStorage.clear();
  });

  it('should initialize gameStatusAtom with default value "lobby"', () => {
    expect(store.get(gameStatusAtom)).toBe('lobby');
  });

  it('should update gameStatusAtom value', () => {
    store.set(gameStatusAtom, 'round1');
    expect(store.get(gameStatusAtom)).toBe('round1');
  });

  it('should persist gameStatusAtom to localStorage', () => {
    store.set(gameStatusAtom, 'results');
    // atomWithStorage is async or sync depending on implementation, 
    // but usually sync with localStorage.
    // However, jotai's atomWithStorage wrapper handles subscription.
    // Let's check if store update reflects.
    expect(store.get(gameStatusAtom)).toBe('results');
    
    // Check localStorage directly if we want to be sure about storage part
    // The key is 'jeopardy-status-v3' as per definition
    expect(localStorage.getItem('jeopardy-status-v3')).toContain('results');
  });

  it('should update questionTimeLeftAtom', () => {
    store.set(questionTimeLeftAtom, 15);
    expect(store.get(questionTimeLeftAtom)).toBe(15);
  });
});
