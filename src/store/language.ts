import { atom } from 'jotai';

export type Language = 'ru' | 'en';

const savedLang = (localStorage.getItem('app_language') as Language) || 'ru';

const baseLanguageAtom = atom<Language>(savedLang);

export const languageAtom = atom(
  (get) => get(baseLanguageAtom),
  (_get, set, newLang: Language) => {
    set(baseLanguageAtom, newLang);
    localStorage.setItem('app_language', newLang);
  }
);
