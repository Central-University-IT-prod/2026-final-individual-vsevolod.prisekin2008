import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

// Persist whether the user has completed the onboarding
export const hasSeenOnboardingAtom = atomWithStorage<boolean>('jeopardy-has-seen-onboarding', true);

// Current state of the onboarding tour
export const isOnboardingActiveAtom = atom<boolean>(false);
export const onboardingStepIndexAtom = atom<number>(0);

// Computed atom to start the onboarding
export const startOnboardingAtom = atom(
  null,
  (_get, set) => {
    set(hasSeenOnboardingAtom, false);
    set(onboardingStepIndexAtom, 0);
    set(isOnboardingActiveAtom, true);
  }
);

// Computed atom to finish the onboarding
export const finishOnboardingAtom = atom(
  null,
  (_get, set) => {
    set(hasSeenOnboardingAtom, true);
    set(isOnboardingActiveAtom, false);
    set(onboardingStepIndexAtom, 0);
  }
);
