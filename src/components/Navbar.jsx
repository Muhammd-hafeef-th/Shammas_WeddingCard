'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar({ data }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const groomInit = data?.groom?.firstName?.[0] || 'S';
  const brideInit = data?.bride?.firstName?.[0] || 'N';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.25 }}
      className={`fixed top-0 left-0 w-full z-40 flex justify-between items-center px-5 sm:px-8 transition-all duration-300 pointer-events-none ${
        isScrolled
          ? 'py-3 bg-[#1E0409]/85 border-b border-[#D4AF6A]/25 shadow-lg backdrop-blur-md'
          : 'py-4 sm:py-6 bg-transparent'
      }`}
    >
      {/* Monogram on top left */}
      <a
        href="#hero"
        className="font-heading tracking-[0.25em] font-normal pointer-events-auto text-[#FAF5EE] hover:text-[#D4AF6A] transition-colors select-none text-base sm:text-lg"
      >
        {groomInit} <span className="text-[#D4AF6A] italic">&amp;</span> {brideInit}
      </a>

      {/* Wedding Dates on top right */}
      <div className="font-body uppercase pointer-events-auto text-[#EADFD7]/85 tracking-[0.26em] select-none text-[9px] sm:text-[10px] font-medium">
        JAN 9 &amp; 10, 2027
      </div>
    </motion.header>
  );
}
