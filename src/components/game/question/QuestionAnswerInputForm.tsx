import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/hooks/useTranslation';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { Button } from '@/components/ui/Button';
import { useSound } from '@/hooks/useSound';
import { type Player } from '@/types/game';

interface QuestionAnswerInputFormProps {
  player: Player;
  playerInput: string;
  setPlayerInput: (value: string) => void;
  onSubmit: (e?: React.FormEvent) => void;
  isVerifying: boolean;
  theme: 'light' | 'dark';
  lang: 'ru' | 'en';
}

export const QuestionAnswerInputForm: React.FC<QuestionAnswerInputFormProps> = ({
  player,
  playerInput,
  setPlayerInput,
  onSubmit,
  isVerifying,
  theme,
  lang,
}) => {
  const { t } = useTranslation();
  const { playSound } = useSound();
  const { 
    isListening, 
    transcript, 
    isVoiceDetected, 
    lang: recognitionLang, 
    setLang: setRecognitionLang, 
    startListening, 
    stopListening, 
    browserSupportsSpeechRecognition 
  } = useSpeechRecognition();

  useEffect(() => {
    setRecognitionLang(lang === 'ru' ? 'ru-RU' : 'en-US');
  }, [lang, setRecognitionLang]);

  useEffect(() => {
    if (transcript && playerInput !== transcript) {
      setTimeout(() => setPlayerInput(transcript), 0);
    }
  }, [transcript, playerInput, setPlayerInput]);

  return (
    <form onSubmit={onSubmit} className="w-full max-w-2xl space-y-2 md:space-y-4">
      <div className="relative">
        <input
          autoFocus
          data-testid="answer-input"
          type="text"
          value={playerInput}
          onChange={(e) => setPlayerInput(e.target.value)}
          disabled={isVerifying}
          placeholder={isListening ? t('game.speak_placeholder') : t('game.answer_placeholder')}
          className={cn(
            "w-full bg-transparent border-b-4 md:border-b-8 outline-none text-2xl md:text-5xl font-black text-center py-2 md:py-3 transition-all",
            theme === 'light' 
              ? "border-slate-100 focus:border-blue-500 text-slate-900" 
              : "border-slate-800 focus:border-blue-400 text-white",
            isVerifying && "opacity-50",
            isListening && "border-red-500 focus:border-red-500 animate-pulse"
          )}
          style={{ borderBottomColor: isListening ? undefined : (playerInput ? player.color : undefined) }}
        />
        {browserSupportsSpeechRecognition && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {/* Language Switch */}
            <button
              type="button"
              onClick={() => {
                playSound('click2');
                setRecognitionLang(prev => prev === 'ru-RU' ? 'en-US' : 'ru-RU');
              }}
              className={cn(
                "px-1.5 py-0.5 text-[10px] md:text-xs font-bold transition-colors uppercase border rounded",
                theme === 'light'
                  ? "text-slate-500 hover:text-slate-800 border-slate-300 bg-white"
                  : "text-slate-400 hover:text-white border-slate-700 bg-slate-800/50"
              )}
              title={t('game.switch_language')}
            >
              {recognitionLang === 'ru-RU' ? 'RU' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => {
                playSound('click2');
                if (isListening) {
                  stopListening();
                } else {
                  startListening();
                }
              }}
              className={cn(
                "p-2 rounded-full transition-all hover:scale-105 active:scale-95 flex items-center justify-center",
                isListening 
                  ? "text-red-500 bg-red-50 dark:bg-red-900/20" 
                  : "text-slate-300 hover:text-blue-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              )}
              title={isListening ? t('game.stop_recording') : t('game.voice_input')}
            >
              {isListening ? (
                <div className="flex items-center gap-1 h-5 md:h-8 px-1">
                  <motion.div
                    animate={isVoiceDetected ? { height: [4, 12, 4] } : { height: 4 }}
                    transition={isVoiceDetected 
                      ? { repeat: Infinity, duration: 0.5, ease: "easeInOut", delay: 0 }
                      : { duration: 0.2, ease: "easeOut" }
                    }
                    className="w-1 bg-current rounded-full"
                  />
                  <motion.div
                    animate={isVoiceDetected ? { height: [6, 16, 6] } : { height: 6 }}
                    transition={isVoiceDetected 
                      ? { repeat: Infinity, duration: 0.4, ease: "easeInOut", delay: 0.1 }
                      : { duration: 0.2, ease: "easeOut" }
                    }
                    className="w-1 bg-current rounded-full"
                  />
                  <motion.div
                    animate={isVoiceDetected ? { height: [4, 10, 4] } : { height: 4 }}
                    transition={isVoiceDetected 
                      ? { repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.2 }
                      : { duration: 0.2, ease: "easeOut" }
                    }
                    className="w-1 bg-current rounded-full"
                  />
                </div>
              ) : (
                <Mic className="w-5 h-5 md:w-8 md:h-8" />
              )}
            </button>
          </div>
        )}
      </div>
      
      <div className="flex justify-center gap-6">
        <Button 
          type="submit"
          disabled={!playerInput.trim() || isVerifying}
          className="h-12 md:h-16 px-6 md:px-10 rounded-xl md:rounded-[2rem] bg-emerald-600 hover:bg-emerald-500 text-white text-sm md:text-lg font-black uppercase shadow-lg md:shadow-2xl shadow-emerald-500/40 border-b-4 border-emerald-800 active:border-b-0 active:translate-y-1 transition-all disabled:opacity-50 disabled:scale-100"
        >
          {isVerifying ? (
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 md:w-6 md:h-6 border-2 md:border-4 border-white/30 border-t-white rounded-full animate-spin" />
              {t('game.checking')}
            </div>
          ) : (
            t('game.answer_button')
          )}
        </Button>
      </div>
    </form>
  );
};
