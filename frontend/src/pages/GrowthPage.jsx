/**
 * @fileoverview Growth Page — FuzzPro editorial rhythm with official 3D character,
 * performance pillars, `"Craft across every medium."` Bento Showcase, and 4-week sprint roadmap.
 */

import React from 'react';
import { TrendingUp, Zap, Target, Repeat } from 'lucide-react';
import { motion } from 'framer-motion';
import { PillButton, SectionEyebrow } from '../components/ui/Primitives';
import { GeometricCharacterRig } from '../components/mascot/GeometricCharacterRig';
import { BentoMediaShowcase } from '../components/sections/BentoMediaShowcase';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { contentApi } from '../services/StudioApiServices';
import { useUi } from '../context/UiContext';
import { MOTION_PRESETS } from '../core/BrandConfig';

const ICONS = [Zap, Target, TrendingUp, Repeat];

export function GrowthPage() {
  const { openInquiry } = useUi();
  const { data } = useApiData(() => contentApi.getGrowth(), [], null);

  return (
    <main>
      {/* Hero with Official Eye-Tracking 3D Character */}
      <section className="relative bg-[#8A1E2D] text-[#F7F2EC] pt-32 sm:pt-36 pb-0 px-5 sm:px-8 lg:px-14 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 pb-12 lg:pb-20 space-y-5">
            <SectionEyebrow label="Growth" tone="maroon" />
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: MOTION_PRESETS.easeEditorial }}
              className="display-tight text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.92]"
            >
              Creative built to <span className="text-[#C49B56]">convert,</span>
              <br />
              not just look pretty.
            </motion.h1>
            <p className="text-lg sm:text-xl text-[#F7F2EC]/88 max-w-2xl leading-relaxed">
              {data?.subheadline || 'Growth at Narad Studio fuses bold brand craft with performance-tested hooks, landing clarity, and relentless creative iteration.'}
            </p>
            <div className="pt-2">
              <PillButton variant="white" size="lg" onClick={() => openInquiry('Growth Creative')}>
                Book Growth Audit
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-[78vw] max-w-[400px] aspect-square">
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

      {/* Growth Pillars Grid */}
      <section className="bg-[#F7F2EC] text-[#211D1D] py-24 sm:py-32 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="space-y-3">
            <SectionEyebrow label="Performance Engine" tone="dark" />
            <h2 className="display-tight text-4xl sm:text-5xl lg:text-6xl">
              Attention that <span className="text-[#8A1E2D]">compounds.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {(data?.pillars || []).map((pillar, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_PRESETS.viewportOnce}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-[24px] p-8 sm:p-10 border border-[#211D1D]/10 shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between gap-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="w-12 h-12 rounded-full bg-[#8A1E2D] text-[#F7F2EC] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="rounded-full bg-[#C49B56] text-[#211D1D] px-4 py-1.5 text-xs font-display font-extrabold uppercase tracking-wider">
                      {pillar.metric}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <p className="font-mono text-xs font-bold text-[#8A1E2D] tracking-[0.2em]">PILLAR {pillar.index}</p>
                    <h3 className="display-tight text-3xl text-[#211D1D]">{pillar.title}</h3>
                    <p className="text-base text-[#211D1D]/75 leading-relaxed">{pillar.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bento Media Showcase matching user screenshot */}
      <BentoMediaShowcase
        heading="Ad films & campaigns that scale."
        subheading="Scroll-stopping static graphics, carousels, reels, and launch videos built for paid and organic growth."
      />

      {/* 4-Week Sprint Roadmap */}
      <section className="bg-[#211D1D] text-[#F7F2EC] py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[#F7F2EC]/10">
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="space-y-3">
            <SectionEyebrow label="Sprint Rhythm" tone="maroon" />
            <h2 className="display-tight text-4xl sm:text-5xl lg:text-6xl">
              How every month <span className="text-[#C49B56]">scales.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(data?.roadmap || []).map((phase, idx) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_PRESETS.viewportOnce}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-[24px] bg-[#2E2929] border border-[#F7F2EC]/10 p-7 flex flex-col justify-between gap-6"
              >
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C49B56]">
                  {phase.step}
                </span>
                <div className="space-y-2.5">
                  <h3 className="display-tight text-2xl text-[#F7F2EC]">{phase.title}</h3>
                  <p className="text-sm text-[#F7F2EC]/75 leading-relaxed">{phase.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <YourTurnSection />
    </main>
  );
}
