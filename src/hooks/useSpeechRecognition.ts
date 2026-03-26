import { useState, useEffect, useCallback, useRef } from 'react';
import type { 
  SpeechRecognitionEvent, 
  SpeechRecognitionErrorEvent, 
  SpeechRecognitionInstance 
} from '@/types/speech';
import { processTranscript } from '@/utils/text-processing';

// Helper to access window safely
const getSpeechRecognition = (): { new(): SpeechRecognitionInstance } | null => {
  if (typeof window === 'undefined') return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
};

export const useSpeechRecognition = (initialLang: string = 'ru-RU') => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isVoiceDetected, setIsVoiceDetected] = useState(false);
  const [lang, setLang] = useState(initialLang);
  const [browserSupportsSpeechRecognition, setBrowserSupportsSpeechRecognition] = useState(false);
  
  // Use ref for the recognition instance to avoid state mutation issues and frequent re-renders
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  // Initialize recognition
  useEffect(() => {
    const SpeechRecognition = getSpeechRecognition();
    if (SpeechRecognition) {
      setBrowserSupportsSpeechRecognition(true);
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = lang;
      recognitionRef.current = recognitionInstance;
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  // Update lang
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = lang;
    }
  }, [lang]);

  // Setup event listeners
  useEffect(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let fullTranscript = '';
      for (let i = 0; i < event.results.length; ++i) {
        fullTranscript += event.results[i][0].transcript;
      }
      
      const processedTranscript = processTranscript(fullTranscript);

      setTranscript(processedTranscript);
    };

    recognition.onend = () => {
      setIsListening(false);
      setIsVoiceDetected(false);
      setTranscript(''); 
    };

    recognition.onspeechstart = () => {
      setIsVoiceDetected(true);
    };

    recognition.onspeechend = () => {
      setIsVoiceDetected(false);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
      setIsVoiceDetected(false);
    };

    // No cleanup here as we don't want to remove listeners/abort unless unmounting (handled in init effect)
    // But if we wanted to be cleaner, we could nullify handlers.
    // However, existing logic was fine.
  }, []); // Run once to attach handlers to the ref instance

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      try {
        setTranscript('');
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Failed to start recognition', error);
      }
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
        setIsListening(false);
      } catch (error) {
        console.error('Failed to stop recognition', error);
      }
    }
  }, [isListening]);

  return {
    isListening,
    transcript,
    isVoiceDetected,
    startListening,
    stopListening,
    browserSupportsSpeechRecognition,
    setLang,
    lang
  };
};
