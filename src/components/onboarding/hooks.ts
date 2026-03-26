import { useEffect } from 'react';
import { useAtom, useSetAtom } from 'jotai';
import { useLocation, useNavigate } from 'react-router-dom';
import { nanoid } from 'nanoid';
import { 
  isOnboardingActiveAtom, 
  onboardingStepIndexAtom 
} from '@/store/onboarding';
import { 
  playersAtom, 
  gameRoundsAtom, 
  gameStatusAtom, 
  currentRoundIndexAtom
} from '@/store/game';
import { DUMMY_ROUNDS, useOnboardingSteps } from './data';

export const useOnboardingGameSync = () => {
  const [isActive] = useAtom(isOnboardingActiveAtom);
  const [currentStepIndex] = useAtom(onboardingStepIndexAtom);
  const [players, setPlayers] = useAtom(playersAtom);
  const [rounds, setRounds] = useAtom(gameRoundsAtom);
  const setGameStatus = useSetAtom(gameStatusAtom);
  const setCurrentRoundIndex = useSetAtom(currentRoundIndexAtom);
  
  const navigate = useNavigate();
  const location = useLocation();
  const steps = useOnboardingSteps();
  const currentStep = steps[currentStepIndex];

  useEffect(() => {
    if (!isActive || !currentStep) return;
    
    // Check if we are on the correct path
    if (location.pathname !== currentStep.path) {
      navigate(currentStep.path);
    }

    // Inject dummy game state for 'game-process' step
    if (currentStep.id === 'game-process') {
      if (players.length === 0) {
        setPlayers([
          { id: nanoid(), name: 'Игрок 1', score: 0, key: 'A', color: '#3b82f6' },
          { id: nanoid(), name: 'Игрок 2', score: 0, key: 'L', color: '#ef4444' },
          { id: nanoid(), name: 'Игрок 3', score: 0, key: 'Enter', color: '#10b981' },
        ]);
      }

      if (rounds.length === 0) {
        setRounds(DUMMY_ROUNDS);
        setGameStatus('round1');
        setCurrentRoundIndex(0);
      }
    }
  }, [isActive, currentStep, location.pathname, navigate, players.length, rounds.length, setPlayers, setRounds, setGameStatus, setCurrentRoundIndex]);

  return { isNavigating: location.pathname !== currentStep.path };
};

export const useOnboardingHighlight = () => {
  const [isActive] = useAtom(isOnboardingActiveAtom);
  const [currentStepIndex] = useAtom(onboardingStepIndexAtom);
  const location = useLocation();
  const steps = useOnboardingSteps();
  const currentStep = steps[currentStepIndex];
  const isNavigating = currentStep ? location.pathname !== currentStep.path : false;

  useEffect(() => {
    if (!isActive || isNavigating || !currentStep) return;

    // Remove previous highlights
    document.querySelectorAll('.onboarding-highlight').forEach(el => {
      el.classList.remove('onboarding-highlight', 'relative', 'z-[9999]', 'ring-4', 'ring-yellow-400', 'ring-offset-4', 'ring-offset-black', 'rounded-lg');
    });

    if (currentStep.highlight) {
      const el = document.querySelector(currentStep.highlight);
      if (el) {
        el.classList.add('onboarding-highlight', 'relative', 'z-[9999]', 'ring-4', 'ring-yellow-400', 'ring-offset-4', 'ring-offset-black', 'rounded-lg');
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    
    return () => {
       document.querySelectorAll('.onboarding-highlight').forEach(el => {
        el.classList.remove('onboarding-highlight', 'relative', 'z-[9999]', 'ring-4', 'ring-yellow-400', 'ring-offset-4', 'ring-offset-black', 'rounded-lg');
      });
    };
  }, [isActive, currentStep, isNavigating]);
};
