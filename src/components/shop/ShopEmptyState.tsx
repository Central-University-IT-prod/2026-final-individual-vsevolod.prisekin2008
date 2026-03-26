import React from 'react';
import { cn } from '@/utils/cn';
import { ShoppingBag } from 'lucide-react';

interface ShopEmptyStateProps {
  t: (key: string) => string;
  isDark: boolean;
}

export const ShopEmptyState: React.FC<ShopEmptyStateProps> = ({ t, isDark }) => {
  return (
    <div className={cn(
      "text-center py-20 rounded-3xl",
      !isDark ? "bg-white" : "bg-white/5"
    )}>
      <div className={cn(
        "w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center",
        !isDark ? "bg-slate-100 text-slate-400" : "bg-white/10 text-white/40"
      )}>
        <ShoppingBag className="w-10 h-10" />
      </div>
      <h3 className={cn(
        "text-xl font-bold mb-2",
        !isDark ? "text-slate-900" : "text-white"
      )}>
        {t('shop.no_profiles')}
      </h3>
      <p className={cn(
        !isDark ? "text-slate-500" : "text-white/50"
      )}>
        {t('shop.create_profile_hint')}
      </p>
    </div>
  );
};
