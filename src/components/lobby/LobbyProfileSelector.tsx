import React from 'react';
import { X, Trophy } from 'lucide-react';
import { cn } from '@/utils/cn';
import { PlayerAvatar } from '@/components/game/PlayerAvatar';
import type { UserProfile, Player } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface LobbyProfileSelectorProps {
  player: Player;
  players: Player[];
  profiles: UserProfile[];
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onSelect: (playerId: string, profileId: string) => void;
  onQuickCreate: (playerId: string) => void;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const LobbyProfileSelector: React.FC<LobbyProfileSelectorProps> = ({
  player,
  players,
  profiles,
  theme,
  t,
  onSelect,
  onQuickCreate,
  onClose,
  onNavigate,
}) => {
  const { playSound } = useSound();
  // Filter available profiles: exclude those assigned to other players
  const availableProfiles = profiles.filter(p => 
    !players.some(pl => pl.profileId === p.id && pl.id !== player.id)
  );

  return (
    <>
      {/* Desktop/Tablet Popover */}
      <div className={cn(
        "hidden sm:flex absolute z-50 top-full left-0 right-0 mt-2 rounded-2xl border-2 shadow-2xl flex-col max-h-80 animate-in fade-in zoom-in-95 duration-200",
        theme === 'light'
          ? "bg-white border-slate-200 shadow-blue-500/20"
          : "bg-slate-900 border-slate-800 shadow-black/40"
      )}>
        <div className="flex items-center justify-between p-3 border-b border-dashed" style={{ borderColor: theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)' }}>
          <div className="text-xs font-black uppercase tracking-widest opacity-60 pl-1">{t('lobby.select_profile')}</div>
          <div className="flex items-center gap-1">
            {!player.profileId && player.name.trim() && (
              <button 
                className="inline-flex items-center justify-center transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] bg-transparent h-6 px-2 text-[10px] uppercase font-black text-emerald-500 hover:text-emerald-600 hover:bg-emerald-500/10 rounded-lg"
                onClick={() => {
                  playSound('click2');
                  onQuickCreate(player.id);
                }}
              >
                {t('common.save')}
              </button>
            )}
            <button 
              className={cn(
                "inline-flex items-center justify-center transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] bg-transparent h-6 px-2 text-[10px] uppercase font-black rounded-lg",
                theme === 'light' ? "hover:bg-slate-100 text-slate-900" : "hover:bg-slate-800 text-slate-200"
              )}
              onClick={() => {
                playSound('click2');
                onNavigate('/profiles');
              }}
            >
              {t('common.manage')}
            </button>
            <button
              className={cn(
                "p-2 rounded-lg transition-colors hover:bg-slate-800 text-slate-500",
                theme === 'light' ? "hover:bg-slate-100 text-slate-400" : "hover:bg-slate-800 text-slate-500"
              )}
              onClick={() => {
                playSound('click2');
                onClose();
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className={cn(
          "max-h-60 overflow-y-auto space-y-2 p-1 custom-scrollbar",
          "scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700"
        )}>
          {availableProfiles.length > 0 ? (
            <>
              {availableProfiles.map(profileItem => (
                <button
                  key={profileItem.id}
                  onClick={() => { 
                    playSound('click2');
                    onSelect(player.id, profileItem.id); 
                    onClose(); 
                  }}
                  className={cn(
                    "w-full flex items-center gap-4 p-3 rounded-2xl transition-all text-left group/item border-2 border-transparent",
                    theme === 'light' 
                      ? "hover:bg-blue-50 hover:border-blue-100 active:bg-blue-100 active:scale-[0.98]" 
                      : "hover:bg-slate-800 hover:border-slate-700 active:bg-slate-700 active:scale-[0.98]"
                  )}
                >
                  <PlayerAvatar 
                    profileId={profileItem.id} 
                    size="md" 
                    className="w-10 h-10 text-lg shadow-sm transition-transform group-hover/item:scale-110"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate text-sm">{profileItem.name}</div>
                    <div className="flex items-center gap-3 text-xs opacity-60 font-bold mt-1">
                      <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-yellow-500" /> {profileItem.stats.gamesWon}</span>
                      <span className="flex items-center gap-1 bg-slate-500/10 px-2 py-0.5 rounded-md">{t('profile.level_short')} {Math.floor(profileItem.stats.totalScore / 1000) + 1}</span>
                    </div>
                  </div>
                </button>
              ))}
            </>
          ) : (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm opacity-40 font-medium">
                {profiles.length === 0 ? t('lobby.no_profiles_yet') : t('lobby.all_profiles_used')}
              </p>
              <button 
                onClick={() => onNavigate('/profiles')}
                className="inline-flex items-center justify-center transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] border-[var(--border-color)] bg-transparent hover:bg-[var(--border-color)] active:border-b-2 active:translate-y-[2px] px-10 tracking-widest w-full text-xs uppercase font-black h-12 rounded-xl border-2"
              >
                {t('lobby.create_first_profile')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      <div className="fixed inset-0 z-[100] sm:hidden flex flex-col justify-end">
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => {
            playSound('click2');
            onClose();
          }}
        />
        <div className={cn(
          "relative w-full rounded-t-2xl p-4 pb-8 border-t-2 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[85vh] flex flex-col",
          theme === 'light' 
            ? "bg-white border-slate-200" 
            : "bg-slate-900 border-slate-800"
        )}>
          {/* Handle bar for visual cue */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-slate-300/50" />

          <div className="flex items-center justify-between mb-4 mt-2">
            <h3 className={cn(
              "text-lg font-black uppercase tracking-widest pl-1",
              theme === 'light' ? "text-slate-900" : "text-white"
            )}>
              {t('lobby.select_profile')}
            </h3>
            <button
              className={cn(
                "p-2 rounded-lg transition-colors",
                theme === 'light' ? "hover:bg-slate-100 text-slate-400" : "hover:bg-slate-800 text-slate-500"
              )}
              onClick={() => {
                playSound('click2');
                onClose();
              }}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4 shrink-0">
            {!player.profileId && player.name.trim() && (
              <button 
                className="h-12 px-4 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-b-4 transition-all active:scale-95 active:border-b-2 active:translate-y-0.5 disabled:opacity-50 bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-600"
                onClick={() => {
                  playSound('click2');
                  onQuickCreate(player.id);
                }}
              >
                {t('common.save')}
              </button>
            )}
            <button 
              className={cn(
                "h-12 px-4 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-b-4 transition-all active:scale-95 active:border-b-2 active:translate-y-0.5 disabled:opacity-50",
                theme === 'light' 
                  ? "bg-white text-slate-600 border-slate-200 hover:bg-slate-50" 
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700",
                (!player.profileId && player.name.trim()) ? "" : "col-span-2"
              )}
              onClick={() => {
                playSound('click2');
                onNavigate('/profiles');
              }}
            >
              {t('common.manage')}
            </button>
          </div>

          <div className="overflow-y-auto min-h-0 space-y-2 pr-1 custom-scrollbar">
            {availableProfiles.length > 0 ? (
              <>
                {availableProfiles.map(profileItem => (
                  <button
                    key={profileItem.id}
                    onClick={() => { 
                      playSound('click2');
                      onSelect(player.id, profileItem.id); 
                      onClose(); 
                    }}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left border-2",
                      theme === 'light' 
                        ? "bg-slate-50 border-slate-100 hover:bg-blue-50 hover:border-blue-200 active:bg-blue-100" 
                        : "bg-slate-950/50 border-slate-800 hover:bg-slate-800 hover:border-slate-700 active:bg-slate-700"
                    )}
                  >
                    <PlayerAvatar 
                      profileId={profileItem.id} 
                      size="md" 
                      className="w-12 h-12 text-xl shadow-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold truncate text-base mb-1">{profileItem.name}</div>
                      <div className="flex items-center gap-3 text-xs opacity-60 font-bold">
                        <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-yellow-500" /> {profileItem.stats.gamesWon}</span>
                        <span className="flex items-center gap-1 bg-slate-500/10 px-2 py-0.5 rounded-md">{t('profile.level_short')} {Math.floor(profileItem.stats.totalScore / 1000) + 1}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </>
            ) : (
              <div className="py-12 text-center space-y-4">
                <p className="text-sm opacity-40 font-medium px-8">
                  {profiles.length === 0 ? t('lobby.no_profiles_yet') : t('lobby.all_profiles_used')}
                </p>
                <button 
                  onClick={() => onNavigate('/profiles')}
                  className="inline-flex items-center justify-center transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] border-[var(--border-color)] bg-transparent hover:bg-[var(--border-color)] active:border-b-2 active:translate-y-[2px] px-10 tracking-widest w-full text-xs uppercase font-black h-12 rounded-xl border-2"
                >
                  {t('lobby.create_first_profile')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
