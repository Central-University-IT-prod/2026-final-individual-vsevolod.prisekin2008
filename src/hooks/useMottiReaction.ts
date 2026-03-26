import { useSetAtom, useAtom, useAtomValue } from 'jotai';
import { hostReactionAtom, hostReactionTimeoutAtom } from '@/store/game';
import { languageAtom } from '@/store/language';
import type { HostReactionType } from '@/types/game';
import { getRandomPhrase } from '@/utils/mottiPhrases';
import { useCallback } from 'react';

export const useMottiReaction = () => {
  const setReaction = useSetAtom(hostReactionAtom);
  const [currentTimeout, setCurrentTimeout] = useAtom(hostReactionTimeoutAtom);
  const lang = useAtomValue(languageAtom);

  const triggerReaction = useCallback((type: HostReactionType, duration = 5000) => {
    // Clear any existing timeout to prevent premature hiding
    if (currentTimeout) {
      clearTimeout(currentTimeout);
    }

    // Ensure type exists in phrases, fallback to idle if not found (though types match)
    const message = getRandomPhrase(type, lang);
    
    setReaction({
      type,
      message,
      isVisible: true
    });

    // Set new timeout
    const timeoutId = setTimeout(() => {
      setReaction(prev => ({ ...prev, isVisible: false }));
      setCurrentTimeout(null);
    }, duration);

    setCurrentTimeout(timeoutId);
  }, [setReaction, currentTimeout, setCurrentTimeout, lang]);
  
  const hideReaction = useCallback(() => {
    if (currentTimeout) {
      clearTimeout(currentTimeout);
      setCurrentTimeout(null);
    }
    setReaction(prev => ({ ...prev, isVisible: false }));
  }, [setReaction, currentTimeout, setCurrentTimeout]);

  return { triggerReaction, hideReaction };
};
