import React from 'react';
import { cn } from '@/utils/cn';
import { useProfiles } from '@/hooks/useProfiles';

interface PlayerAvatarProps {
  profileId?: string;
  name?: string;
  color?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({ 
  profileId, 
  name = '?', 
  color = '#3b82f6', 
  className,
  size = 'md'
}) => {
  const { getProfile, getAvatar, shopItems } = useProfiles();
  
  const profile = getProfile(profileId);
  const avatarData = getAvatar(profileId);
  const displayName = profile ? profile.name : name;

  const equipped = profile?.equippedItems;
  const accessoryItem = shopItems.find(i => i.id === equipped?.accessory);
  const frameItem = shopItems.find(i => i.id === equipped?.frame);
  
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs rounded-lg',
    md: 'w-12 h-12 text-base rounded-xl',
    lg: 'w-20 h-20 text-2xl rounded-2xl',
    xl: 'w-32 h-32 text-4xl rounded-[2.5rem]'
  };

  return (
    <div className={cn(
      "relative flex items-center justify-center font-black text-white shrink-0",
      sizeClasses[size],
      className
    )} style={{ backgroundColor: !avatarData ? color : 'transparent' }}>
      
      {/* Avatar Image or Initial */}
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] flex items-center justify-center">
        {avatarData ? (
          <img 
            src={avatarData.src} 
            alt="" 
            className="w-full h-full object-cover scale-[1.02]"
            style={avatarData.type === 'shop' && avatarData.hue ? { filter: `hue-rotate(${avatarData.hue}deg)` } : undefined}
          />
        ) : (
          <span className="relative z-10 scale-90">{displayName[0].toUpperCase()}</span>
        )}
      </div>

      {/* Accessory Overlay */}
      {accessoryItem?.imageUrl && (
        <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
          <img 
            src={accessoryItem.imageUrl} 
            alt="" 
            className={cn(
              "w-[60%] h-[60%] object-contain",
              accessoryItem.id.includes('sunglasses') 
                ? "-translate-y-4" // Glasses stay here
                : "-translate-y-8" // Hats/Crowns go higher
            )}
          />
        </div>
      )}

      {/* Frame Overlay */}
      {frameItem?.imageUrl && (
        <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center">
          <img src={frameItem.imageUrl} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      
      {/* Fallback for frame if no image but is frame type (could add CSS frames) */}
      {!frameItem?.imageUrl && equipped?.frame && (
        <div className={cn(
          "absolute rounded-[inherit] pointer-events-none z-30",
          size === 'sm' ? "inset-0 border-2" : "-inset-0.5 border-[3px]",
          size === 'lg' || size === 'xl' ? "border-4" : "",
          equipped.frame === 'frame-gold' && "border-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]",
          equipped.frame === 'frame-neon' && "border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]",
          equipped.frame === 'frame-fire' && "border-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
        )} />
      )}
    </div>
  );
};
