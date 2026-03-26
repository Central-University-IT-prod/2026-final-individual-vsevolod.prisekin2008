import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAtom } from 'jotai';
import { themeAtom } from '@/store/ui';
import { hasSeenOnboardingAtom, startOnboardingAtom } from '@/store/onboarding';
import { Onboarding } from '@/components/onboarding/Onboarding';
import { DataMigrator } from '@/components/common/DataMigrator';

export const Layout: React.FC = () => {
  const [theme] = useAtom(themeAtom);
  const [hasSeenOnboarding] = useAtom(hasSeenOnboardingAtom);
  const [, startOnboarding] = useAtom(startOnboardingAtom);
  // const location = useLocation();

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Start onboarding if not seen and on home page
  // We only start it if we are on the home page to avoid disrupting deep links
  // Or should we redirect? The Onboarding component redirects.
  // Let's start it if !hasSeenOnboarding.
  React.useEffect(() => {
    if (!hasSeenOnboarding) {
      // Small delay to ensure everything is mounted
      const timer = setTimeout(() => {
        startOnboarding();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [hasSeenOnboarding, startOnboarding]);

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-300 overflow-x-hidden font-raleway">
      <main className="w-full h-screen relative">
        <div className="w-full h-full">
          <Outlet />
        </div>
        <Onboarding />
        <DataMigrator />
      </main>
    </div>
  );
};
