'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import weddingData from '@/data/weddingData';

export default function OpeningScreen({ data = weddingData, onOpen, onStartAudio }) {
  const groom = data?.groom || weddingData.groom;
  const bride = data?.bride || weddingData.bride;

  const [phase, setPhase] = useState('loading'); // 'loading' -> 'ready'
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 20 + 14;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => setPhase('ready'), 220);
      }
      setLoadingProgress(Math.min(Math.round(p), 100));
    }, 80);

    return () => clearInterval(interval);
  }, []);

  const handleOpenInvitation = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (phase !== 'ready' || isFinishing) return;

      setIsFinishing(true);

      if (onStartAudio) {
        try {
          onStartAudio();
        } catch (err) {
          console.warn('Audio play notice:', err);
        }
      }

      setTimeout(() => {
        onOpen();
      }, 450);
    },
    [phase, isFinishing, onStartAudio, onOpen]
  );

  return (
    <motion.div
      className={`intro-fullscreen-container select-none overflow-hidden ${
        phase === 'ready' ? 'cursor-pointer' : 'cursor-default'
      }`}
      onClick={phase === 'ready' ? handleOpenInvitation : undefined}
      animate={isFinishing ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      {/* Background Petals Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: "url('/images/bg-petals.jpg')",
          transform: phase === 'ready' ? 'scale(1.03)' : 'scale(1)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(28, 4, 10, 0.38) 0%, rgba(18, 2, 6, 0.72) 100%)',
        }}
      />

      {/* Phase 1: Minimal Burgundy & Gold Preloader */}
      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            key="compact-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#1C0409] p-4 select-none"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="font-heading tracking-[0.25em] text-2xl sm:text-3xl text-[#FAF5EE] font-light mb-3">
                {groom.firstName[0]}{' '}
                <span className="text-[#D4AF6A] font-serif italic text-xl sm:text-2xl">&amp;</span>{' '}
                {bride.firstName[0]}
              </div>

              <div className="w-32 sm:w-40 h-[1.5px] bg-[#D4AF6A]/25 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#D4AF6A] rounded-full"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>

              <span className="font-body text-[8.5px] tracking-[0.32em] uppercase text-[#EADFD7]/70 mt-3 font-medium">
                INVITATION {loadingProgress}%
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 2: Centered Invitation Cover */}
      <AnimatePresence>
        {phase === 'ready' && (
          <motion.div
            key="cover-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto"
          >
            {/* Subtle Gold Frame */}
            <div className="px-6 py-10 sm:px-12 sm:py-14 rounded-3xl border border-[#D4AF6A]/30 bg-[#1E0409]/45 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.45)] flex flex-col items-center">
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="font-body text-[10px] sm:text-xs tracking-[0.38em] uppercase text-[#D4AF6A] font-semibold mb-3"
              >
                WEDDING INVITATION
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.22 }}
                className="font-script text-[#FAF5EE] text-5xl sm:text-6xl md:text-7xl font-normal tracking-wide leading-tight py-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                {groom.firstName} &amp; {bride.fullName}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.34 }}
                className="font-body text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#EADFD7]/85 mt-3"
              >
                JANUARY 9 &amp; 10, 2027
              </motion.p>

              {/* Divider + Tap To Open */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.42 }}
                className="flex items-center justify-center gap-3 sm:gap-4 mt-7"
              >
                <div className="w-10 sm:w-16 h-[1px] bg-[#D4AF6A]/70" />
                <span className="font-heading tracking-[0.32em] text-[10px] sm:text-xs text-[#D4AF6A] uppercase font-semibold">
                  TAP TO OPEN
                </span>
                <div className="w-10 sm:w-16 h-[1px] bg-[#D4AF6A]/70" />
              </motion.div>

              {/* Pulsing Gold Seal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="relative mt-7 flex items-center justify-center cursor-pointer"
                onClick={handleOpenInvitation}
              >
                <motion.div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full"
                  style={{ border: '1.5px solid #D4AF6A' }}
                  animate={{
                    scale: [1, 1.42, 1],
                    opacity: [0.95, 0.25, 0.95],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <div className="absolute w-3 h-3 rounded-full bg-[#D4AF6A] shadow-[0_0_14px_#D4AF6A]" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
