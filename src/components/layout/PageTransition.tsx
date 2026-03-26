import React from 'react';
import { motion, type Variants } from 'framer-motion';

const STRIP_COUNT = 7; // Number of vertical strips

const stripVariants: Variants = {
  initial: {
    scaleY: 1,
    originY: 1, // Anchored at bottom
  },
  animate: (i: number) => ({
    scaleY: 0,
    originY: 1, // Shrink towards bottom
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1], // Custom easing (cubic-bezier)
      delay: 0.1 + i * 0.05, // Stagger effect
    },
  }),
  exit: (i: number) => ({
    scaleY: 1,
    originY: 0, // Grow from top
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.05,
    },
  }),
};

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <>
      {/* The content of the page */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.4 } }}
        exit={{ opacity: 1, transition: { duration: 0.1 } }}
        className="w-full h-full"
      >
        {children}
      </motion.div>

      {/* The Overlay Strips */}
      <div className="fixed inset-0 z-[9999] flex pointer-events-none flex-row">
        {Array.from({ length: STRIP_COUNT }).map((_, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={stripVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex-1 h-full bg-white dark:bg-[#121212] border-r border-black/5 dark:border-white/5 last:border-r-0"
            // Theme aware colors: White in light mode, Dark in dark mode
          />
        ))}
      </div>
    </>
  );
};
