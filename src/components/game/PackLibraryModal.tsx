import React from 'react';
import { cn } from '@/utils/cn';
import type { GameData } from '@/types/game';
import { usePackLibraryLogic } from '@/hooks/usePackLibraryLogic';
import { PackLibraryHeader } from './PackLibraryHeader';
import { PackLibrarySaveForm } from './PackLibrarySaveForm';
import { PackLibraryList } from './PackLibraryList';

interface PackLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadPack: (data: GameData) => void;
}

export const PackLibraryModal: React.FC<PackLibraryModalProps> = ({ isOpen, onClose, onLoadPack }) => {
  const {
    t,
    theme,
    savedPacks,
    newPackName,
    setNewPackName,
    handleDeletePack,
    handleExportPack,
    handleSaveCurrentAsPack,
    handleLoadPack,
  } = usePackLibraryLogic(onClose, onLoadPack);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={cn(
        "w-full max-w-2xl h-[90vh] md:h-auto md:max-h-[80vh] flex flex-col rounded-3xl border-2 shadow-2xl overflow-hidden",
        theme === 'light' ? "bg-white border-slate-200" : "bg-slate-900 border-slate-700"
      )}>
        <PackLibraryHeader
          theme={theme}
          onClose={onClose}
          t={t}
        />

        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8">
          <PackLibrarySaveForm
            theme={theme}
            newPackName={newPackName}
            setNewPackName={setNewPackName}
            handleSaveCurrentAsPack={handleSaveCurrentAsPack}
            t={t}
          />

          <PackLibraryList
            theme={theme}
            savedPacks={savedPacks}
            handleExportPack={handleExportPack}
            handleDeletePack={handleDeletePack}
            handleLoadPack={handleLoadPack}
            t={t}
          />
        </div>
      </div>
    </div>
  );
};
