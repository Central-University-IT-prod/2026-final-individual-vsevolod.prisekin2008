import React, { useRef } from 'react';
import { PlayCircle, Music, X, Image } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface GameEditorQuestionMediaProps {
  question: Question;
  catIndex: number;
  qIndex: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onFileSelect: (e: React.DragEvent<HTMLDivElement> | React.ChangeEvent<HTMLInputElement>, catIndex: number, qIndex: number) => void;
  onChange: (catIndex: number, qIndex: number, field: 'text' | 'answer' | 'value' | 'type' | 'mediaUrl' | 'mediaType', value: string) => void;
}

export const GameEditorQuestionMedia: React.FC<GameEditorQuestionMediaProps> = ({
  question,
  catIndex,
  qIndex,
  theme,
  t,
  onFileSelect,
  onChange,
}) => {
  const { playSound } = useSound();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    onFileSelect(e, catIndex, qIndex);
  };

  const handleClick = () => {
    playSound('click2');
    fileInputRef.current?.click();
  };

  return (
    <div 
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={handleClick}
      className={cn(
        "relative group rounded-xl border-2 transition-all overflow-hidden cursor-pointer",
        // If has media: show it. If not: show placeholder.
        question.mediaType && question.mediaUrl 
          ? (theme === 'light' ? "border-slate-200 bg-white" : "border-slate-700 bg-black/20")
          : (theme === 'light' 
               ? "border-dashed border-slate-300 hover:border-blue-400 bg-slate-50 hover:bg-blue-50" 
               : "border-dashed border-slate-700 hover:border-blue-500 bg-white/5 hover:bg-blue-900/20")
      )}
      style={{ minHeight: (question.mediaType && question.mediaUrl) ? 'auto' : '160px' }}
    >
      <input 
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={(e) => onFileSelect(e, catIndex, qIndex)}
        onClick={(e) => e.stopPropagation()} 
      />

      {question.mediaType && question.mediaUrl ? (
         <div className="relative w-full bg-black/5 flex justify-center items-center min-h-[200px]">
           {question.mediaType === 'image' ? (
             <img src={question.mediaUrl} alt="Preview" className="max-h-[300px] w-auto object-contain" />
           ) : question.mediaType === 'video' ? (
             <div className="flex flex-col items-center justify-center p-8 text-slate-400">
               <PlayCircle size={48} />
               <span className="mt-2 text-xs uppercase font-bold">{t('game.media_video')}</span>
             </div>
           ) : (
             <div className="flex flex-col items-center justify-center p-8 text-slate-400">
               <Music size={48} />
               <span className="mt-2 text-xs uppercase font-bold">{t('game.media_audio')}</span>
             </div>
           )}
           
           {/* Controls Overlay */}
           <div className="absolute top-2 right-2 flex gap-2" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => {
                   playSound('click2');
                   onChange(catIndex, qIndex, 'mediaType', '');
                   onChange(catIndex, qIndex, 'mediaUrl', '');
                }}
                className="p-1.5 rounded-lg bg-black/50 text-white hover:bg-red-500 transition-colors backdrop-blur-sm"
                title={t('game.editor_delete_media')}
              >
                <X size={16} />
              </button>
           </div>
         </div>
      ) : (
         <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <div className={cn(
              "p-3 rounded-full mb-2 transition-colors",
              theme === 'light' ? "bg-white text-slate-400 group-hover:text-blue-500 group-hover:scale-110" : "bg-slate-800 text-slate-500 group-hover:text-blue-400 group-hover:scale-110"
            )}>
              <Image size={24} />
            </div>
            <span className={cn(
              "text-xs font-bold uppercase tracking-wider transition-colors",
              theme === 'light' ? "text-slate-400 group-hover:text-blue-600" : "text-slate-500 group-hover:text-blue-400"
            )}>
              {t('game.editor_drag_image')}
            </span>
         </div>
      )}

      {/* Type Switcher Toolbar */}
      <div className="absolute bottom-2 right-2 flex gap-1 bg-black/50 backdrop-blur-md p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
         <button onClick={() => { playSound('click2'); onChange(catIndex, qIndex, 'mediaType', 'image'); }} className={cn("p-1.5 rounded-md hover:bg-white/20 text-white", question.mediaType === 'image' && "bg-blue-500")}> <Image size={14} /> </button>
         <button onClick={() => { playSound('click2'); onChange(catIndex, qIndex, 'mediaType', 'video'); }} className={cn("p-1.5 rounded-md hover:bg-white/20 text-white", question.mediaType === 'video' && "bg-blue-500")}> <PlayCircle size={14} /> </button>
         <button onClick={() => { playSound('click2'); onChange(catIndex, qIndex, 'mediaType', 'audio'); }} className={cn("p-1.5 rounded-md hover:bg-white/20 text-white", question.mediaType === 'audio' && "bg-blue-500")}> <Music size={14} /> </button>
      </div>
    </div>
  );
};
