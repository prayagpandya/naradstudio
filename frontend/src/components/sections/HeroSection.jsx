/**
 * @fileoverview Home Hero Section — clean FuzzPro side-by-side layout balance:
 * - Zero text collision with the centered 3D character at ALL laptop/desktop widths (1280px–1920px)!
 * - Left column (`BRANDS THAT / TURN HEADS.`) fits cleanly in the left third with generous
 *   open space beside the character's headphones & hoodie.
 * - Live **eye/pupil tracking** (`enableEyeTrack`) genuinely follows cursor left/right/up/down
 *   paired with silky 3D head-turn parallax!
 * - Right column aligns cleanly with compact single-line pill CTAs and ticking timecode.
 */

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { GeometricCharacterRig } from '../mascot/GeometricCharacterRig';
import { PillButton, SectionEyebrow } from '../ui/Primitives';
import { useUi } from '../../context/UiContext';
import { MOTION_PRESETS } from '../../core/BrandConfig';

function CharReveal({ text, startDelay = 0.18, className = '', ready = true }) {
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.22em] last:mr-0" aria-hidden="true">
          {word.split('').map((char, cIdx) => {
            const idx = charCounter++;
            return (
              <motion.span
                key={`${wIdx}-${cIdx}`}
                className="inline-block"
                initial={{ opacity: 0.001, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0.001, y: 14 }}
                transition={{
                  duration: 0.48,
                  delay: startDelay + idx * 0.028,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export function HeroSection({ ready = true }) {
  const { openInquiry, soundEnabled, toggleSound } = useUi();
  const [ticks, setTicks] = useState(12 * 3600 + 44 * 60 + 33);

  useEffect(() => {
    const id = setInterval(() => {
      setTicks((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hh = String(Math.floor(ticks / 3600)).padStart(2, '0');
  const mm = String(Math.floor((ticks % 3600) / 60)).padStart(2, '0');
  const ss = String(ticks % 60).padStart(2, '0');

  return (
    <section className="relative lg:sticky lg:top-0 lg:z-0 w-full min-h-[100svh] bg-[#F7F2EC] text-[#211D1D] overflow-hidden flex flex-col justify-between lg:justify-end pt-[84px] pb-8 sm:pb-11 px-5 sm:px-8 lg:px-11 xl:px-14">
      {/* Subtle architectural geometric rings centered behind character */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <div className="w-[330px] h-[330px] sm:w-[460px] sm:h-[460px] lg:w-[540px] lg:h-[540px] rounded-full border border-[#8A1E2D]/10 flex items-center justify-center">
          <div className="w-[78%] h-[78%] rounded-full border border-dashed border-[#C49B56]/35" />
        </div>
      </div>

      {/* Desktop Centered 3D Character with LIVE Left/Right Eye & Pupil Tracking */}
      <div className="hidden lg:flex absolute inset-x-0 bottom-0 top-10 items-end justify-center pointer-events-none z-[1]">
        <div className="h-[84vh] max-h-[760px] aspect-square flex items-end justify-center">
          <GeometricCharacterRig
            expression="hero"
            trackCursor
            enableEyeTrack
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Crisp short bottom cream fade (keeps hoodie rich & sharp!) */}
      <div
        className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F7F2EC] to-transparent z-[5]"
        aria-hidden="true"
      />

      {/* Mobile & Tablet Upper Character Slot (zero overlap over headline) */}
      <div className="lg:hidden relative z-[1] w-full flex-1 min-h-[270px] sm:min-h-[370px] flex items-end justify-center my-2">
        <div className="w-[76vw] max-w-[370px] aspect-square">
          <GeometricCharacterRig
            expression="hero"
            trackCursor
            enableEyeTrack
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Foreground Bottom Split Row — Left 33% / Right 26% keeping Center Character 100% Clear! */}
      <div className="relative z-20 max-w-[1600px] w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-7 lg:gap-6 pt-4 lg:pt-0">
        {/* Bottom-Left Column */}
        <div className="space-y-3 lg:max-w-[34vw]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.48, delay: 0.08, ease: MOTION_PRESETS.easeEditorial }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <SectionEyebrow label="Say hi. He's watching." tone="dark" />
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#211D1D]/20 bg-white/75 px-3 py-1 text-[10px] font-display font-bold uppercase tracking-[0.14em] text-[#211D1D] hover:border-[#8A1E2D] hover:text-[#8A1E2D] transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#8A1E2D]" /> : <VolumeX className="w-3.5 h-3.5 opacity-60" />}
              <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
            </button>
          </motion.div>

          {/* Sized crisply in Poppins ExtraBold so it NEVER collides with the centered 3D character */}
          <h1 className="display-tight text-[clamp(2.45rem,4.35vw,4.55rem)] text-[#211D1D] tracking-[-0.045em] leading-[0.92]">
            <CharReveal text="BRANDS THAT" startDelay={0.14} ready={ready} />
            <br />
            <CharReveal text="TURN HEADS." startDelay={0.42} ready={ready} className="text-[#8A1E2D]" />
          </h1>
        </div>

        {/* Bottom-Right Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, delay: 0.35, ease: MOTION_PRESETS.easeEditorial }}
          className="lg:max-w-[330px] xl:max-w-[350px] lg:mr-20 space-y-4"
        >
          <p className="text-[15px] sm:text-[16px] text-[#211D1D]/90 leading-[1.5] font-medium">
            Narad Studio builds bold brand identities, sharp graphic systems, and cinema-paced video edits with a little too much personality.
          </p>

          <div className="inline-flex items-center gap-2 font-mono text-sm font-semibold tabular-nums tracking-[0.06em] text-[#211D1D]">
            <motion.span
              animate={{ x: [0, 3.5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Play className="w-3.5 h-3.5 fill-[#8A1E2D] text-[#8A1E2D]" />
            </motion.span>
            <span>
              00 <span className="text-[#211D1D]/35">:</span> {hh} <span className="text-[#211D1D]/35">:</span> {mm}{' '}
              <span className="text-[#211D1D]/35">:</span> {ss}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            <PillButton variant="charcoal" size="sm" onClick={() => openInquiry('Brand Identity')}>
              Start a Project
            </PillButton>
            <PillButton variant="outlineDark" size="sm" to="/work">
              View Work
            </PillButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
