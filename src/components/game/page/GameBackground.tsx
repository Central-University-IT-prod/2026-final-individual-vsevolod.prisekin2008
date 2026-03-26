import type { FC } from 'react';
import { cn } from '@/utils/cn';

interface GameBackgroundProps {
  theme: 'light' | 'dark';
}

export const GameBackground: FC<GameBackgroundProps> = ({ theme }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
        <defs>
          <pattern id="game-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path 
              d="M 32 0 L 0 0 0 32" 
              fill="none" 
              stroke={theme === 'light' ? "#2563eb" : "#475569"} 
              strokeWidth="0.8" 
              opacity={theme === 'light' ? "0.4" : "0.6"}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#game-grid)" />
      </svg>
      
      <div className={cn(
        "absolute inset-0",
        theme === 'light'
          ? "bg-[radial-gradient(circle_at_center,transparent_20%,white_90%)]"
          : "bg-[radial-gradient(circle_at_center,transparent_20%,#020617_90%)]"
      )} />
    </div>
  );
};
