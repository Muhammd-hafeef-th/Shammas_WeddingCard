'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FooterSection({ data }) {
  const { groom, bride } = data || {};
  const [copied, setCopied] = useState(false);

  const groomName = groom?.fullName || 'Shammas';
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
      className="relative pt-16 sm:pt-20 pb-12 sm:pb-16 px-4 select-none overflow-hidden border-t border-[#D4AF6A]/25 bg-[#180308]/80 backdrop-blur-md"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.p
          className="font-arabic text-2xl sm:text-3xl md:text-4xl text-[#D4AF6A] mb-3 leading-relaxed tracking-normal"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          بَارَكَ اللهُ لَكُمَا
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="font-script text-[#D4AF6A] text-2xl sm:text-3xl italic leading-none mb-1.5">
            With Love,
          </p>
          <p className="font-body text-[#EADFD7]/80 text-xs sm:text-sm font-light tracking-wide mb-4 sm:mb-5">
            Two hearts, one soul, a lifetime of love.
          </p>
        </motion.div>

        <motion.h2
          className="font-couple text-[#FAF5EE] text-3xl sm:text-4xl md:text-5xl font-normal leading-snug tracking-[0.04em] my-2"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {groomName} &amp; {brideName}
        </motion.h2>

        <motion.p
          className="font-body text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#EADFD7]/75 font-medium mt-3 mb-8 sm:mb-9"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          09 &amp; 10 &middot; JANUARY &middot; 2027 &middot; WEDDING CELEBRATION
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <button
            type="button"
            onClick={handleShare}
            className="py-3 sm:py-3.5 px-6 sm:px-7 rounded-full bg-[#D4AF6A] hover:bg-[#E4C588] text-[#1E0409] font-body text-[10.5px] sm:text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-sm hover:shadow active:scale-[0.98] cursor-pointer"
          >
            {copied ? 'LINK COPIED! ✓' : 'SHARE INVITATION'}
          </button>

          <a
            href="/admin"
            className="py-3 sm:py-3.5 px-6 sm:px-7 rounded-full border border-[#D4AF6A]/50 hover:bg-[#D4AF6A] text-[#FAF5EE] hover:text-[#1E0409] font-body text-[10.5px] sm:text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300 active:scale-[0.98]"
          >
            ADMIN PANEL
          </a>
        </motion.div>

        <div className="w-12 h-[1px] bg-[#D4AF6A]/40 mx-auto mb-5 sm:mb-6" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="font-body text-[9.5px] sm:text-[10px] tracking-[0.26em] text-[#EADFD7]/55 uppercase font-medium">
            &copy; 2027 SHAMMAS &amp; NAFIYA FIDHA &middot; ALL RIGHTS RESERVED
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
