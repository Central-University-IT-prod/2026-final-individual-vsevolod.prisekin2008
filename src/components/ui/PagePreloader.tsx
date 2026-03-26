import React from 'react';
import { motion } from 'framer-motion';

interface PagePreloaderProps {
  isChanging: boolean;
  onComplete?: () => void;
}

export const PagePreloader: React.FC<PagePreloaderProps> = ({ isChanging }) => {
  const stripes = 9;
  const duration = 0.4;
  const delayStep = 0.05;

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999] flex">
      {Array.from({ length: stripes }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: 0, opacity: 1, originY: 0 }}
          animate={{
            scaleY: isChanging ? 1 : 0,
            opacity: 1,
          }}
          transition={{
            duration,
            delay: i * delayStep,
            ease: [0.45, 0, 0.55, 1],
          }}
          style={{ willChange: 'transform' }}
          className="flex-1 h-full bg-white dark:bg-slate-900"
        />
      ))}
    </div>
  );
};
