import React from 'react';
import { Image, PlayCircle, Music, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';
import { useSound } from '@/hooks/useSound';

interface GameEditorMediaAreaProps {
  question: Question;
  catIndex: number;
  qIndex: number;
  theme: 'light' | 'dark';
  t: (key: string) => string;
  onChange: (catIndex: number, qIndex: number, field: 'mediaUrl' | 'mediaType', value: string) => void;
}

export const GameEditorMediaArea: React.FC<GameEditorMediaAreaProps> = ({
  question,
  catIndex,
  qIndex,
  theme,
  t,
  onChange,
}) => {
  const { playSound } = useSound();

  const handleFileSelect = (e: React.DragEvent<HTMLDivElement> | React.ChangeEvent<HTMLInputElement>) => {
    let file: File | null = null;
    
    if ('dataTransfer' in e) {
      e.preventDefault();
      e.stopPropagation();
      file = e.dataTransfer.files[0];
    } else {
      file = e.target.files?.[0] || null;
    }
    
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onChange(catIndex, qIndex, 'mediaType', 'image');
          onChange(catIndex, qIndex, 'mediaUrl', event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div 
        onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
        onDrop={handleFileSelect}
        onClick={() => {
            playSound('click2');
            const fileInput = document.getElementById(`file-upload-${catIndex}-${qIndex}`);
            if (fileInput) fileInput.click();
        }}
        className={cn(
          "relative group rounded-xl border-2 transition-all overflow-hidden cursor-pointer",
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
          id={`file-upload-${catIndex}-${qIndex}`}
          data-testid="media-upload-input"
          className="hidden"
          accept="image/*"
          onChange={handleFileSelect}
          onClick={(e) => e.stopPropagation()} 
        />

        {question.mediaType && question.mediaUrl ? (
          <div data-testid="media-preview" className="relative w-full bg-black/5 flex justify-center items-center min-h-[200px]">
            {question.mediaType === 'image' ? (
              <img src={question.mediaUrl} alt="Preview" className="max-h-[300px] w-auto object-contain" />
            ) : question.mediaType === 'video' ? (
              <div className="flex flex-col items-center justify-center p-8 text-slate-400">
                <PlayCircle size={48} />
                <span className="mt-2 text-xs uppercase font-bold">{t('game.media_video') || "Видео"}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-slate-400">
                <Music size={48} />
                <span className="mt-2 text-xs uppercase font-bold">{t('game.media_audio') || "Аудио"}</span>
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
                data-testid="delete-media-btn"
                className="p-1.5 rounded-lg bg-black/50 text-white hover:bg-red-500 transition-colors backdrop-blur-sm"
                title={t('game.editor_delete_media') || "Удалить медиа"}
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
              {t('game.editor_drag_image') || "Нажмите или перетащите изображение"}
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

      {/* URL Input for Video/Audio */}
      {(question.mediaType === 'video' || question.mediaType === 'audio') && (
        <input 
          type="text"
          value={question.mediaUrl || ''}
          onChange={(e) => onChange(catIndex, qIndex, 'mediaUrl', e.target.value)}
          placeholder={t('game.editor_media_link_placeholder') || "Ссылка на медиафайл"}
          className={cn(
            "w-full px-3 py-2 rounded-xl border-2 text-xs outline-none focus:ring-2 transition-all",
            theme === 'light' ? "bg-white border-slate-200 focus:border-blue-500" : "bg-slate-900 border-slate-700 focus:border-blue-500"
          )}
        />
      )}
    </>
  );
};
