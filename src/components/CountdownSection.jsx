'use client';

import { motion } from 'framer-motion';
import { useCountdown } from '@/hooks/useCountdown';

export default function CountdownSection({ data }) {
  const { event } = data || {};
  const timeLeft = useCountdown(event?.date || '2027-01-09', event?.countdownTime || '11:00');

  const units = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Mins' },
    { value: timeLeft.seconds, label: 'Secs' },
  ];

  return (
    <section
      id="countdown"
      className="relative py-12 sm:py-16 px-4 select-none overflow-hidden"
    >
      <div className="relative z-10 max-w-xl mx-auto text-center burgundy-glass-card rounded-3xl py-8 sm:py-10 px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-lg sm:text-xl md:text-2xl text-[#FAF5EE] tracking-wider mb-5 sm:mb-6 font-normal"
        >
          Counting Down to Forever
        </motion.p>

        {timeLeft.expired ? (
          <p className="font-heading text-base sm:text-lg text-[#D4AF6A]">
            The Celebration Has Begun
          </p>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8"
          >
            {units.map((unit, index) => (
              <div key={unit.label} className="flex items-center gap-3 sm:gap-6 md:gap-8">
                <div className="flex flex-col items-center min-w-[40px] sm:min-w-[52px]">
                  <span className="font-heading font-light text-3xl sm:text-4xl md:text-5xl text-[#FAF5EE] leading-none">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-body text-[8.5px] sm:text-[9.5px] tracking-[0.22em] uppercase text-[#D4AF6A] font-semibold mt-2">
                    {unit.label}
                  </span>
                </div>

                {index < units.length - 1 && (
                  <span className="font-heading text-sm sm:text-base text-[#D4AF6A]/60 select-none -translate-y-2">
                    :
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
