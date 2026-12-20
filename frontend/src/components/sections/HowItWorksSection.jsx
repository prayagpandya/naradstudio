/**
 * @fileoverview "How It Works" — Exact FuzzPro `2700px` sticky 2-column flipbook,
 * customized for Narad Studio's 4-step **Branding** workflow:
 *   01 Discover  |  02 Define  |  03 Design  |  04 Deliver
 *
 * Each step features a COMPLETELY DISTINCT art-directed visual composition built with your
 * official 3D character (`narad-character.png`) + bespoke branding-process graphics (discovery
 * compass, live brand color swatches, golden-ratio grid/Bezier tools, brand guidelines PDF!).
 * Automatically swaps in custom PNGs (`how-discover.png`..`how-deliver.png`) if added later.
 */

import React, { useState, useRef } from 'react';
import { Compass, Palette, PenTool, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { SectionEyebrow } from '../ui/Primitives';

const STEP_HEIGHT = 176;

const STEPS = [
  {
    index: '01',
    badge: '01 — DISCOVER',
    title: 'Discover',
    image: '/assets/mascot/how-discover.png',
    fallbackImage: '/assets/mascot/narad-character.png',
    description:
      'We dive deep into your business, audience, competitors, and story so every design choice solves a real brand problem.',
    frameBg: 'bg-[#8A1E2D]',
    imgClass: 'object-contain object-bottom scale-[0.98]',
  },
  {
    index: '02',
    badge: '02 — DEFINE',
    title: 'Define',
    image: '/assets/mascot/how-define.png',
    fallbackImage: '/assets/mascot/narad-character.png',
    description:
      'Sharp positioning, tone of voice, color architecture, and moodboards — total creative clarity before a single pixel goes final.',
    frameBg: 'bg-[#211D1D]',
    imgClass: 'object-cover object-[48%_32%] scale-[1.22] -rotate-2',
  },
  {
    index: '03',
    badge: '03 — DESIGN',
    title: 'Design',
    image: '/assets/mascot/how-design.png',
    fallbackImage: '/assets/mascot/narad-character.png',
    description:
      'Interlocking marks, typography systems, packaging, and cinema-paced video edits crafted with bold precision and zero clutter.',
    frameBg: 'bg-[#4A0F18]',
    imgClass: 'object-cover object-[50%_44%] scale-[1.36]',
  },
  {
    index: '04',
    badge: '04 — DELIVER',
    title: 'Deliver',
    image: '/assets/mascot/how-deliver.png',
    fallbackImage: '/assets/mascot/narad-character.png',
    description:
      'Complete brand guidelines PDF, print-ready source files, social kits, and launch motion assets — on brief, on brand, on time.',
    frameBg: 'bg-[#C49B56]',
    imgClass: 'object-contain object-bottom scale-[1.04]',
  },
];

/**
 * Art-directed overlays giving each of the 4 Branding stages its own unforgettable visual identity!
 */
function StageOverlay({ index }) {
  if (index === '01') {
    return (
      <>
        <div className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-[#C49B56]/45" />
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-6 left-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#F7F2EC] text-[#211D1D] px-3.5 py-1.5 text-[11px] font-display font-bold uppercase tracking-wider shadow-lg"
        >
          <Compass className="w-3.5 h-3.5 text-[#8A1E2D]" />
          <span>Brand Audit</span>
        </motion.div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-6 z-20 rounded-full bg-[#C49B56] text-[#211D1D] px-3.5 py-1.5 text-[11px] font-display font-extrabold uppercase tracking-wider shadow-lg"
        >
          Audience Map
        </motion.div>
      </>
    );
  }

  if (index === '02') {
    return (
      <>
        {/* Floating Brand Swatch Fan */}
        <motion.div
          initial={{ rotate: -8, y: 12 }}
          animate={{ rotate: -4, y: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 left-6 z-20 bg-[#F7F2EC] rounded-2xl p-2.5 shadow-2xl border border-[#211D1D]/10 flex gap-1.5"
        >
          <span className="w-7 h-10 rounded-lg bg-[#8A1E2D]" title="#8A1E2D" />
          <span className="w-7 h-10 rounded-lg bg-[#C49B56]" title="#C49B56" />
          <span className="w-7 h-10 rounded-lg bg-[#211D1D]" title="#211D1D" />
          <span className="w-7 h-10 rounded-lg bg-[#F7F2EC] border border-[#211D1D]/15" title="#F7F2EC" />
        </motion.div>
        <div className="absolute top-6 right-6 z-20 rounded-2xl bg-[#8A1E2D] text-[#F7F2EC] px-4 py-2.5 shadow-xl border border-[#C49B56]/40">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#C49B56]">
            <Palette className="w-3.5 h-3.5" />
            <span>Type</span>
          </div>
          <p className="font-display font-extrabold text-xl leading-none mt-0.5">Aa Bb</p>
        </div>
      </>
    );
  }

  if (index === '03') {
    return (
      <>
        {/* Precision Graphic Design Grid & Crop Guides */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, #C49B56 1px, transparent 1px), linear-gradient(to bottom, #C49B56 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <span className="pointer-events-none absolute top-5 left-5 w-6 h-6 border-t-2 border-l-2 border-[#C49B56]" />
        <span className="pointer-events-none absolute top-5 right-5 w-6 h-6 border-t-2 border-r-2 border-[#C49B56]" />
        <span className="pointer-events-none absolute bottom-5 right-5 w-6 h-6 border-b-2 border-r-2 border-[#C49B56]" />
        <motion.div
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-7 right-7 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#C49B56] text-[#211D1D] px-3.5 py-1.5 text-[11px] font-display font-extrabold uppercase tracking-wider shadow-lg"
        >
          <PenTool className="w-3.5 h-3.5" />
          <span>Vector Craft</span>
        </motion.div>
        <div className="absolute top-7 left-7 z-20 rounded-full bg-[#141111]/75 text-[#F7F2EC] border border-[#F7F2EC]/20 px-3 py-1 text-[10px] font-mono uppercase tracking-widest">
          16:9 · 9:16 · Print
        </div>
      </>
    );
  }

  // Step 04 — Deliver
  return (
    <>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-6 z-20 bg-[#211D1D] text-[#F7F2EC] rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-2.5"
      >
        <FileText className="w-5 h-5 text-[#C49B56]" />
        <div>
          <p className="font-display font-bold text-xs leading-tight">Brand Guide.pdf</p>
          <p className="font-mono text-[10px] text-[#C49B56]">Source + 300 DPI</p>
        </div>
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 right-6 z-20 rounded-full bg-[#8A1E2D] text-[#F7F2EC] px-3.5 py-1.5 text-[11px] font-display font-bold uppercase tracking-wider shadow-xl inline-flex items-center gap-1.5"
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-[#C49B56]" />
        <span>Launch Ready</span>
      </motion.div>
      <Sparkles className="absolute bottom-20 right-7 w-7 h-7 text-[#211D1D]/60 z-20" />
    </>
  );
}

function StepPortrait({ step }) {
  const [src, setSrc] = useState(step.image);
  const usingFallback = src === step.fallbackImage;

  return (
    <img
      src={src}
      alt={`Narad Studio — ${step.title} branding stage`}
      onError={() => setSrc(step.fallbackImage)}
      className={`w-full h-full drop-shadow-[0_20px_38px_rgba(20,17,17,0.3)] ${
        usingFallback ? step.imgClass : 'object-contain object-bottom'
      }`}
      draggable="false"
      decoding="async"
    />
  );
}

export function HowItWorksSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * STEPS.length);
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const active = STEPS[activeIdx];

  return (
    <section className="relative z-10 bg-[#211D1D] text-[#F7F2EC]">
      {/* Desktop Exact `2700px` Sticky Runway */}
      <div ref={trackRef} className="hidden lg:block relative h-[2700px]">
        <div className="sticky top-0 h-screen flex items-center justify-center px-11 py-16">
          <div className="max-w-[1200px] w-full flex items-center justify-center gap-16 xl:gap-[88px]">
            {/* Left Art-Directed Character Flipbook Card (`460x560px`) */}
            <div
              className={`relative shrink-0 w-[410px] xl:w-[460px] h-[510px] xl:h-[560px] rounded-[28px] overflow-hidden shadow-2xl border border-[#F7F2EC]/12 transition-colors duration-500 ${active.frameBg}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.index}
                  initial={{ opacity: 0, scale: 1.05, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full flex items-end justify-center pt-10"
                >
                  <StageOverlay index={active.index} />
                  <StepPortrait step={active} />
                </motion.div>
              </AnimatePresence>

              {/* Floating Bottom-Left White Pill Badge */}
              <div className="absolute bottom-5 left-5 z-30 min-w-[200px] h-10 px-5 rounded-full bg-white text-[#211D1D] flex items-center justify-center shadow-lg">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={active.badge}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="text-[13px] font-display font-semibold uppercase tracking-[0.06em]"
                  >
                    {active.badge}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Right 4-Step Branding Process Column */}
            <div className="w-full max-w-[560px] space-y-9">
              <div className="space-y-4">
                <SectionEyebrow label="How It Works" tone="maroon" />
                <h2 className="display-tight text-[clamp(3.1rem,5.2vw,5rem)] leading-[0.9] text-[#F7F2EC]">
                  From raw brief to
                  <br />a bold brand.
                </h2>
              </div>

              <div className="relative h-[340px] overflow-hidden">
                <motion.div
                  animate={{ y: -Math.min(activeIdx, STEPS.length - 1) * STEP_HEIGHT }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="will-change-transform pb-[180px]"
                >
                  {STEPS.map((step, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={step.index}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        style={{ height: STEP_HEIGHT }}
                        className={`w-full text-left border-t border-[#F7F2EC]/18 pt-7 flex flex-col gap-3 transition-opacity duration-300 focus:outline-none ${
                          isActive ? 'opacity-100' : 'opacity-25 hover:opacity-55'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[13px] font-bold text-[#C49B56]">
                            {step.index}
                          </span>
                          <span className="display-tight text-[36px] text-[#F7F2EC] leading-none">
                            {step.title}
                          </span>
                        </div>
                        <p className="text-[17px] text-[#F7F2EC]/82 leading-[1.45] pl-8 max-w-md">
                          {step.description}
                        </p>
                      </button>
                    );
                  })}
                </motion.div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#211D1D] to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Interactive Stepper */}
      <div className="lg:hidden py-20 px-5 sm:px-8 space-y-8">
        <div>
          <SectionEyebrow label="How It Works" tone="maroon" className="mb-3" />
          <h2 className="display-tight text-4xl sm:text-5xl text-[#F7F2EC]">
            From raw brief to <span className="text-[#C49B56]">a bold brand.</span>
          </h2>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {STEPS.map((step, i) => (
            <button
              key={step.index}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-display font-bold uppercase tracking-wider border transition-colors ${
                i === activeIdx
                  ? 'bg-[#C49B56] text-[#211D1D] border-[#C49B56]'
                  : 'border-[#F7F2EC]/25 text-[#F7F2EC]/75'
              }`}
            >
              {step.index} · {step.title}
            </button>
          ))}
        </div>

        <div
          className={`relative aspect-[4/5] max-w-md mx-auto rounded-[28px] overflow-hidden border border-[#F7F2EC]/12 transition-colors duration-300 ${active.frameBg}`}
        >
          <StageOverlay index={active.index} />
          <div className="w-full h-full flex items-end justify-center pt-10">
            <StepPortrait step={active} />
          </div>
          <div className="absolute bottom-4 left-4 z-30 rounded-full bg-white text-[#211D1D] px-5 py-2 text-xs font-display font-bold uppercase tracking-wider shadow">
            {active.badge}
          </div>
        </div>

        <div className="text-center max-w-md mx-auto space-y-2">
          <h3 className="display-tight text-3xl text-[#F7F2EC]">{active.title}</h3>
          <p className="text-base text-[#F7F2EC]/78">{active.description}</p>
        </div>
      </div>
    </section>
  );
}
