import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 400); // Small delay for fade transition after 100%
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(oldProgress + diff, 100);
      });
    }, 120);

    return () => {
      clearInterval(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-darkBg text-slate-100"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div className="w-full max-w-xs px-4">
        {/* Monogram/Logo text */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center">
            <h1 className="text-3xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 font-sans">
              VASU GOEL
            </h1>
            <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500 font-mono mt-1">
              Developer Portfolio
            </p>
          </div>
        </motion.div>

        {/* Progress Bar Container */}
        <div className="h-[2px] w-full bg-slate-900 rounded-full overflow-hidden mb-3">
          <motion.div 
            className="h-full bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.1 }}
          />
        </div>

        {/* Loading text */}
        <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
          <span>INITIALIZING</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
