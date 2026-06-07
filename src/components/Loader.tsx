import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

const MOTIVATIONAL_QUOTES = [
  'PREPARING OLYMPIC PLATFORMS...',
  'CALIBRATING SOLID IRON WEIGHTS...',
  'IGNITING ATHLETIC FOCUS...',
  'LOADING PUSHKAR POWERHOUSE...',
];

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    // Progress increment
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        // Random incremental values to look organic
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    // Quote switcher
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 1200);

    return () => quoteInterval2 => clearInterval(quoteInterval);
    const quoteInterval2 = quoteInterval; 
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        id="loading-screen"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
      >
        {/* Background ambient red glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary-accent/15 rounded-full blur-[100px] pointer-events-none" />

        {/* Center Loading Graphic */}
        <div className="relative mb-12 flex flex-col items-center">
          {/* Animated Barbell */}
          <div className="relative w-72 h-16 flex items-center justify-center animate-lifting mb-4">
            {/* Left Weight Plates */}
            <div className="flex gap-1 items-center mr-1">
              <div className="w-4 h-16 bg-neutral-800 rounded-sm border border-neutral-700" />
              <div className="w-6 h-14 bg-neutral-900 border border-neutral-700 flex items-center justify-center rounded-sm">
                <span className="text-[6px] font-mono font-bold text-neutral-400">25</span>
              </div>
              <div className="w-5 h-12 bg-neutral-800 border border-neutral-750 rounded-sm" />
              <div className="w-2 h-8 bg-neutral-700 rounded-sm" />
            </div>

            {/* Barbell Center Shaft */}
            <div className="flex-1 h-3 bg-gradient-to-r from-neutral-600 via-zinc-400 to-neutral-600 relative border-y border-neutral-500">
              {/* Hands Grip Knurling */}
              <div className="absolute left-4 w-8 h-2.5 bg-neutral-800 opacity-60 pattern-knurl" />
              <div className="absolute right-4 w-8 h-2.5 bg-neutral-800 opacity-60 pattern-knurl" />
              {/* Center Glow Accent */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary-accent rounded-full blur-[4px] opacity-80" />
            </div>

            {/* Right Weight Plates */}
            <div className="flex gap-1 items-center ml-1">
              <div className="w-2 h-8 bg-neutral-700 rounded-sm" />
              <div className="w-5 h-12 bg-neutral-800 border border-neutral-750 rounded-sm" />
              <div className="w-6 h-14 bg-neutral-900 border border-neutral-700 flex items-center justify-center rounded-sm">
                <span className="text-[6px] font-mono font-bold text-neutral-400">25</span>
              </div>
              <div className="w-4 h-16 bg-neutral-800 rounded-sm border border-neutral-700" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-primary-accent animate-pulse" />
            <span className="font-bebas text-3xl tracking-wider text-white">THE POWER HOUSE</span>
          </div>
          <span className="text-xs font-mono tracking-widest text-[#FF5A1F] mt-1">ESTD. 2016 • PUSHKAR</span>
        </div>

        {/* Counter and Progress Bar */}
        <div className="w-64 max-w-sm flex flex-col items-center">
          <span className="font-bebas text-6xl text-white tracking-widest font-bold">
            {progress}%
          </span>
          
          <div className="w-full h-[3px] bg-neutral-900 rounded-full overflow-hidden mt-3 mb-6 relative">
            <motion.div 
              className="h-full bg-primary-accent" 
              style={{ width: `${progress}%` }}
              layoutId="loadbar"
            />
          </div>

          {/* Motivational Messages with simple fade transitions */}
          <div className="h-6 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.8, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 text-center"
              >
                {MOTIVATIONAL_QUOTES[quoteIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
