import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import type { UserProfile, ShopItem } from '@/types/game';
import { ProfileDetailsHeader } from './ProfileDetailsHeader';
import { ProfileStats } from './ProfileStats';
import { ProfileCustomization } from './ProfileCustomization';

interface ProfileDetailsModalProps {
  selectedProfile: UserProfile | null;
  onClose: () => void;
  isDark: boolean;
  shopItems: ShopItem[];
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleEquipCustomAvatar: (profileId: string, avatarUrl: string) => void;
  deleteCustomAvatar: (e: React.MouseEvent, avatarUrl: string) => void;
  handleEquipItem: (profileId: string, itemId: string) => void;
  t: (key: string) => string;
}

export const ProfileDetailsModal: React.FC<ProfileDetailsModalProps> = ({
  selectedProfile,
  onClose,
  isDark,
  shopItems,
  handleFileUpload,
  handleEquipCustomAvatar,
  deleteCustomAvatar,
  handleEquipItem,
  t,
}) => {
  return (
    <AnimatePresence>
      {selectedProfile && (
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
              const bgId = selectedProfile.equippedItems.background;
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
              <ProfileDetailsHeader
                selectedProfile={selectedProfile}
                isDark={isDark}
                onClose={onClose}
                t={t}
              />

              <ProfileStats
                profile={selectedProfile}
              />

              <ProfileCustomization
                selectedProfile={selectedProfile}
                shopItems={shopItems}
                isDark={isDark}
                handleFileUpload={handleFileUpload}
                handleEquipCustomAvatar={handleEquipCustomAvatar}
                deleteCustomAvatar={deleteCustomAvatar}
                handleEquipItem={handleEquipItem}
                t={t}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
