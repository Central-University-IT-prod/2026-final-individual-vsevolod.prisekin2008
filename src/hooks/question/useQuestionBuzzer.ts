import { useEffect, useCallback } from 'react';
import { useAtom, useAtomValue } from 'jotai';
import { 
  playersAtom, 
  playersWhoAttemptedAtom, 
  answeringPlayerIdAtom, 
  questionShowAnswerAtom 
} from '@/store/game';
import type { SoundType } from '@/hooks/useSound';

interface UseQuestionBuzzerProps {
  specialState: 'selecting-player' | 'bidding' | 'normal';
  setPlayerTimeLeft: (time: number) => void;
  playSound: (sound: SoundType) => void;
}

export const useQuestionBuzzer = ({
  specialState,
  setPlayerTimeLeft,
  playSound
}: UseQuestionBuzzerProps) => {
  const players = useAtomValue(playersAtom);
  const playersWhoAttempted = useAtomValue(playersWhoAttemptedAtom);
  const [answeringPlayerId, setAnsweringPlayerId] = useAtom(answeringPlayerIdAtom);
  const showAnswer = useAtomValue(questionShowAnswerAtom);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Ignore key presses in inputs, if any are outside answer context
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

    const code = e.code;
    const key = e.key.toLowerCase();
    // For space e.key returns " ", so convert to "space" for consistency with lobby
    const pressedKey = key === ' ' ? 'space' : key;
    
    const player = players.find(p => {
      // Priority check by physical code (layout independent)
      if (p.keyCode) {
        return p.keyCode === code;
      }
      // Fallback for backward compatibility
      return p.key.toLowerCase() === pressedKey;
    });
  
    if (player && !playersWhoAttempted.includes(player.id)) {
      e.preventDefault(); // Prevent scroll on space press
      setAnsweringPlayerId(player.id);
      setPlayerTimeLeft(15);
      playSound('buzzer');
    }
  }, [players, playersWhoAttempted, setAnsweringPlayerId, setPlayerTimeLeft, playSound]);

  // Capture button (Buzzer)
  useEffect(() => {
    if (answeringPlayerId || showAnswer || specialState !== 'normal') return;

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [answeringPlayerId, showAnswer, specialState, handleKeyDown]);
};
