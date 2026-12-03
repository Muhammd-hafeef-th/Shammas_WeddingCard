'use client';

import { motion } from 'framer-motion';

export default function VenueSection({ data }) {
  const { venue, reception } = data || {};

  const residences = [
    {
      label: "GROOM'S RESIDENCE",
      location: venue?.address || 'Iriveri, Chakkarakkal',
      mapUrl: venue?.googleMapLink || 'https://maps.app.goo.gl/rmLL8QdRZGZ5P27A7',
    },
    {
      label: "BRIDE'S RESIDENCE",
      location: reception?.address || 'Iriveri, Chakkarakkal',
      mapUrl: reception?.googleMapLink || 'https://maps.app.goo.gl/AQNT3Gci6GFrvp8V7',
    },
  ];

  return (
    <section
      id="venue"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 select-none overflow-hidden"
    >
      <div className="relative z-10 max-w-lg mx-auto">
        {/* Transparent Rectangle Card with Subtle Radius so Floral Background Shows Through */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl border border-[#D4AF6A]/40 px-6 py-11 sm:px-10 sm:py-14 text-center flex flex-col items-center"
        >
          {/* Subtle Inset Hairline Rectangle */}
          <div className="absolute inset-2.5 sm:inset-3 rounded-xl border border-[#D4AF6A]/20 pointer-events-none" />

          {/* Section Eyebrow & Heading (No Dates) */}
          <span className="font-body text-[9.5px] sm:text-[10.5px] tracking-[0.36em] uppercase text-[#D4AF6A] font-semibold mb-2">
            CELEBRATION VENUES
          </span>
          <h2 className="font-heading text-[#FAF5EE] text-3xl sm:text-4xl font-light tracking-wide">
            The Venues
          </h2>

          {/* Fine-Line Family Residences House Illustration */}
          <div className="w-full max-w-[300px] sm:max-w-[330px] my-6 text-[#D4AF6A]">
            <svg
              viewBox="0 0 340 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
              aria-hidden="true"
            >
              {/* Top Ribbon Banner */}
              <path
                d="M115 12H225L220 19L225 26H115L120 19L115 12Z"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <text
                x="170"
                y="21.5"
                textAnchor="middle"
                fill="currentColor"
                fontSize="6.5"
                letterSpacing="2.2"
                fontFamily="Montserrat, sans-serif"
                fontWeight="500"
              >
                FAMILY RESIDENCES
              </text>

              {/* Ground Line */}
              <line x1="12" y1="108" x2="328" y2="108" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.85" />

              {/* Left Palm Tree */}
              <path d="M40 108C40 88 38 72 35 56" stroke="currentColor" strokeWidth="0.9" />
              <path d="M35 56C25 50 18 54 14 60" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
              <path d="M35 56C24 46 18 44 12 48" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
              <path d="M35 56C33 44 38 38 45 36" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
              <path d="M35 56C44 48 52 50 57 56" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />

              {/* Left House */}
              <polygon points="62,64 98,38 134,64" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" />
              <line x1="57" y1="64" x2="139" y2="64" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" />
              <rect x="66" y="64" width="64" height="44" stroke="currentColor" strokeWidth="0.95" />
              {/* Left House Attic Window */}
              <circle cx="98" cy="53" r="4.5" stroke="currentColor" strokeWidth="0.85" />
              <line x1="98" y1="48.5" x2="98" y2="57.5" stroke="currentColor" strokeWidth="0.7" />
              <line x1="93.5" y1="53" x2="102.5" y2="53" stroke="currentColor" strokeWidth="0.7" />
              {/* Left House Door & Windows */}
              <path d="M91 108V85C91 81 94 78 98 78C102 78 105 81 105 85V108" stroke="currentColor" strokeWidth="0.9" />
              <rect x="73" y="75" width="11" height="14" stroke="currentColor" strokeWidth="0.8" />
              <line x1="78.5" y1="75" x2="78.5" y2="89" stroke="currentColor" strokeWidth="0.6" />
              <line x1="73" y1="82" x2="84" y2="82" stroke="currentColor" strokeWidth="0.6" />
              <rect x="112" y="75" width="11" height="14" stroke="currentColor" strokeWidth="0.8" />
              <line x1="117.5" y1="75" x2="117.5" y2="89" stroke="currentColor" strokeWidth="0.6" />
              <line x1="112" y1="82" x2="123" y2="82" stroke="currentColor" strokeWidth="0.6" />

              {/* Center Wedding Arch / Gate */}
              <path d="M150 108V84C150 72 159 64 170 64C181 64 190 72 190 84V108" stroke="currentColor" strokeWidth="0.95" />
              <path d="M155 108V85C155 76 162 69 170 69C178 69 185 76 185 85V108" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.75" />
              <circle cx="170" cy="64" r="2" fill="currentColor" />

              {/* Right House */}
              <polygon points="206,64 242,38 278,64" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" />
              <line x1="201" y1="64" x2="283" y2="64" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" />
              <rect x="210" y="64" width="64" height="44" stroke="currentColor" strokeWidth="0.95" />
              {/* Right House Attic Window */}
              <circle cx="242" cy="53" r="4.5" stroke="currentColor" strokeWidth="0.85" />
              <line x1="242" y1="48.5" x2="242" y2="57.5" stroke="currentColor" strokeWidth="0.7" />
              <line x1="237.5" y1="53" x2="246.5" y2="53" stroke="currentColor" strokeWidth="0.7" />
              {/* Right House Door & Windows */}
              <path d="M235 108V85C235 81 238 78 242 78C246 78 249 81 249 85V108" stroke="currentColor" strokeWidth="0.9" />
              <rect x="217" y="75" width="11" height="14" stroke="currentColor" strokeWidth="0.8" />
              <line x1="222.5" y1="75" x2="222.5" y2="89" stroke="currentColor" strokeWidth="0.6" />
              <line x1="217" y1="82" x2="228" y2="82" stroke="currentColor" strokeWidth="0.6" />
              <rect x="256" y="75" width="11" height="14" stroke="currentColor" strokeWidth="0.8" />
              <line x1="261.5" y1="75" x2="261.5" y2="89" stroke="currentColor" strokeWidth="0.6" />
              <line x1="256" y1="82" x2="267" y2="82" stroke="currentColor" strokeWidth="0.6" />

              {/* Right Palm Tree */}
              <path d="M300 108C300 88 302 72 305 56" stroke="currentColor" strokeWidth="0.9" />
              <path d="M305 56C315 50 322 54 326 60" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
              <path d="M305 56C316 46 322 44 328 48" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
              <path d="M305 56C307 44 302 38 295 36" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
              <path d="M305 56C296 48 288 50 283 56" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
            </svg>
          </div>

          {/* Unified Residence Boxes */}
          <div className="w-full space-y-6 sm:space-y-7">
            {residences.map((item, idx) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-full rounded-xl border border-[#D4AF6A]/35 px-5 py-6 sm:px-7 sm:py-7 flex flex-col items-center hover:border-[#D4AF6A]/70 transition-colors duration-300">
                  <h3 className="font-heading text-[#FAF5EE] text-lg sm:text-xl font-medium tracking-[0.2em] uppercase">
                    {item.label}
                  </h3>

                  <p className="font-body text-[#EADFD7]/85 text-xs sm:text-sm font-light tracking-wide mt-2">
                    {item.location}
                  </p>

                  <a
                    href={item.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5 font-body text-[10px] sm:text-[10.5px] tracking-[0.26em] uppercase font-semibold text-[#D4AF6A] group-hover:text-[#FAF5EE] transition-colors">
                      <span>OPEN IN MAPS</span>
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                    <span className="w-8 h-[1px] bg-[#D4AF6A]/70 group-hover:w-14 group-hover:bg-[#FAF5EE] transition-all duration-300" />
                  </a>
                </div>

                {/* Minimal Diamond Divider */}
                {idx === 0 && (
                  <div className="flex items-center justify-center gap-3 w-full max-w-[140px] mt-6 sm:mt-7">
                    <div className="flex-1 h-[1px] bg-[#D4AF6A]/30" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF6A]/75" />
                    <div className="flex-1 h-[1px] bg-[#D4AF6A]/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
