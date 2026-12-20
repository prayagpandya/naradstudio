/**
 * @fileoverview "The Double Take" statement section — EXACT FuzzPro scroll choreography:
 * - Slides UP OVER the sticky Hero with `rounded-t-[40px]`
 * - Scroll-scrubbed sequential 3D `perspective(900px) rotateX(62deg -> 0deg) translateY(56px -> 0px)`
 *   line reveals anchored at `transform-origin: 50% 100%`
 * - Inline rounded-pill mascot cutouts (`210px x 92px`) scrubbing `scale(0.45 -> 1) rotate(-14deg -> 0deg)`
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PillButton, SectionEyebrow } from '../ui/Primitives';
import { GeometricCharacterRig } from '../mascot/GeometricCharacterRig';

export function DoubleTakeSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 95%', 'center 42%'],
  });

  // Sequential line-by-line 3D perspective flip-up (exact FuzzPro mechanic!)
  const l1Opacity = useTransform(scrollYProgress, [0, 0.35], [0.22, 1]);
  const l1RotateX = useTransform(scrollYProgress, [0, 0.38], [58, 0]);
  const l1Y = useTransform(scrollYProgress, [0, 0.38], [48, 0]);

  const l2Opacity = useTransform(scrollYProgress, [0.18, 0.58], [0.2, 1]);
  const l2RotateX = useTransform(scrollYProgress, [0.18, 0.6], [62, 0]);
  const l2Y = useTransform(scrollYProgress, [0.18, 0.6], [56, 0]);

  const l3Opacity = useTransform(scrollYProgress, [0.36, 0.78], [0.18, 1]);
  const l3RotateX = useTransform(scrollYProgress, [0.36, 0.8], [64, 0]);
  const l3Y = useTransform(scrollYProgress, [0.36, 0.8], [60, 0]);

  // Inline Pill Cutouts scale & un-rotate sequentially
  const pill1Scale = useTransform(scrollYProgress, [0.14, 0.6], [0.46, 1]);
  const pill1Rotate = useTransform(scrollYProgress, [0.14, 0.6], [-13, 0]);

  const pill2Scale = useTransform(scrollYProgress, [0.32, 0.82], [0.38, 1]);
  const pill2Rotate = useTransform(scrollYProgress, [0.32, 0.82], [-15, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 bg-[#8A1E2D] text-[#F7F2EC] rounded-t-[32px] sm:rounded-t-[40px] py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-14 overflow-hidden shadow-[0_-20px_60px_rgba(33,29,29,0.22)]"
    >
      <div className="max-w-[1440px] mx-auto space-y-16 sm:space-y-24">
        <SectionEyebrow label="The Double Take" tone="maroon" />

        {/* 3-Line Scroll-Scrubbed 3D Display Statement */}
        <div
          style={{ perspective: 900 }}
          className="display-tight text-[clamp(2.45rem,7.3vw,6.8rem)] leading-[0.94] space-y-1 sm:space-y-2"
        >
          {/* Line 1 */}
          <motion.div
            style={{
              opacity: l1Opacity,
              rotateX: l1RotateX,
              y: l1Y,
              transformOrigin: '50% 100%',
            }}
            className="text-[#F7F2EC]"
          >
            We make brands
          </motion.div>

          {/* Line 2: [Pill 1] BEFORE text */}
          <motion.div
            style={{
              opacity: l2Opacity,
              rotateX: l2RotateX,
              y: l2Y,
              transformOrigin: '50% 100%',
            }}
            className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-[#F7F2EC]"
          >
            <motion.span
              style={{ scale: pill1Scale, rotate: pill1Rotate }}
              className="inline-flex items-center justify-center w-[98px] h-[46px] sm:w-[162px] sm:h-[74px] lg:w-[210px] lg:h-[92px] rounded-full overflow-hidden border-2 border-[#C49B56] bg-[#F7F2EC] shadow-xl shrink-0"
            >
              <GeometricCharacterRig
                expression="glance"
                trackCursor
                cropFocus="eyes"
                className="w-full h-full scale-[1.15]"
              />
            </motion.span>
            <span>people look at</span>
          </motion.div>

          {/* Line 3: [Pill 2] AFTER text */}
          <motion.div
            style={{
              opacity: l3Opacity,
              rotateX: l3RotateX,
              y: l3Y,
              transformOrigin: '50% 100%',
            }}
            className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2"
          >
            <span className="text-[#C49B56]">twice.</span>
            <motion.span
              style={{ scale: pill2Scale, rotate: pill2Rotate }}
              className="inline-flex items-center justify-center w-[98px] h-[46px] sm:w-[162px] sm:h-[74px] lg:w-[210px] lg:h-[92px] rounded-full overflow-hidden border-2 border-[#F7F2EC]/80 bg-[#211D1D] shadow-xl shrink-0"
            >
              <GeometricCharacterRig
                expression="hero"
                trackCursor={false}
                cropFocus="headphones"
                className="w-full h-full scale-[1.15]"
              />
            </motion.span>
          </motion.div>
        </div>

        {/* Bottom Manifesto Row */}
        <div className="pt-8 border-t border-[#F7F2EC]/20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="font-display font-medium text-lg sm:text-2xl text-[#F7F2EC]/95 max-w-2xl leading-[1.35] tracking-[-0.015em]">
            We don&apos;t just design logos. We build the first impression your business makes — and the one people remember across print, digital, and motion.
          </p>
          <PillButton variant="white" size="lg" to="/studio" className="self-start md:self-auto shrink-0">
            About the Studio
          </PillButton>
        </div>
      </div>
    </section>
  );
}
