import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Утилита для объединения Tailwind классов с поддержкой условий и разрешения конфликтов.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
