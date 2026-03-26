import React from 'react';
import { cn } from '@/utils/cn';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { ShopProfileItem } from '@/components/shop/ShopProfileItem';
import type { UserProfile } from '@/types/game';

interface ShopSidebarProps {
  t: (key: string) => string;
  isDark: boolean;
  profiles: UserProfile[];
  selectedProfileId: string | null;
  devMode: boolean;
  handleSelectProfile: (id: string) => void;
  handleAddCoins: (id: string, amount: number) => void;
}

export const ShopSidebar: React.FC<ShopSidebarProps> = ({
  t,
  isDark,
  profiles,
  selectedProfileId,
  devMode,
  handleSelectProfile,
  handleAddCoins
}) => {
  return (
    <Card className={cn(
      "h-full flex flex-col border-2 border-b-4",
      isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-100"
    )}>
      <CardHeader className="shrink-0">
        <CardTitle>
          {t('shop.profiles_list')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 overflow-y-auto custom-scrollbar pr-2 max-h-[calc(100vh-280px)]">
        {profiles.map(profile => {
          const isActive = profile.id === selectedProfileId;
          return (
            <ShopProfileItem
              key={profile.id}
              profile={profile}
              isActive={isActive}
              isDark={isDark}
              devMode={devMode}
              onSelect={() => handleSelectProfile(profile.id)}
              onAddCoins={(amount) => handleAddCoins(profile.id, amount)}
            />
          );
        })}
      </CardContent>
    </Card>
  );
};
