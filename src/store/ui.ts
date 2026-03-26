import { atomWithStorage } from 'jotai/utils';

export const themeAtom = atomWithStorage<'light' | 'dark'>('theme', 'dark');
export const soundVolumeAtom = atomWithStorage<number>('soundVolume', 0.5);
export const musicVolumeAtom = atomWithStorage<number>('musicVolume', 0.3);
export const soundEnabledAtom = atomWithStorage<boolean>('soundEnabled', true);
