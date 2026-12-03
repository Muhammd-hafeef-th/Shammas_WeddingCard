'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import weddingData from '@/data/weddingData';

export default function OpeningScreen({ data = weddingData, onOpen, onStartAudio }) {
  const groom = data?.groom || weddingData.groom;
  const bride = data?.bride || weddingData.bride;

  // Phases: 'loading' -> 'ready' -> 'playing'
  const [phase, setPhase] = useState('loading');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  const videoRef = useRef(null);
  const watchdogRef = useRef(null);
  const videoReadyRef = useRef(false);
  const phaseRef = useRef('loading');

  const enterReadyPhase = useCallback(() => {
    if (phaseRef.current !== 'loading') return;
    phaseRef.current = 'ready';
    setPhase('ready');
  }, []);

  // 1. Preload video & animate luxury progress bar (runs once on mount)
  useEffect(() => {
    let p = 0;
    let readyTimer = null;

    const interval = setInterval(() => {
      if (phaseRef.current !== 'loading') {
        clearInterval(interval);
        return;
      }

      const cap = videoReadyRef.current ? 100 : 88;
      p += Math.random() * 16 + 10;
      if (p >= cap) {
        p = cap;
      }
      setLoadingProgress(Math.min(Math.round(p), 100));

      if (p >= 100 && videoReadyRef.current) {
        clearInterval(interval);
        readyTimer = setTimeout(enterReadyPhase, 180);
      }
    }, 80);

    // Safety cap: never block user longer than 2.4s even on slow connections
    const fallbackTimer = setTimeout(() => {
      videoReadyRef.current = true;
      setLoadingProgress(100);
      clearInterval(interval);
      readyTimer = setTimeout(enterReadyPhase, 180);
    }, 2400);

    return () => {
      clearInterval(interval);
      clearTimeout(fallbackTimer);
      if (readyTimer) clearTimeout(readyTimer);
    };
  }, [enterReadyPhase]);

  // 2. Configure inline mobile video playback
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('x5-playsinline', 'true');

    if (video.readyState >= 2) {
      videoReadyRef.current = true;
    }

    return () => {
      if (watchdogRef.current) clearTimeout(watchdogRef.current);
    };
  }, []);

  // 3. Transition smoothly to Hero section
  const handleFinishAndOpen = useCallback(() => {
    if (isFinishing) return;
    setIsFinishing(true);

    if (watchdogRef.current) {
      clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }

    setTimeout(() => {
      onOpen();
    }, 350);
  }, [isFinishing, onOpen]);

  // 4. Tap envelope or wax seal to play opening video
  const handleOpenInvitation = useCallback(
    async (e) => {
      if (e) e.stopPropagation();
      if (phaseRef.current !== 'ready' || isFinishing) return;

      if (onStartAudio) {
        try {
          onStartAudio();
        } catch (err) {
          console.warn('Audio play notice:', err);
        }
      }

      const video = videoRef.current;
      if (!video) {
        handleFinishAndOpen();
        return;
      }

      phaseRef.current = 'playing';
      setPhase('playing');

      try {
        video.muted = true;
        video.defaultMuted = true;
        if (video.currentTime > 0) {
          video.currentTime = 0;
        }
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Video play interrupted:', err);
            handleFinishAndOpen();
          });
        }
      } catch (err) {
        console.error('Video playback exception:', err);
        handleFinishAndOpen();
        return;
      }

      // Safety watchdog in case onEnded doesn't fire
      if (watchdogRef.current) clearTimeout(watchdogRef.current);
      const durationMs =
        video.duration && isFinite(video.duration) ? Math.ceil(video.duration * 1000) + 500 : 5500;
      watchdogRef.current = setTimeout(() => {
        handleFinishAndOpen();
      }, durationMs);
    },
    [isFinishing, onStartAudio, handleFinishAndOpen]
  );

  // Direct skip to hero section
  const handleDirectSkip = useCallback(
    (e) => {
      e?.stopPropagation();
      if (onStartAudio) {
        try {
          onStartAudio();
        } catch {
          // ignore
        }
      }
      handleFinishAndOpen();
    },
    [onStartAudio, handleFinishAndOpen]
  );

  return (
    <motion.div
      className={`intro-fullscreen-container select-none overflow-hidden ${
        phase === 'ready' ? 'cursor-pointer' : 'cursor-default'
      }`}
      onClick={phase === 'ready' ? handleOpenInvitation : undefined}
      animate={isFinishing ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {/* ── FULL-BLEED BURGUNDY PETAL BACKGROUND (Covers wide/desktop screens) ── */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url('/images/bg-petals.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(20, 3, 8, 0.25) 0%, rgba(14, 2, 5, 0.72) 100%)',
        }}
        aria-hidden="true"
      />

      {/* ── PHASE 1: FAST VIDEO PRELOADER ── */}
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
                LOADING INVITATION {loadingProgress}%
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CENTERED PORTRAIT ENVELOPE STAGE (First Frame + Video) ── */}
      <div className="relative z-[2] w-full h-full md:w-auto md:h-full md:aspect-[9/16] mx-auto flex items-center justify-center overflow-hidden">
        {/* Soft edge blend on wider screens so portrait frame melts into bg-petals.jpg */}
        <div
          className="relative w-full h-full overflow-hidden md:[mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          style={{
            filter: phase === 'ready' ? 'blur(2px) brightness(0.82)' : 'blur(0px) brightness(1)',
            transition: 'filter 0.45s ease',
          }}
        >
          {/* First frame image shown before video plays */}
          <img
            src="/images/firstFrame.png"
            alt="Wedding Envelope"
            className={`absolute inset-0 w-full h-full object-cover object-center select-none transition-opacity duration-300 ${
              phase === 'playing' ? 'opacity-0 pointer-events-none' : 'opacity-100 z-[2]'
            }`}
            draggable={false}
          />

          {/* Envelope opening animation video */}
          <video
            ref={videoRef}
            src="/video/Wedding_envelope_opening_animation_ddccbe03_1080p_erasio.mp4"
            poster="/images/firstFrame.png"
            playsInline
            muted
            preload="auto"
            onCanPlay={() => { videoReadyRef.current = true; }}
            onLoadedData={() => { videoReadyRef.current = true; }}
            onEnded={handleFinishAndOpen}
            onError={() => {
              videoReadyRef.current = true;
              if (phaseRef.current === 'playing') handleFinishAndOpen();
            }}
            className={`absolute inset-0 w-full h-full object-cover object-center ${
              phase === 'playing' ? 'z-[3] opacity-100' : 'z-[1] opacity-0'
            }`}
          />
        </div>
      </div>

      {/* ── PHASE 2: ELEGANT CENTERED OVERLAY ── */}
      <AnimatePresence>
        {phase === 'ready' && (
          <motion.div
            key="envelope-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center pointer-events-none select-none"
          >
            {/* Centered Invitation Stack */}
            <div className="relative flex flex-col items-center gap-3 sm:gap-4 px-4">
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="font-body text-[9.5px] sm:text-[11px] tracking-[0.38em] uppercase text-[#E4C588] font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
              >
                WEDDING INVITATION
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.22 }}
                className="font-script text-[#FAF5EE] text-[2.35rem] sm:text-5xl md:text-6xl font-normal tracking-wide leading-tight whitespace-nowrap drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] flex items-center justify-center"
              >
                <span>{groom.firstName}</span>
                <span className="font-heading italic text-[#E4C588] text-[1.75rem] sm:text-4xl md:text-[2.65rem] mx-3 sm:mx-4 leading-none">
                  &amp;
                </span>
                <span>{bride.firstName}</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="flex items-center justify-center gap-3 sm:gap-4 mt-1"
              >
                <div className="w-8 sm:w-14 h-[1px] bg-[#D4AF6A]/80" />
                <span className="font-body tracking-[0.34em] text-[9.5px] sm:text-[10.5px] text-[#FAF5EE] uppercase font-medium drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] whitespace-nowrap">
                  TAP TO OPEN
                </span>
                <div className="w-8 sm:w-14 h-[1px] bg-[#D4AF6A]/80" />
              </motion.div>

              {/* Pulsing Gold Ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="relative mt-4 sm:mt-6 flex items-center justify-center cursor-pointer pointer-events-auto"
                onClick={handleOpenInvitation}
              >
                <motion.div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full"
                  style={{ border: '1.5px solid #E5B869' }}
                  animate={{
                    scale: [1, 1.42, 1],
                    opacity: [0.9, 0.25, 0.9],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <div className="absolute w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#E5B869] shadow-[0_0_12px_#E5B869]" />
              </motion.div>
            </div>

            {/* Discreet Skip Button in bottom-right */}
            <button
              type="button"
              onClick={handleDirectSkip}
              className="absolute bottom-5 right-5 pointer-events-auto font-body text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#EADFD7]/75 hover:text-[#D4AF6A] transition-colors cursor-pointer py-1.5 px-3 z-30"
              aria-label="Skip to Invitation"
            >
              SKIP TO INVITATION &rarr;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
