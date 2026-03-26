import React from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

interface CreateProfileFormProps {
  newProfileName: string;
  handleNameChange: (name: string) => void;
  createProfile: () => void;
  setIsCreating: (value: boolean) => void;
  profileNameError: string;
  isDark: boolean;
  t: (key: string) => string;
}

export const CreateProfileForm: React.FC<CreateProfileFormProps> = ({
  newProfileName,
  handleNameChange,
  createProfile,
  setIsCreating,
  profileNameError,
  isDark,
  t,
}) => {
  return (
    <Card className={cn(
      "p-6 border-2 animate-in fade-in slide-in-from-top-4",
      profileNameError ? "border-red-500" : "border-emerald-500/50"
    )}>
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 relative w-full">
            <Input 
              autoFocus
              placeholder={t('profile.name_placeholder')}
              value={newProfileName}
              onChange={(e) => handleNameChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && createProfile()}
              error={profileNameError}
              className={cn(
                "text-xl h-14 md:text-lg md:h-12",
                !profileNameError && "focus-visible:ring-emerald-500"
              )}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <Button 
              onClick={createProfile}
              className={cn(
                "h-14 md:h-12 px-6 rounded-2xl text-base font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 border-b-4 active:border-b-0 active:translate-y-[2px] w-full md:w-auto",
                isDark 
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-800" 
                  : "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700"
              )}
            >
              {t('common.save')}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => { setIsCreating(false); handleNameChange(''); }}
              className="h-14 md:h-12 w-full md:w-auto"
            >
              {t('common.cancel')}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
