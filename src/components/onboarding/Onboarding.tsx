import React from 'react';
import { useAtom } from 'jotai';
import { AnimatePresence, motion } from 'framer-motion';
import { useSound } from '@/hooks/useSound';
import { 
  isOnboardingActiveAtom, 
  onboardingStepIndexAtom, 
  finishOnboardingAtom 
} from '@/store/onboarding';
import { SpeechBubble } from './SpeechBubble';
import { useOnboardingSteps } from './data';
import { useOnboardingGameSync, useOnboardingHighlight } from './hooks';
import { useTranslation } from '@/hooks/useTranslation';

export const Onboarding: React.FC = () => {
  const [isActive] = useAtom(isOnboardingActiveAtom);
  const [currentStepIndex, setCurrentStepIndex] = useAtom(onboardingStepIndexAtom);
  const [, finishOnboarding] = useAtom(finishOnboardingAtom);
  const { playSound } = useSound();
  const { t } = useTranslation();
  
  const steps = useOnboardingSteps();
  const currentStep = steps[currentStepIndex];
  
  // Custom hooks for logic
  useOnboardingGameSync();
  useOnboardingHighlight();

  const handleNext = () => {
    playSound('click2');
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      finishOnboarding();
    }
  };

  const handleBack = () => {
    playSound('click2');
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    playSound('click2');
    finishOnboarding();
  };

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-[99999] pointer-events-none">
      {/* Overlay - lowered z-index so Motti is above it, but still covers content */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 pointer-events-auto"
      />

      {/* Motti Container */}
      <div className="absolute bottom-0 right-0 w-full h-full flex items-end justify-end pointer-events-none overflow-hidden">
        {/* Removed max-w-7xl and mx-auto to allow full width right positioning */}
        <div className="relative w-full h-full flex items-end justify-end pb-0 pr-0">
          
          {/* Content Wrapper */}
          <div className="flex flex-col md:flex-row items-center md:items-end justify-end w-full relative px-4 md:px-0 pb-4 md:pb-0 h-full md:h-auto pt-8 md:pt-0">
            
            {/* Motti Character Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={currentStep.image}
                src={currentStep.image}
                alt="Motti"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="order-1 md:order-2 h-[25vh] md:h-[35vh] w-auto object-contain z-[100000] pointer-events-none drop-shadow-2xl translate-y-0 flex-shrink-0"
                style={{ filter: 'drop-shadow(0 0 20px rgba(0,0,0,0.5))' }}
              />
            </AnimatePresence>

            {/* Speech Bubble & Controls */}
            <div className="order-2 md:order-1 mt-4 md:mt-0 mb-4 md:mb-8 mr-0 md:mr-8 z-[100001] pointer-events-auto flex flex-col items-center md:items-end w-full md:w-auto max-w-lg">
              <SpeechBubble 
                text={currentStep.text} 
                className="mb-4 w-full shadow-2xl border-2 border-gray-100"
              />
              
              <div className="flex gap-2 justify-center md:justify-end w-full">
                {currentStepIndex > 0 && (
                  <button 
                    onClick={handleBack}
                    className="px-4 py-2 rounded-xl text-sm md:text-lg font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1 bg-white text-gray-700 border-gray-300 hover:bg-gray-50 shadow-md"
                  >
                    {t('common.back')}
                  </button>
                )}
                
                <button 
                  onClick={handleNext}
                  className="px-6 py-2 rounded-xl text-sm md:text-lg font-black transition-all border-b-4 active:border-b-0 active:translate-y-1 bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600 shadow-lg"
                >
                  {currentStepIndex === steps.length - 1 ? t('common.finish') : t('common.next')}
                </button>
              </div>

              <button 
                onClick={handleSkip}
                className="mt-4 text-white/70 hover:text-white text-xs md:text-sm underline"
              >
                {t('common.skip_tutorial')}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
