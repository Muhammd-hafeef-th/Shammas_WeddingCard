'use client';

import { motion } from 'framer-motion';

function FamilyDetailBlock({ label, value }) {
  if (!value) return null;
  return (
    <div className="mt-4">
      <span className="font-body text-[9px] sm:text-[9.5px] tracking-[0.25em] uppercase text-[#D4AF6A] font-semibold block mb-1">
        {label}
      </span>
      <p className="font-body text-xs sm:text-sm text-[#EADFD7]/90 font-light leading-relaxed">
        {value}
      </p>
    </div>
  );
}

export default function FamilySection({ data }) {
  const { family, groom, bride, compliments } = data || {};

  const groomSiblings = Array.isArray(family?.groom?.siblings)
    ? family.groom.siblings.join('  ·  ')
    : family?.groom?.siblings;

  const brideSiblings = Array.isArray(family?.bride?.siblings)
    ? family.bride.siblings.join('  ·  ')
    : family?.bride?.siblings;

  return (
    <section
      id="family"
      className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 select-none overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-body text-[10px] sm:text-xs tracking-[0.38em] uppercase text-[#D4AF6A] font-semibold mb-3 block">
            WITH THE LOVE OF
          </span>
          <h2 className="font-heading text-[#FAF5EE] text-3xl sm:text-4xl md:text-5xl font-light tracking-wide">
            Our Beloved Families
          </h2>
          <p className="font-body text-xs sm:text-sm text-[#EADFD7]/80 font-light mt-3 max-w-md mx-auto leading-relaxed">
            Joined in blessing the sacred union of their children
          </p>
          <div className="w-12 h-[1px] bg-[#D4AF6A]/60 mx-auto mt-5" />
        </motion.div>

        {/* Two Centered Family Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto">
          {/* 1. Groom's Family */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative burgundy-glass-card rounded-3xl p-8 sm:p-11 flex flex-col items-center text-center hover:border-[#D4AF6A]/65 transition-colors duration-300"
          >
            <div className="absolute inset-2 sm:inset-3 rounded-[22px] border border-[#D4AF6A]/20 pointer-events-none" />

            <span className="font-body text-[9.5px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4AF6A] font-semibold mb-3">
              GROOM&apos;S FAMILY
            </span>

            <h3 className="font-heading text-[#FAF5EE] text-2xl sm:text-3xl font-normal tracking-wide">
              {groom?.fullName || 'Shammas K'}
            </h3>

            <p className="font-script text-[#D4AF6A] text-xl sm:text-2xl italic mt-1 mb-2">
              Son of
            </p>

            <p className="font-heading text-lg sm:text-xl font-medium text-[#FAF5EE]">
              {family?.groom?.parents || 'Shamsudheen CV & Haneefath K'}
            </p>

            <div className="w-10 h-[1px] bg-[#D4AF6A]/40 my-5" />

            <FamilyDetailBlock
              label="Paternal Grandparents"
              value={family?.groom?.paternalGrandparents}
            />
            <FamilyDetailBlock
              label="Maternal Grandparents"
              value={family?.groom?.maternalGrandparents}
            />
            <FamilyDetailBlock label="Siblings" value={groomSiblings} />
            <FamilyDetailBlock label="Brother-in-law" value={family?.groom?.brotherInLaw} />
            <FamilyDetailBlock label="Nephew" value={family?.groom?.nephew} />
          </motion.div>

          {/* 2. Bride's Family */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative burgundy-glass-card rounded-3xl p-8 sm:p-11 flex flex-col items-center text-center hover:border-[#D4AF6A]/65 transition-colors duration-300"
          >
            <div className="absolute inset-2 sm:inset-3 rounded-[22px] border border-[#D4AF6A]/20 pointer-events-none" />

            <span className="font-body text-[9.5px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4AF6A] font-semibold mb-3">
              BRIDE&apos;S FAMILY
            </span>

            <h3 className="font-heading text-[#FAF5EE] text-2xl sm:text-3xl font-normal tracking-wide">
              {bride?.fullName || 'Nafiya Fidha'}
            </h3>

            <p className="font-script text-[#D4AF6A] text-xl sm:text-2xl italic mt-1 mb-2">
              Daughter of
            </p>

            <p className="font-heading text-lg sm:text-xl font-medium text-[#FAF5EE]">
              {family?.bride?.parents || 'Naseer KP & Safiyath UV'}
            </p>

            <div className="w-10 h-[1px] bg-[#D4AF6A]/40 my-5" />

            <FamilyDetailBlock
              label="Paternal Grandparents"
              value={family?.bride?.paternalGrandparents}
            />
            <FamilyDetailBlock
              label="Maternal Grandparents"
              value={family?.bride?.maternalGrandparents}
            />
            <FamilyDetailBlock label="Siblings" value={brideSiblings} />
            <FamilyDetailBlock label="Brother-in-law" value={family?.bride?.brotherInLaw} />
          </motion.div>
        </div>

        {/* Blessings & Compliments */}
        {compliments?.message && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 text-center max-w-xl mx-auto"
          >
            <div className="w-12 h-[1px] bg-[#D4AF6A]/50 mx-auto mb-6" />
            <span className="font-body text-[9.5px] sm:text-[10px] tracking-[0.35em] uppercase text-[#D4AF6A] font-semibold block mb-2">
              BLESSINGS &amp; COMPLIMENTS
            </span>
            <h4 className="font-heading text-xl sm:text-2xl md:text-3xl text-[#FAF5EE] font-light mb-3 tracking-wide">
              {compliments.message}
            </h4>
            {compliments.names && (
              <p className="font-body text-xs sm:text-sm text-[#EADFD7]/80 font-light tracking-[0.14em] uppercase">
                {compliments.names}
              </p>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
