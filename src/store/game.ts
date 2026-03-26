import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import type {
  Player,
  GameStatus,
  Question,
  Round,
  FinalQuestion,
  UserProfile,
  GameHistoryEntry,
  ShopItem,
  GameData,
  GamePack,
  HostReactionState
} from '@/types/game';
import {
  DEFAULT_GAME_DATA,
  DEFAULT_PACKS,
  INITIAL_SHOP_ITEMS
} from './game-data';

// Re-export constants for backward compatibility
export {
  QUESTIONS_RU,
  QUESTIONS_EN,
  DEFAULT_AVATAR_ITEM_ID,
  DEFAULT_AVATAR_ITEM
} from './game-data';

export const gameDataAtom = atomWithStorage<GameData>('jeopardy-game-data-v4', DEFAULT_GAME_DATA);

export const savedPacksAtom = atomWithStorage<GamePack[]>('jeopardy-saved-packs-v4', DEFAULT_PACKS);

export const profilesAtom = atomWithStorage<UserProfile[]>('jeopardy-profiles', []);

export const gameHistoryAtom = atomWithStorage<GameHistoryEntry[]>('jeopardy-history', []);

export const shopItemsAtom = atomWithStorage<ShopItem[]>('jeopardy-shop-items', INITIAL_SHOP_ITEMS);

export const playersAtom = atomWithStorage<Player[]>('jeopardy-players', []);

export const gameStatusAtom = atomWithStorage<GameStatus>('jeopardy-status-v3', 'lobby');

export const currentRoundIndexAtom = atomWithStorage<number>('jeopardy-round-index-v3', 0);

export const activePickerIdAtom = atomWithStorage<string | null>('jeopardy-picker-v3', null);

export const currentQuestionAtom = atomWithStorage<Question | null>('jeopardy-current-question-v3', null);

export const gameRoundsAtom = atomWithStorage<Round[]>('jeopardy-game-rounds-v3', []);

export const gameNumberAtom = atomWithStorage<number>('jeopardy-game-number-v3', 0);

export const finalQuestionsAtom = atomWithStorage<FinalQuestion[]>('jeopardy-final-questions-v3', []);

export const questionLockedByAtom = atomWithStorage<string | null>('jeopardy-question-locked', null);

export const questionTimeLeftAtom = atomWithStorage<number>('jeopardy-question-timer', 30);
export const answeringPlayerIdAtom = atomWithStorage<string | null>('jeopardy-answering-player', null);
export const playersWhoAttemptedAtom = atomWithStorage<string[]>('jeopardy-attempts', []);
export const questionShowAnswerAtom = atomWithStorage<boolean>('jeopardy-show-answer', false);

export const devModeAtom = atomWithStorage<boolean>('jeopardy-dev-mode', false);
export const experimentalModeAtom = atomWithStorage<boolean>('jeopardy-experimental-mode', false);

export const hostReactionAtom = atomWithStorage<HostReactionState>('jeopardy-host-reaction', {
  type: 'idle',
  isVisible: false
});

export const hostReactionTimeoutAtom = atom<ReturnType<typeof setTimeout> | null>(null);

// Blitz Mode Atoms
export const blitzCurrentIndexAtom = atomWithStorage<number>('jeopardy-blitz-index', 0);
export const blitzCorrectCountAtom = atomWithStorage<number>('jeopardy-blitz-correct', 0);
export const blitzTimeLeftAtom = atomWithStorage<number>('jeopardy-blitz-timer', 20);
export const blitzIsActiveAtom = atomWithStorage<boolean>('jeopardy-blitz-active', false);
