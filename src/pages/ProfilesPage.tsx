import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import { useProfilesLogic } from '@/hooks/useProfilesLogic';
import { ProfileCreateForm } from '@/components/profiles/ProfileCreateForm';
import { ProfileList } from '@/components/profiles/ProfileList';
import { ProfileEditModal } from '@/components/profiles/ProfileEditModal';
import { useSound } from '@/hooks/useSound';

export const ProfilesPage: React.FC = () => {
  const navigate = useNavigate();
  const { playSound } = useSound();
  const {
    t,
    isDark,
    profiles,
    
    // Create state
    newProfileName,
    setNewProfileName,
    profileNameError,
    setProfileNameError,
    isCreating,
    setIsCreating,
    validateName,
    createProfile,

    // Edit state & actions
    setEditingId,
    selectedProfile,
    deleteProfile,
    handleEquipItem,
    handleEquipCustomAvatar,
    handleSetAvatarHue,
    handleFileUpload
  } = useProfilesLogic();

  return (
    <div className="container mx-auto px-6 py-12 min-h-screen">
      <div className="fixed top-6 left-6 z-50">
        <button 
          onClick={() => {
            playSound('click2');
            navigate('/');
          }}
          className="inline-flex items-center justify-center font-medium duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] hover:bg-[var(--border-color)] h-14 w-14 rounded-2xl border-2 shadow-lg hover:scale-105 active:scale-95 transition-all bg-[var(--bg-color)] border-[var(--border-color)]"
        >
          <ArrowLeft className="w-7 h-7 text-[var(--text-color)]" />
        </button>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-color)]">
              {t('profile.profiles_title')}
            </h1>
          </div>
          <Button 
            className={cn(
              "gap-2 h-12 px-6 rounded-2xl text-base font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 border-b-4 active:border-b-0 active:translate-y-[2px]",
              isDark 
                ? "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-800" 
                : "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700"
            )}
            onClick={() => {
              setIsCreating(true);
            }}
          >
            {t('lobby.create_profile')}
          </Button>
        </div>

        {isCreating && (
          <ProfileCreateForm 
            newProfileName={newProfileName}
            setNewProfileName={setNewProfileName}
            profileNameError={profileNameError}
            setProfileNameError={setProfileNameError}
            onSave={createProfile}
            onCancel={() => { setIsCreating(false); setProfileNameError(''); setNewProfileName(''); }}
            validateName={validateName}
          />
        )}

        <ProfileList 
          profiles={profiles}
          onSelectProfile={setEditingId}
          onDeleteProfile={deleteProfile}
        />
      </div>

      <ProfileEditModal
        profile={selectedProfile}
        onClose={() => setEditingId(null)}
        onEquipItem={handleEquipItem}
        onEquipCustomAvatar={handleEquipCustomAvatar}
        onSetAvatarHue={handleSetAvatarHue}
        onFileUpload={handleFileUpload}
      />
    </div>
  );
};
