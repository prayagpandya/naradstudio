/**
 * @fileoverview "Kind Words" — Clean Fixed Scroll-Driven Spread with ZERO overlapping text!
 * ROOT FIX: Splits wrapper (`if (!testimonials.length) return null`) from inner `<TestimonialsSpread>`
 * so Framer Motion `useScroll({ target })` ALWAYS binds to a mounted non-null DOM node!
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionEyebrow } from '../ui/Primitives';

function OpeningQuoteMark() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="w-11 h-9 sm:w-12 sm:h-10 fill-[#8A1E2D] mb-6 shrink-0"
      aria-hidden="true"
    >
      <path d="M26 0C12 4 3 15 3 28v20h23V24H14c1-7 5-12 12-15V0zm35 0C47 4 38 15 38 28v20h23V24H49c1-7 5-12 12-15V0z" />
    </svg>
  );
}

function TestimonialCardFace({ item }) {
  const avatarText = item.accentBg === '#C49B56' ? 'text-[#211D1D]' : 'text-[#F7F2EC]';
  return (
    <article className="w-full h-full min-h-[410px] lg:min-h-[440px] bg-white rounded-[28px] p-8 sm:p-9 border border-[#211D1D]/10 shadow-[0_24px_60px_rgba(33,29,29,0.11)] flex flex-col justify-between gap-8">
      <div>
        <OpeningQuoteMark />
        <p className="font-display font-medium text-[18px] sm:text-[19.5px] leading-[1.46] tracking-[-0.015em] text-[#211D1D]">
          {item.quote}
        </p>
      </div>

      <div className="flex items-center gap-3.5 pt-4 shrink-0 border-t border-[#211D1D]/8 mt-auto">
        <span
          style={{ backgroundColor: item.accentBg || '#8A1E2D' }}
          className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-extrabold text-sm shrink-0 ${avatarText}`}
        >
          {item.initials?.charAt(0) || 'N'}
        </span>
        <div className="min-w-0">
          <p className="font-display font-bold text-[15px] text-[#211D1D] leading-tight truncate">
            {item.author}
          </p>
          <p className="text-[13px] text-[#211D1D]/62 truncate">
            {item.role} — {item.company}
          </p>
        </div>
      </div>
    </article>
  );
}

function TestimonialsSpread({ testimonials }) {
  const spreadRef = useRef(null);
  // Ref is GUARANTEED mounted on initial render!
  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ['start 95%', 'center 52%'],
  });

  // Gentle inward entrance -> 100% cleanly separated 3-column spread!
  const leftX = useTransform(scrollYProgress, [0, 1], [68, 0]);
  const leftY = useTransform(scrollYProgress, [0, 1], [32, 16]);
  const leftRot = useTransform(scrollYProgress, [0, 1], [-7, -3.5]);

  const centerY = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const centerRot = useTransform(scrollYProgress, [0, 1], [1.4, 0]);

  const rightX = useTransform(scrollYProgress, [0, 1], [-68, 0]);
  const rightY = useTransform(scrollYProgress, [0, 1], [32, 16]);
  const rightRot = useTransform(scrollYProgress, [0, 1], [7, 3.5]);

  const [first, second, third] = testimonials;

  return (
    <section
      ref={spreadRef}
      className="relative z-10 bg-[#F7F2EC] text-[#211D1D] py-28 sm:py-36 px-5 sm:px-8 lg:px-11 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto space-y-16 sm:space-y-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-4 max-w-4xl mx-auto"
        >
          <SectionEyebrow label="Kind Words" tone="dark" />
          <h2 className="display-tight text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.9] text-[#211D1D]">
            Heads were turned.
            <br />
            <span className="text-[#8A1E2D]">People said so.</span>
          </h2>
        </motion.div>

        <div className="hidden lg:grid grid-cols-3 gap-8 xl:gap-10 items-stretch max-w-[1180px] mx-auto pt-4 pb-8">
          {first && (
            <motion.div
              style={{ x: leftX, y: leftY, rotate: leftRot, transformOrigin: '50% 100%' }}
              whileHover={{ y: -6, rotate: 0, zIndex: 40, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 will-change-transform"
            >
              <TestimonialCardFace item={first} />
            </motion.div>
          )}

          {second && (
            <motion.div
              style={{ y: centerY, rotate: centerRot, transformOrigin: '50% 100%' }}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.25 }}
              className="relative z-30 will-change-transform"
            >
              <TestimonialCardFace item={second} />
            </motion.div>
          )}

          {third && (
            <motion.div
              style={{ x: rightX, y: rightY, rotate: rightRot, transformOrigin: '50% 100%' }}
              whileHover={{ y: -6, rotate: 0, zIndex: 40, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 will-change-transform"
            >
              <TestimonialCardFace item={third} />
            </motion.div>
          )}
        </div>

        <div className="lg:hidden flex flex-col items-center gap-6">
          {testimonials.map((item) => (
            <div key={item.author} className="w-full max-w-[520px]">
              <TestimonialCardFace item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ testimonials = [] }) {
  if (!testimonials.length) return null;
  return <TestimonialsSpread testimonials={testimonials} />;
}
