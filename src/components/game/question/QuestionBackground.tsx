import React from 'react';
import { cn } from '@/utils/cn';

interface QuestionBackgroundProps {
  theme: 'light' | 'dark';
  children?: React.ReactNode;
}

export const QuestionBackground: React.FC<QuestionBackgroundProps> = ({ theme, children }) => {
  return (
    <div className={cn(
      "fixed inset-0 z-50 flex flex-col items-center justify-center p-8",
      theme === 'light' ? "bg-white" : "bg-slate-950"
    )}>
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="overlay-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#overlay-grid)" />
        </svg>
      </div>
      {children}
    </div>
  );
};
