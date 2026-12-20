/**
 * @fileoverview Official Narad Studio Preloader Animation.
 * Exclusively features the user's attached WAVING 3D character (`/assets/mascot/narad-character-wave.png`),
 * the crisp transparent Narad Studio logo, and the iconic Narad Muni Swami chant
 * **"Na Rayan · Na Rayan"** animated twice with luminous Studio Gold kinetic motion,
 * followed by a crisp split cinema shutter reveal into the Hero section.
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NaradLogo } from '../ui/NaradLogo';

export function CharacterPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phraseStep, setPhraseStep] = useState(0); // 0: first "Na Rayan", 1: second "Na Rayan", 2: both settled
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2600;
    let rafId;

    const tick = (now) => {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.max(0, Math.min(100, Math.round(eased * 100))));

      if (t < 0.42) setPhraseStep(0);
      else if (t < 0.78) setPhraseStep(1);
      else setPhraseStep(2);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          if (onComplete) onComplete();
          setTimeout(() => setDone(true), 780);
        }, 300);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[500] pointer-events-none overflow-hidden"
      aria-label="Loading Narad Studio"
    >
      {/* Top & Bottom Split Maroon Curtains */}
      <motion.div
        animate={exiting ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#8A1E2D]"
      />
      <motion.div
        animate={exiting ? { y: '100%' } : { y: '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#651420]"
      />

      {/* Loader Content */}
      <motion.div
        animate={exiting ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        className="relative z-10 w-full h-full flex flex-col items-center justify-between px-6 sm:px-10 py-8 sm:py-11 text-[#F7F2EC]"
      >
        {/* Subtle Gold Corner Frame Accents */}
        <span className="absolute top-5 left-5 w-7 h-7 border-t-2 border-l-2 border-[#C49B56]/75" />
        <span className="absolute top-5 right-5 w-7 h-7 border-t-2 border-r-2 border-[#C49B56]/75" />
        <span className="absolute bottom-5 left-5 w-7 h-7 border-b-2 border-l-2 border-[#C49B56]/75" />
        <span className="absolute bottom-5 right-5 w-7 h-7 border-b-2 border-r-2 border-[#C49B56]/75" />

        {/* Top: Official Narad Studio Logo */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <NaradLogo variant="white" className="h-9 sm:h-11 w-auto" />
        </motion.div>

        {/* Center Stage: Waving 3D Character + "Na Rayan  Na Rayan" Animated Twice */}
        <div className="relative flex flex-col items-center justify-center my-auto w-full max-w-4xl">
          {/* Luminous Halo Aura Rings Behind Waving Character */}
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.28, 0.58, 0.28] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] rounded-full border-2 border-dashed border-[#C49B56]/65"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] rounded-full border border-[#F7F2EC]/25"
            >
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 bg-[#C49B56]" />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F7F2EC]" />
            </motion.div>

            {/* Exclusive Waving Character Portrait */}
            <motion.div
              initial={{ scale: 0.72, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[220px] h-[220px] sm:w-[275px] sm:h-[275px] rounded-full bg-[#F7F2EC] border-4 border-[#C49B56] shadow-[0_24px_64px_rgba(20,17,17,0.45)] overflow-hidden flex items-end justify-center pt-2"
            >
              <motion.img
                src="/assets/mascot/narad-character-wave.png"
                alt="Narad Studio waving mascot welcoming visitors"
                animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[98%] h-[98%] object-contain object-bottom"
                draggable="false"
              />
            </motion.div>
          </div>

          {/* Iconic Narad Muni Swami Phrase: "Na Rayan  Na Rayan" Animated Twice! */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 gap-y-1 min-h-[56px]">
            <AnimatePresence>
              {/* First "Na Rayan" */}
              <motion.span
                key="narayan-1"
                initial={{ opacity: 0, y: 28, scale: 0.86 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: phraseStep === 0 ? 1.06 : 1,
                }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="display-tight text-[clamp(2rem,5.4vw,3.8rem)] tracking-[0.04em] text-[#C49B56] drop-shadow-md"
              >
                Na Rayan
              </motion.span>

              {/* Golden Divider Dot */}
              {phraseStep >= 1 && (
                <motion.span
                  key="narayan-dot"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#F7F2EC] shrink-0"
                  aria-hidden="true"
                />
              )}

              {/* Second "Na Rayan" */}
              {phraseStep >= 1 && (
                <motion.span
                  key="narayan-2"
                  initial={{ opacity: 0, y: 28, scale: 0.86 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: phraseStep === 1 ? 1.06 : 1,
                  }}
                  transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  className="display-tight text-[clamp(2rem,5.4vw,3.8rem)] tracking-[0.04em] text-[#F7F2EC] drop-shadow-md"
                >
                  Na Rayan
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <p className="mt-2 font-display font-semibold uppercase tracking-[0.22em] text-[11px] text-[#F7F2EC]/70">
            Branding · Graphic Design · Video Editing
          </p>
        </div>

        {/* Bottom Progress Rail & Tabular Counter */}
        <div className="w-full max-w-[1440px] space-y-3">
          <div className="flex items-end justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C49B56]">
              Welcome to Narad Studio
            </span>
            <span className="display-tight text-4xl sm:text-6xl tabular-nums text-[#F7F2EC] leading-none">
              {String(progress).padStart(2, '0')}
              <span className="text-[#C49B56]">%</span>
            </span>
          </div>
          <div className="w-full h-[3px] bg-[#F7F2EC]/20 rounded-full overflow-hidden">
            <div
              style={{ transform: `scaleX(${progress / 100})`, transformOrigin: 'left center' }}
              className="h-full bg-[#C49B56]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
