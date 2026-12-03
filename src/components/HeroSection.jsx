'use client';

import { motion } from 'framer-motion';

function BotanicalCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main sweeping stem */}
      <path
        d="M214 6C176 22 144 48 118 82C98 108 82 138 72 174"
        stroke="#D4AF6A"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      {/* Secondary upper branch */}
      <path
        d="M178 24C152 20 124 26 98 42"
        stroke="#D4AF6A"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      {/* Secondary side branch */}
      <path
        d="M142 56C158 76 170 100 174 128"
        stroke="#D4AF6A"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />

      {/* Delicate leaves along main stem */}
      <path
        d="M196 14C186 2 170 4 166 16C178 20 188 18 196 14Z"
        fill="#D4AF6A"
        fillOpacity="0.14"
        stroke="#D4AF6A"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M162 38C148 30 136 38 136 52C148 52 158 46 162 38Z"
        fill="#D4AF6A"
        fillOpacity="0.14"
        stroke="#D4AF6A"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M150 48C164 46 174 56 172 68C160 66 152 58 150 48Z"
        fill="#D4AF6A"
        fillOpacity="0.12"
        stroke="#D4AF6A"
        strokeWidth="0.85"
        strokeOpacity="0.55"
      />
      <path
        d="M126 72C112 68 102 78 104 92C116 90 124 82 126 72Z"
        fill="#D4AF6A"
        fillOpacity="0.14"
        stroke="#D4AF6A"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M116 86C130 88 138 100 132 112C122 108 116 98 116 86Z"
        fill="#D4AF6A"
        fillOpacity="0.12"
        stroke="#D4AF6A"
        strokeWidth="0.85"
        strokeOpacity="0.55"
      />
      <path
        d="M96 116C82 114 74 126 78 138C90 134 96 126 96 116Z"
        fill="#D4AF6A"
        fillOpacity="0.14"
        stroke="#D4AF6A"
        strokeWidth="0.85"
        strokeOpacity="0.55"
      />
      <path
        d="M86 138C98 142 102 154 96 164C86 158 84 148 86 138Z"
        fill="#D4AF6A"
        fillOpacity="0.12"
        stroke="#D4AF6A"
        strokeWidth="0.8"
        strokeOpacity="0.5"
      />

      {/* Leaves on upper & side branches */}
      <path
        d="M132 28C124 16 110 18 108 30C118 32 126 30 132 28Z"
        fill="#D4AF6A"
        fillOpacity="0.12"
        stroke="#D4AF6A"
        strokeWidth="0.85"
        strokeOpacity="0.5"
      />
      <path
        d="M162 84C174 80 184 88 182 100C172 98 164 92 162 84Z"
        fill="#D4AF6A"
        fillOpacity="0.12"
        stroke="#D4AF6A"
        strokeWidth="0.85"
        strokeOpacity="0.5"
      />

      {/* Tiny botanical buds & accents */}
      <circle cx="94" cy="44" r="2.2" fill="#D4AF6A" fillOpacity="0.55" />
      <circle cx="71" cy="178" r="2.2" fill="#D4AF6A" fillOpacity="0.55" />
      <circle cx="174" cy="132" r="2" fill="#D4AF6A" fillOpacity="0.5" />
      <circle cx="110" cy="56" r="1.4" fill="#D4AF6A" fillOpacity="0.45" />
      <circle cx="152" cy="108" r="1.4" fill="#D4AF6A" fillOpacity="0.45" />
    </svg>
  );
}

export default function HeroSection({ data }) {
  const groomName = data?.groom?.fullName || 'Shammas K';
  const brideName = data?.bride?.fullName || 'Nafiya Fidha';

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] lg:h-[100dvh] lg:max-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-6 pt-14 pb-8 sm:py-10 overflow-hidden select-none"
    >
      {/* Top-Right Botanical Corner Ornament */}
      <motion.div
        className="absolute top-12 sm:top-14 right-0 w-32 sm:w-44 md:w-52 lg:w-60 pointer-events-none z-[5]"
        initial={{ opacity: 0, x: 16, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <BotanicalCorner className="w-full h-auto" />
      </motion.div>

      {/* Bottom-Left Botanical Corner Ornament */}
      <motion.div
        className="absolute bottom-0 left-0 w-32 sm:w-44 md:w-52 lg:w-60 pointer-events-none z-[5]"
        initial={{ opacity: 0, x: -16, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <BotanicalCorner className="w-full h-auto rotate-180" />
      </motion.div>
      {/* Centered Main Invitation Content */}
      <motion.div
        className="relative z-10 w-full max-w-xl md:max-w-2xl mx-auto flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* 1. Arabic Bismillah */}
        <motion.p
          className="font-arabic text-[#D4AF6A] text-lg sm:text-xl md:text-[1.45rem] leading-relaxed mb-5 md:mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </motion.p>

        {/* 2. Intro invitation text */}
        <motion.div
          className="font-body text-[8.5px] sm:text-[9.5px] md:text-[10px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[#EADFD7]/85 leading-relaxed mb-5 md:mb-6 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <p>WITH LOVE AND BLESSINGS FROM OUR FAMILIES</p>
          <p className="mt-0.5">WE INVITE YOU TO CELEBRATE OUR WEDDING</p>
        </motion.div>

        {/* 3. Groom Name */}
        <motion.h1
          className="font-script text-[#FAF5EE] text-5xl sm:text-6xl md:text-[4rem] font-normal leading-tight tracking-wide py-0.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9 }}
        >
          {groomName}
        </motion.h1>

        {/* 4. Decorative 'and' */}
        <motion.span
          className="font-script text-2xl sm:text-[1.7rem] text-[#D4AF6A] my-2 sm:my-1.5 md:my-2 italic leading-none inline-block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          and
        </motion.span>

        {/* 5. Bride Name */}
        <motion.h2
          className="font-script text-[#FAF5EE] text-5xl sm:text-6xl md:text-[4rem] font-normal leading-tight tracking-wide py-0.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.9 }}
        >
          {brideName}
        </motion.h2>

        {/* 6. Request honor of presence */}
        <motion.div
          className="font-body text-[8.5px] sm:text-[9.5px] md:text-[10px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[#EADFD7]/85 leading-relaxed mt-6 md:mt-7 mb-5 md:mb-6 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <p>A BEAUTIFUL JOURNEY OF LOVE BEGINS</p>
          <p className="mt-0.5">AS TWO HEARTS UNITE TOGETHER FOREVER</p>
        </motion.div>

        {/* 7. Centered Editorial Date Lockup */}
        <motion.div
          className="flex flex-col items-center my-2.5 md:my-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
        >
          {/* Top Month Header */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 sm:w-12 h-[1px] bg-[#D4AF6A]/45" />
            <span className="font-body text-[8.5px] sm:text-[9.5px] tracking-[0.34em] text-[#D4AF6A] uppercase font-semibold">
              JANUARY
            </span>
            <span className="w-8 sm:w-12 h-[1px] bg-[#D4AF6A]/45" />
          </div>

          {/* Two-Day Dates: 09 & 10 */}
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            <div className="flex flex-col items-center min-w-[68px] sm:min-w-[85px]">
              <span
                className="font-couple text-3xl sm:text-4xl md:text-[2.35rem] text-[#FAF5EE] font-normal leading-none tracking-wide"
                style={{ fontVariantNumeric: 'lining-nums' }}
              >
                09
              </span>
              <span className="font-body text-[7.5px] sm:text-[8px] tracking-[0.26em] text-[#EADFD7]/70 uppercase mt-1.5">
                SATURDAY
              </span>
            </div>

            <span className="font-script text-2xl sm:text-3xl text-[#D4AF6A] italic leading-none -mt-3">
              &amp;
            </span>

            <div className="flex flex-col items-center min-w-[68px] sm:min-w-[85px]">
              <span
                className="font-couple text-3xl sm:text-4xl md:text-[2.35rem] text-[#FAF5EE] font-normal leading-none tracking-wide"
                style={{ fontVariantNumeric: 'lining-nums' }}
              >
                10
              </span>
              <span className="font-body text-[7.5px] sm:text-[8px] tracking-[0.26em] text-[#EADFD7]/70 uppercase mt-1.5">
                SUNDAY
              </span>
            </div>
          </div>

          {/* Bottom Year */}
          <div className="flex items-center justify-center gap-3 mt-2">
            <span className="w-4 h-[1px] bg-[#D4AF6A]/35" />
            <span className="font-body text-[8.5px] sm:text-[9.5px] tracking-[0.34em] text-[#D4AF6A]/90 uppercase font-medium">
              2027
            </span>
            <span className="w-4 h-[1px] bg-[#D4AF6A]/35" />
          </div>
        </motion.div>

        {/* 8. Gold Hairline & Blessing */}
        <motion.div
          className="flex flex-col items-center mt-6 md:mt-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="w-10 h-[1px] bg-[#D4AF6A]/60 mb-3.5" />
          <p className="font-script text-xl sm:text-2xl text-[#D4AF6A] italic tracking-wide">
            With the blessings of both families
          </p>
        </motion.div>
      </motion.div>

      {/* Bottom-Right Vertical Scroll Cue */}
      <motion.a
        href="#venue"
        className="absolute right-4 sm:right-8 bottom-6 sm:bottom-10 z-20 flex flex-col items-center gap-2.5 group cursor-pointer"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label="Scroll to venue details"
      >
        <span className="w-1 h-1 rounded-full bg-[#D4AF6A]/80 group-hover:scale-125 transition-transform" />
        <span
          className="font-body text-[7.5px] sm:text-[8px] tracking-[0.36em] text-[#D4AF6A]/85 group-hover:text-[#FAF5EE] uppercase font-medium transition-colors"
          style={{ writingMode: 'vertical-rl' }}
        >
          SCROLL
        </span>
        <div className="w-[1px] h-11 sm:h-14 bg-[#D4AF6A]/25 relative overflow-hidden rounded-full">
          <motion.div
            className="w-full h-5 bg-gradient-to-b from-transparent via-[#D4AF6A] to-[#FAF5EE]"
            animate={{ y: [-16, 52] }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#D4AF6A]/75 group-hover:translate-y-0.5 transition-transform"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.a>
    </section>
  );
}
