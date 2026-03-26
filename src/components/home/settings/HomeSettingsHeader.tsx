import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface HomeSettingsHeaderProps {
  title: string;
  onClose: () => void;
}

export const HomeSettingsHeader: React.FC<HomeSettingsHeaderProps> = ({ title, onClose }) => {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-black uppercase tracking-tighter">{title}</h2>
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="rounded-2xl hover:bg-slate-500/10"
      >
        <X className="w-6 h-6" />
      </Button>
    </div>
  );
};
