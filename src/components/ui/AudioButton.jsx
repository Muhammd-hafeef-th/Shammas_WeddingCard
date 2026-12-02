'use client';

import { motion } from 'framer-motion';

export default function AudioButton({ isPlaying, onToggle }) {
  return (
    <div className="fixed bottom-6 left-6 z-50 md:bottom-8 md:left-8">
      <div
        className="relative p-[3px] rounded-full flex items-center justify-center"
        style={{ border: '1px solid rgba(212, 175, 106, 0.45)' }}
      >
        {isPlaying && (
          <motion.div
            className="absolute -inset-1 rounded-full pointer-events-none"
            style={{ border: '1px solid rgba(212, 175, 106, 0.45)' }}
            animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}

        <motion.button
          onClick={onToggle}
          className="relative w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-200 shadow-lg"
          style={{
            background: 'rgba(30, 4, 9, 0.82)',
            border: '1px solid rgba(212, 175, 106, 0.45)',
            backdropFilter: 'blur(8px)',
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          title={isPlaying ? 'Mute music' : 'Play music'}
        >
          {isPlaying ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D4AF6A"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" fill="#D4AF6A" />
              <circle cx="18" cy="16" r="3" fill="#D4AF6A" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D4AF6A"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" fill="#D4AF6A" />
              <circle cx="18" cy="16" r="3" fill="#D4AF6A" />
              <line x1="2" y1="2" x2="22" y2="22" stroke="#FAF5EE" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </motion.button>
      </div>
    </div>
  );
}
