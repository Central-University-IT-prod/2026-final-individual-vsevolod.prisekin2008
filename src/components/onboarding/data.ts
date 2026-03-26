import type { Round } from '@/types/game';
import { useTranslation } from '@/hooks/useTranslation';

// Import images
import motti1 from '@/img/motti/motti-1.png';
import motti2 from '@/img/motti/motti-2.png';
import motti3 from '@/img/motti/motti-3.png';
import motti4 from '@/img/motti/motti-4.png';
import motti5 from '@/img/motti/motti-5.png';
import motti6 from '@/img/motti/motti-6.png';
import motti7 from '@/img/motti/motti-7.png';
import motti8 from '@/img/motti/motti-8.png';
import motti9 from '@/img/motti/motti-9.png';

export interface Step {
  id: string;
  text: string;
  image: string;
  path: string;
  highlight?: string;
}

export const useOnboardingSteps = () => {
  const { t } = useTranslation();

  const steps: Step[] = [
    {
      id: 'welcome',
      text: t('onboarding.welcome'),
      image: motti1,
      path: '/',
    },
    {
      id: 'rules',
      text: t('onboarding.rules'),
      image: motti2,
      path: '/',
    },
    {
      id: 'create-game',
      text: t('onboarding.create_game'),
      image: motti3,
      path: '/lobby',
      highlight: '#create-game-btn'
    },
    {
      id: 'game-process',
      text: t('onboarding.game_process'),
      image: motti4,
      path: '/game',
    },
    {
      id: 'profile',
      text: t('onboarding.profile'),
      image: motti5,
      path: '/profiles',
    },
    {
      id: 'stats',
      text: t('onboarding.stats'),
      image: motti6,
      path: '/stats',
    },
    {
      id: 'shop',
      text: t('onboarding.shop'),
      image: motti7,
      path: '/shop',
    },
    {
      id: 'settings',
      text: t('onboarding.settings'),
      image: motti8,
      path: '/',
      highlight: '#settings'
    },
    {
      id: 'final',
      text: t('onboarding.final'),
      image: motti9,
      path: '/',
    }
  ];

  return steps;
};

export const DUMMY_ROUNDS: Round[] = [
  {
    id: 'r1',
    title: 'Раунд 1',
    categories: Array.from({ length: 6 }, (_, catIndex) => ({
      id: `c${catIndex + 1}`,
      title: `Тема ${catIndex + 1}`,
      questions: Array.from({ length: 5 }, (_, qIndex) => ({
        id: `q${catIndex + 1}_${qIndex + 1}`,
        text: `Вопрос за ${(qIndex + 1) * 100}`,
        answer: `Ответ ${(qIndex + 1) * 100}`,
        value: (qIndex + 1) * 100,
        type: 'normal',
        isAnswered: false
      }))
    }))
  }
];
