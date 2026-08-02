import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Atom, Terminal } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('Initializing Physics Engine...');
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const steps = [
    'Initializing Physics Engine...',
    'Loading Web Components & Shaders...',
    'Fetching Syed Adeel Rashid Profile...',
    'Optimizing Lighthouse Score Metrics...',
    'Rendering Portfolio Experience...'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onCompleteRef.current();
          }, 300);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 20) + 15;
        const stepIdx = Math.min(Math.floor((next / 100) * steps.length), steps.length - 1);
        setCurrentStep(steps[stepIdx]);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onCompleteRef.current();
          }, 300);
          return 100;
        }
        return next;
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        onClick={() => onCompleteRef.current()}
        className="fixed inset-0 z-50 bg-[#090D16] flex flex-col items-center justify-center p-6 select-none font-sans cursor-pointer"
      >
        {/* Glowing Background Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#10B981]/20 via-[#090D16]/95 to-[#090D16] pointer-events-none" />

        <div className="relative z-10 max-w-md w-full flex flex-col items-center text-center">
          {/* Animated Central Icon */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#10B981]/30 via-[#6366F1]/30 to-[#F59E0B]/30 border border-[#10B981]/50 p-[1px] shadow-[0_0_30px_rgba(16,185,129,0.3)] mb-6 flex items-center justify-center"
          >
            <div className="w-full h-full bg-[#0B0F19] rounded-2xl flex items-center justify-center">
              <Atom className="w-8 h-8 text-[#10B981]" />
            </div>
          </motion.div>

          {/* Title */}
          <h2 className="text-lg md:text-xl font-bold tracking-wider text-white mb-1 font-display">
            SYED MUHAMMAD ADEEL RASHID
          </h2>
          <p className="text-xs uppercase tracking-[0.2em] text-[#10B981] font-mono mb-6">
            Full Stack Web Developer & Strategist
          </p>

          {/* Progress Bar Container */}
          <div className="w-full bg-[#111827] h-2 rounded-full overflow-hidden border border-gray-800 mb-4 p-[1px] relative">
            <motion.div
              className="h-full bg-gradient-to-r from-[#10B981] via-[#6366F1] to-[#F59E0B] rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          {/* Loading Counter & Step info */}
          <div className="w-full flex justify-between items-center text-xs font-mono text-gray-400">
            <span className="flex items-center gap-2 text-gray-300 truncate">
              <Terminal className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
              <span className="truncate">{currentStep}</span>
            </span>
            <span className="text-[#10B981] font-bold text-sm ml-2">{progress}%</span>
          </div>

          <p className="mt-6 text-[11px] font-mono text-gray-500">
            Click anywhere to skip
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

