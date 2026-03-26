import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { playersAtom, gameStatusAtom } from '@/store/game';
import { isOnboardingActiveAtom } from '@/store/onboarding';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const players = useAtomValue(playersAtom);
  const gameStatus = useAtomValue(gameStatusAtom);
  const isOnboardingActive = useAtomValue(isOnboardingActiveAtom);
  const location = useLocation();
  const [isReady, setIsReady] = useState(false);

  // Allow a short delay for atomWithStorage to initialize from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  console.log('ProtectedRoute check:', { 
    path: location.pathname, 
    playersCount: players.length, 
    gameStatus,
    isReady,
    isOnboardingActive
  });

  // If onboarding is active, allow access to game page for demonstration
  if (isOnboardingActive && location.pathname === '/game') {
    return <>{children}</>;
  }

  // If trying to access game page but no players or still in lobby status
  if (location.pathname === '/game' && isReady) {
    if (players.length < 2 || gameStatus === 'lobby') {
      console.log('Redirecting to lobby from ProtectedRoute');
      return <Navigate to="/lobby" replace />;
    }
  }

  return <>{children}</>;
};
