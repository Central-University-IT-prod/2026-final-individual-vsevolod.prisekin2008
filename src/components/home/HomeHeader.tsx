import React from 'react';
import { Settings, HelpCircle, GraduationCap } from 'lucide-react';
import { useSound } from '@/hooks/useSound';

interface HomeHeaderProps {
  onOpenSettings: () => void;
  onOpenRules: () => void;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({ onOpenSettings, onOpenRules }) => {
  const { playSound } = useSound();
  return (
    <header className="flex justify-between items-center mb-12">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <GraduationCap className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            JS Quiz
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide">
            MASTER EDITION
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => {
            playSound('click2');
            onOpenRules();
          }}
          className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 border border-gray-100 dark:border-gray-700"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
        <button
          onClick={() => {
            playSound('click2');
            onOpenSettings();
          }}
          className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 border border-gray-100 dark:border-gray-700"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
