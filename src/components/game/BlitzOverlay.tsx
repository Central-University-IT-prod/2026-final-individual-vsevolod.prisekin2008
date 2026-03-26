import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAtomValue } from 'jotai';
import { devModeAtom } from '@/store/game';
import { cn } from '@/utils/cn';
import type { Question } from '@/types/game';
import { useBlitzGameLogic } from '@/hooks/useBlitzGameLogic';
import { BlitzIntro } from './blitz/BlitzIntro';
import { BlitzActive } from './blitz/BlitzActive';
import { BlitzResult } from './blitz/BlitzResult';

interface BlitzOverlayProps {
  question: Question;
}

export const BlitzOverlay: React.FC<BlitzOverlayProps> = ({ question }) => {
  const devMode = useAtomValue(devModeAtom);
  const {
    theme,
    t,
    blitzPhase,
    blitzIndex,
    blitzCorrect,
    blitzTime,
    playerInput,
    setPlayerInput,
    results,
    activePlayer,
    handleStartBlitz,
    handleSubmit,
    isListening,
    startListening,
    stopListening,
    lang,
    setLang
  } = useBlitzGameLogic(question);

  const totalQuestions = question.subQuestions?.length || 3;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center p-6 overflow-hidden",
        theme === 'light' ? "bg-slate-100" : "bg-slate-950"
      )}
    >
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000",
        blitzPhase === 'intro' ? (theme === 'light' ? "bg-yellow-50" : "bg-yellow-950/20") :
        blitzPhase === 'playing' ? (theme === 'light' ? "bg-blue-50" : "bg-blue-950/20") :
        (blitzCorrect === totalQuestions ? "bg-green-500/20" : "bg-red-500/20")
      )}>
         <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </div>

      <AnimatePresence mode="wait">
        {blitzPhase === 'intro' && (
          <BlitzIntro
            question={question}
            theme={theme}
            activePlayer={activePlayer || null}
            onStart={handleStartBlitz}
            t={t}
          />
        )}

        {blitzPhase === 'playing' && (
          <BlitzActive
            question={question}
            theme={theme}
            blitzTime={blitzTime}
            blitzIndex={blitzIndex}
            results={results}
            playerInput={playerInput}
            setPlayerInput={setPlayerInput}
            onSubmit={handleSubmit}
            isListening={isListening}
            startListening={startListening}
            stopListening={stopListening}
            lang={lang}
            setLang={setLang}
            t={t}
          />
        )}

        {blitzPhase === 'result' && (
          <BlitzResult
            question={question}
            blitzCorrect={blitzCorrect}
            totalQuestions={totalQuestions}
            t={t}
          />
        )}
      </AnimatePresence>

      {devMode && blitzPhase === 'playing' && (
        <div className={cn(
          "absolute bottom-4 right-4 p-4 rounded-xl border shadow-2xl backdrop-blur-md z-[60] max-w-sm pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-300",
          theme === 'light' 
            ? "bg-white/95 text-slate-900 border-slate-200/50 shadow-slate-200/50" 
            : "bg-slate-900/95 text-white border-slate-700/50"
        )}>
           <div className="flex items-center gap-2 mb-2">
             <span className={cn(
               "text-[10px] font-mono font-bold uppercase tracking-widest",
               theme === 'light' ? "text-emerald-600" : "text-emerald-400"
             )}>ANSWER</span>
           </div>
           <div className="font-bold text-xl leading-snug">{question.subQuestions?.[blitzIndex]?.answer}</div>
        </div>
      )}
    </motion.div>
  );
};
