'use client';

import { motion } from 'framer-motion';

// Sparse, delicate champagne-gold leaves drifting gently top-to-bottom
const fallingLeaves = [
  { left: '6%', size: 12, duration: 18, delay: 0, sway: 18, rotateStart: -15, rotateEnd: 35, opacity: 0.34 },
  { left: '14%', size: 11, duration: 23, delay: 11, sway: 14, rotateStart: 5, rotateEnd: 45, opacity: 0.26 },
  { left: '22%', size: 10, duration: 21, delay: 4, sway: -16, rotateStart: 20, rotateEnd: -25, opacity: 0.28 },
  { left: '30%', size: 13, duration: 19, delay: 14, sway: 16, rotateStart: -20, rotateEnd: 30, opacity: 0.3 },
  { left: '38%', size: 14, duration: 20, delay: 8, sway: 20, rotateStart: 10, rotateEnd: 55, opacity: 0.3 },
  { left: '70%', size: 13, duration: 20, delay: 3, sway: 15, rotateStart: 15, rotateEnd: -30, opacity: 0.32 },
  { left: '78%', size: 11, duration: 22, delay: 9, sway: -16, rotateStart: -12, rotateEnd: 35, opacity: 0.28 },
  { left: '85%', size: 10, duration: 21, delay: 13, sway: -14, rotateStart: -10, rotateEnd: 40, opacity: 0.28 },
  { left: '91%', size: 12, duration: 23, delay: 5, sway: -18, rotateStart: 25, rotateEnd: -20, opacity: 0.3 },
  { left: '96%', size: 11, duration: 20, delay: 17, sway: -12, rotateStart: 8, rotateEnd: -35, opacity: 0.25 },
];

export default function BackgroundEffects() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden select-none"
      aria-hidden="true"
    >
      {fallingLeaves.map((leaf, i) => (
        <motion.div
          key={i}
          className="absolute -top-8"
          style={{
            left: leaf.left,
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
          }}
          initial={{
            y: '-6vh',
            x: 0,
            rotate: leaf.rotateStart,
            opacity: 0,
          }}
          animate={{
            y: ['-6vh', '108vh'],
            x: [0, leaf.sway, -leaf.sway * 0.6, leaf.sway * 0.4, 0],
            rotate: [leaf.rotateStart, leaf.rotateEnd, leaf.rotateStart + 15],
            opacity: [0, leaf.opacity, leaf.opacity, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: leaf.delay,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-full h-full text-[#D4AF6A]"
          >
            <path
              d="M12 2C7.5 6.5 5 11.5 5 16C5 19.5 8 22 12 22C16 22 19 19.5 19 16C19 11.5 16.5 6.5 12 2Z"
              fill="currentColor"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <path
              d="M12 5V21"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
