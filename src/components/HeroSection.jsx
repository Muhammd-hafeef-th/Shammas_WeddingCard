'use client';

import { motion } from 'framer-motion';

export default function HeroSection({ data }) {
  const groomName = data?.groom?.fullName || 'Shammas';
  const brideName = data?.bride?.fullName || 'Nafiya Fidha';

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] lg:h-[100dvh] lg:max-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-6 pt-14 pb-8 sm:py-10 overflow-hidden select-none"
    >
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
          className="font-coneria text-[#FAF5EE] text-4xl sm:text-5xl md:text-[3.35rem] font-normal leading-tight tracking-[0.02em] py-0.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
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
          className="font-coneria text-[#FAF5EE] text-4xl sm:text-5xl md:text-[3.35rem] font-normal leading-tight tracking-[0.02em] py-0.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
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
