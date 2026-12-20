/**
 * @fileoverview "Your Turn" closing section — Laptop-safe sizing (NO cropping at 1280x720 or 1366x768!).
 * Keeps the massive `YOUR TURN.` display headline, subcopy, pill buttons, AND the full crisp
 * 3D character seated cleanly flush atop the dark Charcoal Footer across every laptop height.
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PillButton } from '../ui/Primitives';
import { GeometricCharacterRig } from '../mascot/GeometricCharacterRig';
import { useUi } from '../../context/UiContext';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../../core/BrandConfig';

export function YourTurnSection() {
  const { openInquiry } = useUi();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const headScale = useTransform(scrollYProgress, [0, 0.45], [0.93, 1]);
  const headY = useTransform(scrollYProgress, [0, 0.45], [24, 0]);
  const mascotY = useTransform(scrollYProgress, [0, 0.55], [40, 0]);

  return (
    <section
      ref={ref}
      className="relative z-10 bg-[#8A1E2D] text-[#F7F2EC] pt-16 sm:pt-20 lg:pt-24 pb-0 px-5 sm:px-8 flex flex-col items-center justify-between overflow-x-clip"
    >
      {/* Top Headline & Subcopy */}
      <motion.div
        style={{ scale: headScale, y: headY }}
        className="text-center space-y-4 sm:space-y-5 relative z-20 max-w-4xl"
      >
        <h2 className="display-tight text-[clamp(3.2rem,8.8vw,8.2rem)] leading-[0.86] text-[#F7F2EC]">
          Your <span className="text-[#C49B56]">Turn.</span>
        </h2>

        <p className="font-display font-semibold uppercase tracking-[0.08em] text-[11px] sm:text-[13px] text-[#F7F2EC]/88">
          Taking on new brands for 2027. Say hello below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <PillButton variant="white" size="md" onClick={() => openInquiry('Brand Identity')}>
            Start a Project
          </PillButton>
          <PillButton variant="gold" size="md" href={buildWhatsAppUrl()}>
            WhatsApp {BRAND_CONFIG.whatsappDisplay}
          </PillButton>
        </div>
      </motion.div>

      {/* Responsive Uncropped Official 3D Character Seated Flush on Footer Top */}
      <motion.div
        style={{ y: mascotY, transformOrigin: '50% 100%' }}
        className="relative z-10 mt-6 sm:mt-8 h-[280px] sm:h-[340px] lg:h-[360px] xl:h-[420px] aspect-square flex items-end justify-center shrink-0"
      >
        <GeometricCharacterRig
          expression="doubletake"
          trackCursor
          enableEyeTrack
          className="w-full h-full"
        />
      </motion.div>
    </section>
  );
}
