/**
 * @fileoverview "In Numbers" + Dual Client Marquee — Matches user's attached reference screenshot EXACTLY:
 * - Crisp clean light background (#FFFFFF)
 * - `• IN NUMBERS` dot eyebrow above 4-column row
 * - Thin 1px top hairline divider per column
 * - Tall bold condensed pure Charcoal integers (e.g. 64, 140, 9, 2) — NO colored suffixes!
 * - Clean muted 2-line caption directly underneath
 * - Fast smooth count-up animation triggered on viewport entry + staggered perspective entrance
 */

import React from 'react';
import { motion } from 'framer-motion';
import { SectionEyebrow } from '../ui/Primitives';
import { useCountUp } from '../../hooks/useStudioHooks';

function MetricColumn({ stat, index }) {
  const { ref, value } = useCountUp(stat.value, 1100 + index * 90);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, rotateX: 36 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 800, transformOrigin: '50% 100%' }}
      className="border-t border-[#211D1D]/15 pt-7 flex flex-col items-start gap-5"
    >
      <p className="font-display font-bold text-[clamp(4.4rem,8vw,7.4rem)] leading-[0.88] text-[#211D1D] tabular-nums tracking-[-0.045em]">
        {value}
      </p>
      <p className="text-[16px] sm:text-[17px] font-medium text-[#211D1D]/58 leading-[1.45] max-w-[235px]">
        {stat.label}
      </p>
    </motion.div>
  );
}

export function StatsAndMarqueeSection({ stats = [], marquee = { rowOne: [], rowTwo: [] } }) {
  const fallbackStats = [
    { value: 64, label: 'brands given an unmistakable identity' },
    { value: 140, label: 'reels, films & edits shipped' },
    { value: 9, label: 'years turning first glances into recall' },
    { value: 2, label: 'working days to hear back from a human' },
  ];
  const displayStats = stats.length >= 4 ? stats : fallbackStats;

  const rowOneItems = marquee.rowOne.length
    ? marquee.rowOne
    : ['KAVERI ROASTERS', 'VELOX MOBILITY', 'SAFFRON PICTURES', 'ZORA ATELIER', 'AROHAN PAY', 'DHWANI SOUND'];
  const rowTwoItems = marquee.rowTwo.length
    ? marquee.rowTwo
    : ['TERRA FOODS', 'MONOLITH ARCH', 'PULSECRAFT', 'NARMADA BREWS', 'VERVE FITNESS', 'LUMINA LABS'];

  const loopedOne = [...rowOneItems, ...rowOneItems];
  const loopedTwo = [...rowTwoItems, ...rowTwoItems];

  return (
    <section className="relative z-10 bg-[#FFFFFF] text-[#211D1D] py-28 sm:py-36 overflow-hidden">
      {/* Top 4-Column Stat Grid matching attached screenshot */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-11">
        <SectionEyebrow label="In Numbers" tone="dark" className="mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-7">
          {displayStats.map((stat, idx) => (
            <MetricColumn key={stat.label} stat={stat} index={idx} />
          ))}
        </div>
      </div>

      {/* Dual Opposite-Direction Infinite Client Marquee */}
      <div className="marquee-shell mt-24 sm:mt-32 space-y-2 sm:space-y-3 select-none">
        <div className="overflow-hidden">
          <div className="marquee-track-left items-center">
            {loopedOne.map((brand, idx) => (
              <span key={`r1-${idx}`} className="inline-flex items-center">
                <span className="display-tight text-4xl sm:text-6xl lg:text-7xl text-[#211D1D] whitespace-nowrap px-5 sm:px-7">
                  {brand}
                </span>
                <span className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-[#8A1E2D] shrink-0" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="marquee-track-right items-center">
            {loopedTwo.map((brand, idx) => (
              <span key={`r2-${idx}`} className="inline-flex items-center">
                <span className="display-tight text-4xl sm:text-6xl lg:text-7xl text-[#211D1D]/28 whitespace-nowrap px-5 sm:px-7">
                  {brand}
                </span>
                <span className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-[#211D1D] shrink-0" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
