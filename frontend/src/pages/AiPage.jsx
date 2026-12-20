/**
 * @fileoverview AI Page — showcasing Narad Studio's ethical human-first AI creative workflows
 * hydrated live from GET /api/v1/ai.
 */

import React from 'react';
import { Sparkles, Cpu, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PillButton, SectionEyebrow } from '../components/ui/Primitives';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { contentApi } from '../services/StudioApiServices';
import { useUi } from '../context/UiContext';
import { MOTION_PRESETS } from '../core/BrandConfig';

export function AiPage() {
  const { openInquiry } = useUi();
  const { data } = useApiData(() => contentApi.getAi(), [], null);

  return (
    <main>
      {/* Hero */}
      <section className="diagonal-maroon-band bg-[#211D1D] text-[#F7F2EC] pt-32 sm:pt-40 pb-24 sm:pb-28 px-5 sm:px-8 lg:px-14 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-24 top-10 w-[440px] h-[440px] rounded-full border border-[#C49B56]/25 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="w-[70%] h-[70%] rounded-full border border-dashed border-[#8A1E2D]/60" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <SectionEyebrow label="AI" tone="maroon" />
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: MOTION_PRESETS.easeEditorial }}
              className="display-tight text-[clamp(2.8rem,7.2vw,6.4rem)] leading-[0.9]"
            >
              Human taste.
              <br />
              <span className="text-[#C49B56]">AI velocity.</span>
            </motion.h1>
            <p className="text-lg sm:text-xl text-[#F7F2EC]/82 max-w-2xl leading-relaxed">
              {data?.subheadline || 'We harness bespoke AI pipelines behind the scenes to explore faster, edit cleaner, and scale campaigns — while human art directors own every single final frame.'}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <PillButton variant="gold" size="lg" onClick={() => openInquiry('AI Workflows')}>
                Build Your AI Kit
              </PillButton>
              <PillButton variant="outlineLight" size="lg" to="/work">
                See Outcomes
              </PillButton>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-4 hidden lg:block"
          >
            <div className="rounded-[28px] overflow-hidden border border-[#C49B56]/40 bg-[#8A1E2D] shadow-2xl pt-4 px-2">
              <img
                src="/assets/mascot/narad-character.png"
                alt="Narad Studio mascot exploring AI creative workflows"
                className="w-full h-auto object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-[#F7F2EC] text-[#211D1D] py-24 sm:py-32 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="space-y-3">
            <SectionEyebrow label="AI Workflows" tone="dark" />
            <h2 className="display-tight text-4xl sm:text-5xl lg:text-6xl">
              Faster prep. <span className="text-[#8A1E2D]">Sharper craft.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {(data?.capabilities || []).map((cap, idx) => (
              <motion.div
                key={cap.index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_PRESETS.viewportOnce}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="rounded-[24px] bg-white border border-[#211D1D]/10 p-8 sm:p-10 space-y-4 hover:border-[#8A1E2D] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#EFE7DD] px-3.5 py-1 text-[11px] font-display font-bold uppercase tracking-[0.16em] text-[#8A1E2D]">
                    {cap.tag}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#211D1D]/40 group-hover:text-[#8A1E2D] transition-colors">
                    {cap.index}
                  </span>
                </div>
                <h3 className="display-tight text-3xl text-[#211D1D]">{cap.title}</h3>
                <p className="text-base text-[#211D1D]/76 leading-relaxed">{cap.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Safety & Ethics Strip */}
      <section className="bg-[#8A1E2D] text-[#F7F2EC] py-24 sm:py-28 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="space-y-3">
            <SectionEyebrow label="Guardrails" tone="maroon" />
            <h2 className="display-tight text-4xl sm:text-5xl">
              Rules we <span className="text-[#C49B56]">refuse to compromise.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(data?.principles || []).map((p, idx) => {
              const Icon = idx === 0 ? Sparkles : idx === 1 ? ShieldCheck : Cpu;
              return (
                <div
                  key={p.title}
                  className="rounded-[24px] bg-[#681420] border border-[#F7F2EC]/12 p-8 space-y-4"
                >
                  <Icon className="w-7 h-7 text-[#C49B56]" />
                  <h3 className="display-tight text-2xl text-[#F7F2EC]">{p.title}</h3>
                  <p className="text-sm sm:text-base text-[#F7F2EC]/82 leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => openInquiry('AI Workflows')}
              className="inline-flex items-center gap-2 font-display font-bold uppercase text-sm tracking-wider text-[#C49B56] hover:underline underline-offset-4"
            >
              <span>Ask how we&apos;d integrate AI into your brand pipeline</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <YourTurnSection />
    </main>
  );
}
