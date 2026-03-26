import type { ShopItem, GamePack, GameData } from '@/types/game';
import questionsData from '@/data/questions.json';
import questionsEnData from '@/data/questions.en.json';
import { INITIAL_SHOP_ITEMS } from '@/data/shop-items';
import hippoAvatar from '@/assets/avatar_hippo.jpeg';

export const QUESTIONS_RU = questionsData as GameData;
export const QUESTIONS_EN = questionsEnData as GameData;

export const DEFAULT_AVATAR_ITEM_ID = 'avatar-hippo-default';

export const DEFAULT_AVATAR_ITEM: ShopItem = {
  id: DEFAULT_AVATAR_ITEM_ID,
  name: 'shop.items.avatar_default',
  price: 0,
  type: 'avatar',
  imageUrl: hippoAvatar,
};

export const DEFAULT_GAME_DATA: GameData = QUESTIONS_RU;

export const DEFAULT_PACKS: GamePack[] = [
  {
    id: 'default-pack-ru',
    name: 'game.default_pack_name_ru',
    date: new Date().toISOString(),
    data: QUESTIONS_RU,
    isBuiltIn: true,
  },
  {
    id: 'default-pack-en',
    name: 'game.default_pack_name_en',
    date: new Date().toISOString(),
    data: QUESTIONS_EN,
    isBuiltIn: true,
  }
];

export { INITIAL_SHOP_ITEMS };
