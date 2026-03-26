import React from 'react';
import { cn } from '@/utils/cn';

interface QuestionMediaProps {
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'audio';
  isAnswering: boolean;
  theme: 'light' | 'dark';
}

export const QuestionMedia: React.FC<QuestionMediaProps> = ({
  mediaUrl,
  mediaType,
  isAnswering,
  theme,
}) => {
  if (!mediaUrl) return null;

  return (
    <div className={cn(
      "flex justify-center w-full transition-all duration-500",
      isAnswering ? "flex-1 min-h-0" : ""
    )}>
      {mediaType === 'video' ? (
        <video 
          src={mediaUrl} 
          controls 
          autoPlay 
          className={cn(
            "max-w-full rounded-2xl shadow-2xl border-4 border-slate-200 dark:border-slate-800 bg-black transition-all duration-500",
            isAnswering ? "max-h-[20vh] md:max-h-[25vh]" : "max-h-[40vh] md:max-h-[50vh]"
          )}
        />
      ) : mediaType === 'audio' ? (
        <div className={cn(
          "p-6 rounded-2xl flex flex-col items-center gap-4 w-full max-w-md border-2 shadow-xl transition-all duration-500",
          theme === 'light' ? "bg-white border-slate-100" : "bg-slate-900 border-slate-800",
          isAnswering ? "scale-90" : "scale-100"
        )}>
          <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
          </div>
          <audio 
            src={mediaUrl} 
            controls 
            autoPlay 
            className="w-full"
          />
        </div>
      ) : (
        <img 
          src={mediaUrl} 
          alt="Question illustration" 
          className={cn(
            "max-w-full rounded-2xl shadow-2xl border-4 border-slate-200 dark:border-slate-800 object-contain bg-black/5 transition-all duration-500",
            isAnswering ? "max-h-[20vh] md:max-h-[25vh]" : "max-h-[40vh] md:max-h-[50vh]"
          )}
        />
      )}
    </div>
  );
};
