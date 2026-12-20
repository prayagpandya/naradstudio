/**
 * @fileoverview Studio Page — FuzzPro `/studio` rhythm featuring the official 3D character,
 * sticky stacking Brand Pillars (Bold · Clear · Reliable), `"Craft across every medium."` Bento
 * Video & Image Showcase, and full capabilities breakdown.
 */

import React from 'react';
import { Compass, Layers, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { PillButton, SectionEyebrow } from '../components/ui/Primitives';
import { GeometricCharacterRig } from '../components/mascot/GeometricCharacterRig';
import { BentoMediaShowcase } from '../components/sections/BentoMediaShowcase';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { contentApi } from '../services/StudioApiServices';
import { useUi } from '../context/UiContext';
import { MOTION_PRESETS } from '../core/BrandConfig';

const HABITS = [
  {
    index: '01',
    icon: Compass,
    title: 'Bold — We design to be noticed.',
    body: 'Safe work disappears in a noisy feed. We push distinct craft, confident typography, and unforgettable palettes grounded in clear strategy — never loud for the sake of it, always intentional.',
    accent: 'bg-[#F7F2EC] text-[#211D1D]',
  },
  {
    index: '02',
    icon: Layers,
    title: 'Clear — No clutter, no confusion.',
    body: 'From interlocking monograms to 9:16 video edits, we strip away noise until the core message hits in half a second. We explain every creative choice in plain human language.',
    accent: 'bg-[#EFE7DD] text-[#211D1D]',
  },
  {
    index: '03',
    icon: ShieldCheck,
    title: 'Reliable — On brief, on brand, on time.',
    body: 'Great ideas mean nothing if deadlines slip. Every sprint runs with sharp milestones, transparent feedback loops, and direct access to the designers and editors crafting your work.',
    accent: 'bg-[#C49B56] text-[#211D1D]',
  },
];

export function StudioPage() {
  const { openInquiry } = useUi();
  const { data: services } = useApiData(() => contentApi.getServices(), [], []);

  return (
    <main>
      {/* Hero with Official Eye-Tracking 3D Character */}
      <section className="relative bg-[#8A1E2D] text-[#F7F2EC] pt-32 sm:pt-36 pb-0 px-5 sm:px-8 lg:px-14 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 pb-12 lg:pb-20 space-y-6">
            <SectionEyebrow label="Studio" tone="maroon" />
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: MOTION_PRESETS.easeEditorial }}
              className="display-tight text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.9]"
            >
              Craft built inside
              <br />
              <span className="text-[#C49B56]">one crisp room.</span>
            </motion.h1>
            <p className="text-lg sm:text-xl text-[#F7F2EC]/88 max-w-2xl leading-relaxed">
              Branding, graphic design, and video editing under one roof — so your logo, packaging, social posts, and films feel unmistakably like the same bold voice.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <PillButton variant="white" size="md" onClick={() => openInquiry('Brand Identity')}>
                Start a Project
              </PillButton>
              <PillButton variant="gold" size="md" to="/work">
                Explore Work
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-[80vw] max-w-[430px] aspect-square">
              <GeometricCharacterRig
                expression="hero"
                trackCursor
                enableEyeTrack
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Stacking Habit Cards */}
      <section className="bg-[#211D1D] text-[#F7F2EC] py-24 sm:py-32 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-14 sm:mb-20 space-y-4">
            <SectionEyebrow label="Our Pillars" tone="maroon" />
            <h2 className="display-tight text-4xl sm:text-5xl lg:text-6xl">
              Three habits we <span className="text-[#C49B56]">never break.</span>
            </h2>
          </div>

          <div className="space-y-8 sm:space-y-12">
            {HABITS.map((habit, idx) => {
              const Icon = habit.icon;
              return (
                <div
                  key={habit.index}
                  style={{ top: `${88 + idx * 28}px` }}
                  className={`lg:sticky rounded-[28px] p-8 sm:p-12 shadow-2xl border border-[#211D1D]/10 ${habit.accent}`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="space-y-4 max-w-2xl">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8A1E2D]">
                        <Icon className="w-5 h-5" />
                        <span>PILLAR {habit.index}</span>
                      </span>
                      <h3 className="display-tight text-3xl sm:text-4xl lg:text-5xl text-[#211D1D]">
                        {habit.title}
                      </h3>
                      <p className="text-base sm:text-lg text-[#211D1D]/80 leading-relaxed">
                        {habit.body}
                      </p>
                    </div>
                    <span className="display-tight text-6xl sm:text-7xl text-[#211D1D]/12 shrink-0 select-none">
                      {habit.index}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bento Video & Image Showcase ("Craft across every medium.") */}
      <BentoMediaShowcase />

      {/* Full Capabilities Breakdown */}
      <section className="bg-[#F7F2EC] text-[#211D1D] py-24 sm:py-32 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <SectionEyebrow label="Capabilities" tone="dark" className="mb-3" />
              <h2 className="display-tight text-4xl sm:text-5xl lg:text-6xl">
                Full-Stack <span className="text-[#8A1E2D]">Brand Craft.</span>
              </h2>
            </div>
            <PillButton variant="primary" size="md" onClick={() => openInquiry('Full Retainer')}>
              Request Rate Card
            </PillButton>
          </div>

          <div className="divide-y divide-[#211D1D]/15 border-t border-b border-[#211D1D]/15">
            {(services || []).map((svc, idx) => (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_PRESETS.viewportOnce}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 flex gap-5 items-baseline">
                  <span className="font-mono text-sm font-bold text-[#8A1E2D]">{svc.indexLabel}</span>
                  <div>
                    <h3 className="display-tight text-3xl sm:text-4xl text-[#211D1D]">{svc.title}</h3>
                    <span className="inline-block mt-2 rounded-full bg-[#EFE7DD] px-3 py-1 text-xs font-display font-bold uppercase tracking-wider text-[#8A1E2D]">
                      Typical turnaround: {svc.turnaround}
                    </span>
                  </div>
                </div>
                <div className="lg:col-span-4 text-base text-[#211D1D]/78 leading-relaxed">
                  {svc.fullDesc}
                </div>
                <ul className="lg:col-span-3 space-y-2">
                  {svc.deliverables?.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm font-medium text-[#211D1D]">
                      <Check className="w-4 h-4 text-[#8A1E2D] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <YourTurnSection />
    </main>
  );
}
