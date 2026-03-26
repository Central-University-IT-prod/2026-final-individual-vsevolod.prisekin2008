import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface SpeechBubbleProps {
  text: string;
  onTypingComplete?: () => void;
  className?: string;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({ 
  text, 
  onTypingComplete,
  className = '' 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const textRef = useRef(text);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    textRef.current = text;
    
    let currentIndex = 0;
    
    const typeNextChar = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
        timeoutRef.current = setTimeout(typeNextChar, 30); // Typing speed
      } else {
        setIsTyping(false);
        if (onTypingComplete) onTypingComplete();
      }
    };

    timeoutRef.current = setTimeout(typeNextChar, 30);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text, onTypingComplete]);

  const handleSkipTyping = () => {
    if (isTyping) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setDisplayedText(text);
      setIsTyping(false);
      onTypingComplete?.();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className={`relative bg-white text-gray-900 p-4 md:p-6 rounded-2xl shadow-xl max-w-md border-2 border-gray-200 ${className}`}
      onClick={handleSkipTyping}
    >
      {/* Triangle pointer to the right (towards Motti) - Desktop */}
      <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-6 bg-white border-t-2 border-r-2 border-gray-200 transform rotate-45 -translate-y-1/2" />
      
      {/* Triangle pointer to the top (towards Motti) - Mobile */}
      <div className="md:hidden absolute -top-3 left-1/2 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 transform rotate-45 -translate-x-1/2" />
      
      <p className="text-sm md:text-lg font-medium leading-relaxed font-raleway min-h-[4rem]">
        {displayedText}
        {isTyping && <span className="animate-pulse">|</span>}
      </p>
    </motion.div>
  );
};
