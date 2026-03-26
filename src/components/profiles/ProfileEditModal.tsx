import React from 'react';
import { useAtomValue } from 'jotai';
import { shopItemsAtom } from '@/store/game';
import { themeAtom } from '@/store/ui';
import { cn } from '@/utils/cn';
import { X, Coins } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import type { UserProfile } from '@/types/game';
import { ProfileStats } from './ProfileStats';
import { ProfileCustomizer } from './ProfileCustomizer';

interface ProfileEditModalProps {
  profile: UserProfile | null;
  onClose: () => void;
  onEquipItem: (profileId: string, itemId: string) => void;
  onEquipCustomAvatar: (profileId: string, avatarData: string) => void;
  onSetAvatarHue: (profileId: string, hue: number) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  profile,
  onClose,
  onEquipItem,
  onEquipCustomAvatar,
  onSetAvatarHue,
  onFileUpload
}) => {
  const { t } = useTranslation();
  const shopItems = useAtomValue(shopItemsAtom);
  const theme = useAtomValue(themeAtom);
  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {profile && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "relative w-full max-w-2xl rounded-[2.5rem] border-4 border-b-[8px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]",
              isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            )}
          >
            {/* Background Layer */}
            {(() => {
              const bgId = profile.equippedItems.background;
              const bgItem = shopItems.find(i => i.id === bgId);
              if (!bgItem?.imageUrl) return null;
              return (
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                  <img src={bgItem.imageUrl} alt="" className="w-full h-full object-cover" />
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-b",
                    isDark ? "from-slate-900/50 to-slate-900" : "from-white/50 to-white"
                  )} />
                </div>
              );
            })()}

            <div className="relative z-10 p-8 space-y-8 overflow-y-auto custom-scrollbar">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <PlayerAvatar 
                    profileId={profile.id} 
                    size="lg" 
                    className={cn(
                      "border-4 shadow-xl",
                      isDark ? "border-slate-800" : "border-slate-200"
                    )}
                  />
                  <div>
                    <h2 className="text-3xl font-black uppercase tracking-tighter">{profile.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <Coins className="w-5 h-5 text-yellow-500" />
                      <span className="text-xl font-bold">{profile.coins} {t('shop.coins')}</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="rounded-2xl hover:bg-slate-500/10"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>

              <ProfileStats profile={profile} />

              <ProfileCustomizer 
                profile={profile}
                shopItems={shopItems}
                onEquipItem={(itemId) => onEquipItem(profile.id, itemId)}
                onEquipCustomAvatar={(avatarData) => onEquipCustomAvatar(profile.id, avatarData)}
                onSetAvatarHue={(hue) => onSetAvatarHue(profile.id, hue)}
                onFileUpload={onFileUpload}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
