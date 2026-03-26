import React from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';

interface HomeSettingsItemProps {
  title: string;
  description: string;
  onClick: () => void;
  theme: 'light' | 'dark';
  children: React.ReactNode;
}

export const HomeSettingsItem: React.FC<HomeSettingsItemProps> = ({
  title,
  description,
  onClick,
  theme,
  children
}) => {
  return (
    <div className={cn(
      "flex items-center justify-between p-6 rounded-3xl border-2 border-b-[4px] transition-all",
      theme === 'dark' 
        ? "bg-slate-950/50 border-slate-800 hover:border-slate-700" 
        : "bg-white border-slate-200 hover:border-blue-300"
    )}>
      <div className="space-y-1">
        <div className="font-bold text-lg">{title}</div>
        <div className="text-sm opacity-60">{description}</div>
      </div>
      <Button
        variant="outline"
        size="icon"
        onClick={onClick}
        className={cn(
          "h-14 w-14 rounded-2xl border-2 border-b-4 active:border-b-2 active:translate-y-[2px] shadow-lg transition-all",
          theme === 'dark' 
            ? "bg-slate-800 border-slate-700 hover:bg-slate-700" 
            : "bg-white border-slate-200 hover:bg-slate-50"
        )}
      >
        {children}
      </Button>
    </div>
  );
};
