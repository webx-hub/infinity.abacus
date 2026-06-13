import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface LoaderProps {
  onComplete?: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Elegant increments for the progress bar
    const startTime = Date.now();
    const duration = 1500; // Elegant 1.5 seconds virtual duration

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const progressRatio = Math.min(elapsed / duration, 1);
      
      // Use ease-out equivalent curve for smoother acceleration/deceleration
      const easeProgress = Math.round(
        (1 - Math.pow(1 - progressRatio, 3)) * 100
      );
      
      setProgress(easeProgress);

      if (progressRatio < 1) {
        requestAnimationFrame(updateProgress);
      } else {
        // Complete the loader layout
        setTimeout(() => {
          setIsVisible(false);
          if (onComplete) {
            onComplete();
          }
        }, 400); // Small professional pause at 100%
      }
    };

    const animFrame = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(animFrame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="global-site-loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: 'blur(10px)',
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 text-white px-6 text-center select-none overflow-hidden"
        >
          {/* Subtle Ambient Backlight Glow for mobile and desktop */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
            {/* Pulsing and Hovering Animated Logo Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: [0, -8, 0]
              }}
              transition={{
                scale: { duration: 0.5, ease: 'easeOut' },
                opacity: { duration: 0.5 },
                y: { duration: 3, ease: 'easeInOut', repeat: Infinity }
              }}
              className="relative mb-6"
            >
              {/* Outer Glowing Ring */}
              <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-xl scale-125 animate-pulse" />
              
              {/* Main Infinite circle wrapper */}
              <div className="relative bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-black text-6xl w-24 h-24 rounded-full flex items-center justify-center shadow-2xl shadow-amber-500/20">
                <span className="leading-none select-none tracking-tighter" style={{ marginTop: '-4px' }}>
                  ∞
                </span>
              </div>

              {/* Sparkle decorative element representing Abacus/Mental Math clarity */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-1 -right-1 bg-blue-900 border border-amber-400 text-amber-400 p-1.5 rounded-full shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5" />
              </motion.div>
            </motion.div>

            {/* Typography */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-3 w-full"
            >
              <h1 className="text-2xl md:text-3xl font-display font-black text-white tracking-tight uppercase">
                Infinity
              </h1>
              <span className="text-[10px] md:text-xs font-bold font-mono text-amber-400 uppercase tracking-widest block bg-slate-900/60 py-1.5 px-4 rounded-full border border-slate-800 backdrop-blur-[2px] max-w-xs mx-auto">
                Coaching & Abacus • Modasa
              </span>
              <p className="text-xs text-slate-300 font-sans max-w-[280px] mx-auto leading-relaxed">
                Shaping analytical skills, school board success & mental arithmetic speed
              </p>
            </motion.div>

            {/* Performance Progress status indicators */}
            <div className="mt-10 w-full space-y-3">
              {/* Tracker text counters */}
              <div className="flex justify-between items-center text-[10px] tracking-wider text-slate-400 font-mono">
                <span className="uppercase">Initializing Core Module</span>
                <span className="text-amber-400 font-bold">{progress}%</span>
              </div>

              {/* Elegant dual-tone bar loader */}
              <div className="h-2 w-full bg-slate-900 rounded-full border border-slate-800 overflow-hidden relative p-[2px]">
                <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                />
              </div>

              {/* Secure status labels */}
              <div className="text-[9px] text-slate-500 font-mono flex items-center justify-center gap-1.5 pt-1 uppercase">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping duration-1000 shrink-0" />
                <span>Synchronizing GSEB / CBSE Curriculums</span>
              </div>
            </div>
          </div>

          {/* Footer branding */}
          <div className="absolute bottom-6 left-6 right-6 text-center">
            <p className="text-[10px] font-mono text-slate-650 uppercase tracking-widest text-[#475569]">
              Infinity Digital Hub © 2026
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
