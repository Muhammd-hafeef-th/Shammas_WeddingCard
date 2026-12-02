'use client';

import { motion } from 'framer-motion';

export default function VenueSection({ data }) {
  const { venue, reception } = data || {};

  const occasions = [
    {
      type: 'DAY ONE · GROOM',
      title: 'Wedding Celebrations',
      name: venue?.name || "Shammas's Residence & Venue",
      address: venue?.address || 'Hosted by Shamsudheen CV & Haneefath K',
      date: venue?.date || 'Saturday, 09 January 2027',
      time: venue?.time || 'January 9, 2027',
      mapUrl: venue?.googleMapLink || 'https://maps.app.goo.gl/rmLL8QdRZGZ5P27A7',
    },
    {
      type: 'DAY TWO · BRIDE',
      title: 'Wedding Reception',
      name: reception?.venue || "Nafiya Fidha's Residence & Venue",
      address: reception?.address || 'Hosted by Naseer KP & Safiyath UV',
      date: reception?.displayDate || 'Sunday, 10 January 2027',
      time: reception?.time || 'January 10, 2027',
      mapUrl: reception?.googleMapLink || 'https://maps.app.goo.gl/AQNT3Gci6GFrvp8V7',
    },
  ];

  return (
    <section
      id="venue"
      className="relative pt-16 pb-10 sm:pt-24 sm:pb-12 px-4 sm:px-6 lg:px-8 select-none overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="font-body text-[#D4AF6A] text-[10px] sm:text-xs tracking-[0.38em] uppercase font-semibold mb-3">
            CEREMONY &amp; RECEPTION
          </p>
          <h2 className="font-heading text-[#FAF5EE] text-3xl sm:text-4xl md:text-5xl font-light tracking-wide">
            Venues &amp; Locations
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF6A]/60 mx-auto mt-5" />
        </motion.div>

        {/* 2 Centered Arched Burgundy Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {occasions.map((item, index) => (
            <motion.div
              key={item.type}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: index * 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="relative burgundy-glass-card rounded-t-[90px] sm:rounded-t-[120px] rounded-b-2xl p-8 sm:p-10 md:p-12 flex flex-col items-center text-center hover:border-[#D4AF6A]/65 transition-colors duration-300"
            >
              {/* Inset Hairline */}
              <div className="absolute inset-2 sm:inset-3 rounded-t-[82px] sm:rounded-t-[110px] rounded-b-xl border border-[#D4AF6A]/20 pointer-events-none" />

              <span className="font-body text-[9.5px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4AF6A] font-semibold mb-4">
                {item.type}
              </span>

              <h3 className="font-heading text-[#FAF5EE] text-2xl sm:text-3xl font-normal tracking-wide">
                {item.name}
              </h3>

              <p className="font-script text-[#D4AF6A] text-xl sm:text-2xl italic mt-1 mb-2">
                {item.title}
              </p>

              <p className="font-body text-[#EADFD7]/80 text-xs sm:text-sm font-light leading-relaxed max-w-xs">
                {item.address}
              </p>

              <div className="w-10 h-[1px] bg-[#D4AF6A]/40 my-6 sm:my-7" />

              <div className="flex flex-col items-center">
                <p className="font-heading text-[#FAF5EE] text-base sm:text-lg font-medium tracking-wide">
                  {item.date}
                </p>
                <p className="font-body text-[#D4AF6A]/90 text-[11px] sm:text-xs tracking-[0.2em] uppercase font-medium mt-1">
                  {item.time}
                </p>
              </div>

              <div className="mt-8 sm:mt-10 z-10">
                <a
                  href={item.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[10px] sm:text-[11px] tracking-[0.24em] uppercase font-semibold text-[#1E0409] bg-[#D4AF6A] hover:bg-[#E4C588] transition-all duration-300 shadow-md group cursor-pointer"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>VIEW ON GOOGLE MAPS</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
