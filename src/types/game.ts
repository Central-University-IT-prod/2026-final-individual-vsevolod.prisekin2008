export type Player = {
  id: string;
  name: string;
  originalName?: string;
  score: number;
  key: string;
  keyCode?: string; // Physical key code (e.g. "KeyZ", "Space") for layout-independent checks
  color: string;
  avatarUrl?: string;
  profileId?: string;
};

export type ShopItem = {
  id: string;
  name: string;
  price: number;
  type: 'avatar' | 'accessory' | 'frame' | 'background';
  imageUrl?: string;
  metadata?: Record<string, unknown>;
};

export type UserProfile = {
  id: string;
  name: string;
  avatarUrl?: string;
  coins: number;
  unlockedItems: string[]; // IDs of ShopItem
  equippedItems: {
    avatar?: string;
    avatarHue?: number;
    customAvatar?: string;
    accessory?: string;
    frame?: string;
    background?: string;
  };
  customAvatars?: string[]; // History of uploaded avatars (Base64)
  stats: {
    gamesPlayed: number;
    gamesWon: number;
    totalScore: number;
    correctAnswers: number;
    wrongAnswers: number;
  };
};

export type GameHistoryEntry = {
  id: string;
  date: string;
  players: { name: string; score: number; isWinner: boolean }[];
  gameNumber: number;
};

export type QuestionType = 'normal' | 'auction' | 'cat-in-a-bag' | 'blitz';

export type Question = {
  id: string;
  text: string;
  answer: string;
  value: number;
  type: QuestionType;
  isAnswered: boolean;
  acceptedAnswers?: string[];
  mediaUrl?: string; // Для вопросов с картинками/видео
  mediaType?: 'image' | 'video' | 'audio';
  catPlayerId?: string; // Для Кота в мешке: ID игрока, которому передали
  auctionBids?: Record<string, number>; // Для Аукциона: ставки игроков
  subQuestions?: { id?: string; text: string; answer: string }[];
  blitzTimeLimit?: number; // default: 20
  blitzRewardMultiplier?: number; // default: 2
};

export type Category = {
  id: string;
  title: string;
  questions: Question[];
};

export type Round = {
  id: string;
  title: string;
  categories: Category[];
};

export type FinalQuestion = {
  id?: string;
  text: string;
  answer: string;
  category: string;
};

export type GameData = {
  categoriesPool: Category[];
  finalPool: FinalQuestion[];
};

export type GamePack = {
  id: string;
  name: string;
  date: string; // ISO string
  data: GameData;
  isBuiltIn?: boolean; // Флаг для встроенных/дефолтных пакетов
};

export type HostReactionType = 
  | 'start' 
  | 'correct' 
  | 'wrong' 
  | 'waiting' 
  | 'auction' 
  | 'cat' 
  | 'round' 
  | 'final' 
  | 'blitz'
  | 'blitzWin'
  | 'blitzLose'
  | 'begemotBlitz'
  | 'begemotBlitzWin'
  | 'begemotBlitzLose'
  | 'idle';

export type HostReactionState = {
  type: HostReactionType;
  message?: string;
  isVisible: boolean;
};

export type GameStatus = 'lobby' | 'round1' | 'round2' | 'final' | 'results';

export type GameState = {
  status: GameStatus;
  currentRound: number;
  players: Player[];
  currentPlayerId: string | null; // Кто сейчас выбирает вопрос
};
