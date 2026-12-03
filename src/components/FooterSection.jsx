'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FooterSection({ data }) {
  const { groom, bride } = data || {};
  const [copied, setCopied] = useState(false);

  const groomName = groom?.fullName || 'Shammas K';
  const brideName = bride?.fullName || 'Nafiya Fidha';

  const handleShare = async () => {
    const shareTitle = `${groomName} & ${brideName} — Wedding Invitation`;
    const shareText = `You're cordially invited to celebrate the wedding of ${groomName} & ${brideName} on January 9 & 10, 2027.`;
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // User dismissed share sheet
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        // Fallback
      }
    }
  };

  return (
    <footer
      id="footer"
      className="relative pt-14 sm:pt-16 pb-12 sm:pb-14 px-4 select-none overflow-hidden border-t border-[#D4AF6A]/25 bg-[#180308]/80 backdrop-blur-md"
    >
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* 1. Arabic Blessing */}
        <motion.p
          className="font-arabic text-2xl sm:text-3xl text-[#FAF5EE] mb-4 leading-relaxed tracking-normal"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          بَارَكَ اللهُ لَكُمَا
        </motion.p>

        {/* 2. Subtitle with Gold Script Accent */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="font-script text-[#D4AF6A] text-xl sm:text-2xl italic leading-none mb-2">
            With Love,
          </p>
          <p className="font-body text-[#EADFD7]/85 text-xs sm:text-sm font-light tracking-wide mb-5">
            Two hearts, one soul, a lifetime of love.
          </p>
        </motion.div>

        {/* 3. Signature Couple Names */}
        <motion.h2
          className="font-script text-[#FAF5EE] text-3xl sm:text-4xl font-normal leading-tight tracking-wide my-2 flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span>{groomName}</span>
          <span className="text-[#D4AF6A] text-xl sm:text-2xl my-0.5 leading-none">&amp;</span>
          <span>{brideName}</span>
        </motion.h2>

        {/* 4. Wedding Metadata Line */}
        <motion.p
          className="font-body text-[9.5px] sm:text-[10.5px] tracking-[0.26em] uppercase text-[#D4AF6A]/90 font-medium mt-3 mb-7 sm:mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          09 &amp; 10 &middot; JANUARY &middot; 2027 &middot; WEDDING &middot; KANNUR
        </motion.p>

        {/* 5. Dual Action Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-7 sm:mb-8"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <button
            type="button"
            onClick={handleShare}
            className="py-3 px-6 sm:px-7 rounded-md bg-[#D4AF6A] hover:bg-[#E4C588] text-[#1E0409] font-body text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-sm hover:shadow active:scale-[0.98] cursor-pointer"
          >
            {copied ? 'LINK COPIED! ✓' : 'SHARE INVITATION'}
          </button>

          <a
            href="/admin"
            className="py-3 px-6 sm:px-7 rounded-md border border-[#D4AF6A]/45 hover:bg-[#D4AF6A] text-[#FAF5EE] hover:text-[#1E0409] font-body text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 active:scale-[0.98]"
          >
            ADMIN PANEL
          </a>
        </motion.div>

        {/* 6. Hairline Divider */}
        <div className="w-10 h-[1px] bg-[#D4AF6A]/40 mx-auto mb-5" />

        {/* 7. Copyright & Developer Credit */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="font-body text-[9px] sm:text-[9.5px] tracking-[0.26em] text-[#EADFD7]/60 uppercase font-medium">
            &copy; 2027 ALL RIGHTS RESERVED
          </p>
          <p className="font-body text-[9px] sm:text-[9.5px] tracking-[0.26em] text-[#EADFD7]/75 uppercase font-medium mt-2 inline-flex items-center justify-center flex-wrap gap-1.5">
            <span>DEVELOPED BY</span>
            <a
              href="https://hafeef-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-1 font-semibold text-[#FAF5EE] hover:text-[#D4AF6A] transition-colors duration-300 cursor-pointer"
            >
              <span className="relative">
                HAFEEF
                <span className="absolute left-0 -bottom-[2px] w-full h-[1px] bg-[#D4AF6A]/55 group-hover:bg-[#D4AF6A] transition-colors duration-300" />
              </span>
              <svg
                className="w-2.5 h-2.5 -mt-0.5 text-[#D4AF6A]/70 group-hover:text-[#D4AF6A] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 8.5L8.5 3.5" />
                <path d="M4.5 3.5H8.5V7.5" />
              </svg>
            </a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
