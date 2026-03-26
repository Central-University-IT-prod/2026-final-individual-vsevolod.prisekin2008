import { useAtomValue } from 'jotai';
import { languageAtom } from '@/store/language';
import { ru } from '@/locales/ru';
import { en } from '@/locales/en';

const translations = { ru, en };

export const useTranslation = () => {
  const lang = useAtomValue(languageAtom);
  
  const t = (key: string, params?: Record<string, string | number>) => {
    const keys = key.split('.');
    let value: string | Record<string, unknown> | undefined = translations[lang] as unknown as Record<string, unknown>;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k] as string | Record<string, unknown> | undefined;
      } else {
        return key; // Вернуть ключ, если перевод не найден
      }
    }
    
    if (typeof value === 'string' && params) {
      return value.replace(/{(\w+)}/g, (_, k) => {
        const paramValue = params[k];
        return paramValue !== undefined ? String(paramValue) : `{${k}}`;
      });
    }
    
    return typeof value === 'string' ? value : key;
  };

  return { t, lang };
};
