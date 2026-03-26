import { useEffect, useCallback } from 'react';
import { useAtomValue } from 'jotai';
import { soundVolumeAtom, soundEnabledAtom } from '@/store/ui';

export type SoundType = 
  | 'buzzer' 
  | 'correct' 
  | 'wrong' 
  | 'timer_countdown' 
  | 'timeout' 
  | 'special'
  | 'menu_music'
  | 'click'
  | 'auction'
  | 'cat_in_bag'
  | 'credits'
  | 'round_1_end'
  | 'round_2_end'
  | 'timer_tick'
  | 'thinking'
  | 'ending'
  | 'select_question'
  | 'click2';

const baseUrl = import.meta.env.BASE_URL || '/';

export const SOUND_PATHS: Record<SoundType, string> = {
  buzzer: `${baseUrl}music/buzzer.mp3`,
  correct: `${baseUrl}music/Верный ответ.mp3`,
  wrong: `${baseUrl}music/wrong_answer.mp3`,
  timer_countdown: `${baseUrl}music/timer_countdown.mp3`,
  timeout: `${baseUrl}music/buzzer.mp3`,
  special: `${baseUrl}music/buzzer.mp3`,
  menu_music: `${baseUrl}music/Менюшка.mp3`,
  click: `${baseUrl}music/звук нажатия на кнопку.mp3`,
  auction: `${baseUrl}music/аукцион.mp3`,
  cat_in_bag: `${baseUrl}music/кот в мешке.mp3`,
  credits: `${baseUrl}music/Титры.mp3`,
  round_1_end: `${baseUrl}music/конец раунда 1.mp3`,
  round_2_end: `${baseUrl}music/конец раунда 2.mp3`,
  timer_tick: `${baseUrl}music/timer_tick.mp3`,
  thinking: `${baseUrl}music/обдумование ответа.mp3`,
  ending: `${baseUrl}music/концовка.mp3`,
  select_question: `${baseUrl}music/select_question.mp3`,
  click2: `${baseUrl}music/кнопка2.mp3`
};

const VOLUME_MULTIPLIERS: Partial<Record<SoundType, number>> = {
  click: 2.5, // Make click sound significantly louder
  click2: 2.5, // Make new click sound significantly louder
  menu_music: 0.5, // Keep music at reasonable background level
  credits: 0.5, // Keep credits music at reasonable background level
  thinking: 0.4, // Background thinking music should be subtle
  ending: 0.4, // Ending music
  round_1_end: 0.6,
  round_2_end: 0.6,
  timer_tick: 0.4
};

type PoolEntry = {
  source: string;
  pool: HTMLAudioElement[];
  nextIndex: number;
};

const pools: Record<string, PoolEntry> = {};

const createAudio = (src: string) => {
  const audio = new Audio(src);
  audio.preload = 'auto';
  // Allow audio to play even if user hasn't interacted yet (best effort)
  // audio.muted = false; 
  return audio;
};

const safeSeekToStart = (audio: HTMLAudioElement) => {
  try {
    audio.currentTime = 0;
  } catch (err) {
    void err;
  }
};

const getPool = (type: SoundType, src: string, poolSize: number) => {
  const existing = pools[type];
  if (existing && existing.source === src && existing.pool.length >= poolSize) return existing;

  const entry: PoolEntry = existing && existing.source === src
    ? existing
    : { source: src, pool: [], nextIndex: 0 };

  while (entry.pool.length < poolSize) {
    entry.pool.push(createAudio(src));
  }

  pools[type] = entry;
  return entry;
};

export const initAudio = () => {
  (Object.keys(SOUND_PATHS) as SoundType[]).forEach((type) => {
    const src = SOUND_PATHS[type];
    const isSingleInstance = type === 'timer_countdown' 
      || type === 'menu_music' 
      || type === 'credits' 
      || type === 'thinking'
      || type === 'ending'
      || type === 'round_1_end'
      || type === 'round_2_end';
    const entry = getPool(type, src, isSingleInstance ? 1 : 4);
    entry.pool.forEach((a) => a.load());
  });
};

export const useSound = () => {
  const volume = useAtomValue(soundVolumeAtom);
  const enabled = useAtomValue(soundEnabledAtom);

  const playSound = useCallback((type: SoundType, options?: { loop?: boolean }) => {
    if (!enabled) return;

    const src = SOUND_PATHS[type];
    if (!src) return;

    const isSingleInstance = type === 'timer_countdown' 
      || type === 'menu_music' 
      || type === 'credits'
      || type === 'thinking'
      || type === 'ending'
      || type === 'round_1_end'
      || type === 'round_2_end';
    const entry = getPool(type, src, isSingleInstance ? 1 : 4);
    const audio = entry.pool[entry.nextIndex % entry.pool.length];
    entry.nextIndex = (entry.nextIndex + 1) % entry.pool.length;

    // Calculate effective volume with multiplier
    const multiplier = VOLUME_MULTIPLIERS[type] || 1.0;
    let effectiveVolume = volume * multiplier;
    
    if (!Number.isFinite(effectiveVolume)) {
      effectiveVolume = 0;
    }
    
    effectiveVolume = Math.min(Math.max(effectiveVolume, 0), 1);

    // If we want to play music, and it's already playing, we just ensure volume is correct
    if (isSingleInstance && !audio.paused && options?.loop) {
      audio.volume = effectiveVolume;
      return;
    }

    // Stop all other sounds if this is music or single instance sound
    if (isSingleInstance) {
        entry.pool.forEach(a => {
            if (a !== audio) {
                a.pause();
                safeSeekToStart(a);
            }
        });
    }

    audio.volume = effectiveVolume;
    audio.loop = options?.loop ?? false;

    if (!options?.loop || audio.paused) {
        safeSeekToStart(audio);
    }

    return audio.play();
  }, [enabled, volume]);

  const stopSound = useCallback((type: SoundType) => {
    const entry = pools[type];
    if (!entry) return;
    entry.pool.forEach((a) => {
      a.pause();
      safeSeekToStart(a);
    });
  }, []);

  // Stop all sounds when sound is disabled
  useEffect(() => {
    if (!enabled) {
      Object.values(pools).forEach((entry) => {
        entry.pool.forEach((audio) => {
          audio.pause();
          safeSeekToStart(audio);
        });
      });
    }
  }, [enabled]);

  return { playSound, stopSound };
};
