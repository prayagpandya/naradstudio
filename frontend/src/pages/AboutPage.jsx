/**
 * @fileoverview About Page — Mission, Official 3D Character Hero, Brand Voice,
 * Team Crew, interactive FAQ Accordion, and live Microservices Health indicator.
 */

import React, { useState } from 'react';
import { Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { AccordionItem, SectionEyebrow, PillButton } from '../components/ui/Primitives';
import { GeometricCharacterRig } from '../components/mascot/GeometricCharacterRig';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { contentApi } from '../services/StudioApiServices';
import { useUi } from '../context/UiContext';
import { MOTION_PRESETS } from '../core/BrandConfig';

const VOICE_PILLARS = [
  {
    title: 'Confident, not arrogant',
    body: 'We back our creative choices with clear reasoning, and stay open to thoughtful feedback.',
  },
  {
    title: 'Clear, not clinical',
    body: 'We speak like real creative partners explaining the why behind every mark, frame, and cut.',
  },
  {
    title: 'Energetic, not noisy',
    body: 'Every word and visual frame earns its place — punchy headlines, sharp pacing, zero filler.',
  },
];

export function AboutPage() {
  const { openInquiry } = useUi();
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const { data: team } = useApiData(() => contentApi.getTeam(), [], []);
  const { data: faqs } = useApiData(() => contentApi.getFaqs(), [], []);
  const { data: health } = useApiData(() => contentApi.getSystemHealth(), [], null);

  return (
    <main>
      {/* Hero with Official Eye-Tracking 3D Character */}
      <section className="relative bg-[#8A1E2D] text-[#F7F2EC] pt-32 sm:pt-36 pb-0 px-5 sm:px-8 lg:px-14 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 pb-12 lg:pb-20 space-y-6">
            <SectionEyebrow label="About" tone="maroon" />
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: MOTION_PRESETS.easeEditorial }}
              className="display-tight text-[clamp(2.8rem,6.6vw,5.8rem)] leading-[0.92]"
            >
              Built to make brands <span className="text-[#C49B56]">unmistakable.</span>
            </motion.h1>
            <p className="text-lg sm:text-xl text-[#F7F2EC]/88 max-w-2xl leading-relaxed">
              Our mission is to give businesses, startups, and creators a bold visual and video identity — through graphic design, video editing, and complete brand systems — so they are remembered, not just seen.
            </p>
            <PillButton variant="gold" onClick={() => openInquiry('Brand Identity')}>
              Work With Us
            </PillButton>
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

      {/* Brand Voice & Personality */}
      <section className="bg-[#211D1D] text-[#F7F2EC] py-24 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div>
            <SectionEyebrow label="How We Sound" tone="maroon" className="mb-3" />
            <h2 className="display-tight text-4xl sm:text-5xl">Our brand voice.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VOICE_PILLARS.map((v, idx) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_PRESETS.viewportOnce}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-[24px] bg-[#2E2929] border border-[#F7F2EC]/10 p-8 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-[#C49B56]">0{idx + 1}</span>
                <h3 className="display-tight text-2xl text-[#F7F2EC]">{v.title}</h3>
                <p className="text-base text-[#F7F2EC]/75 leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Crew */}
      <section className="bg-[#F7F2EC] text-[#211D1D] py-24 sm:py-32 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="space-y-3">
            <SectionEyebrow label="The Crew" tone="dark" />
            <h2 className="display-tight text-4xl sm:text-5xl lg:text-6xl">
              Small team. <span className="text-[#8A1E2D]">Direct line.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(team || []).map((member, idx) => {
              const avatarText = member.accentColor === '#C49B56' ? 'text-[#211D1D]' : 'text-[#F7F2EC]';
              return (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_PRESETS.viewportOnce}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="rounded-[24px] bg-white border border-[#211D1D]/10 p-7 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform shadow-sm"
                >
                  <div
                    style={{ backgroundColor: member.accentColor }}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display font-black text-xl ${avatarText}`}
                  >
                    {member.initials}
                  </div>
                  <div className="space-y-2">
                    <h3 className="display-tight text-2xl text-[#211D1D]">{member.name}</h3>
                    <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-[#8A1E2D]">
                      {member.role}
                    </p>
                    <p className="text-sm text-[#211D1D]/72 leading-relaxed pt-1">{member.bio}</p>
                  </div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#211D1D]/50 border-t border-[#211D1D]/10 pt-4">
                    {member.specialty}
                  </span>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="bg-[#EFE7DD] text-[#211D1D] py-24 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[980px] mx-auto space-y-10">
          <div className="space-y-3">
            <SectionEyebrow label="Questions" tone="dark" />
            <h2 className="display-tight text-4xl sm:text-5xl">
              Asked <span className="text-[#8A1E2D]">before.</span>
            </h2>
          </div>

          <div>
            {(faqs || []).map((faq, idx) => (
              <AccordionItem
                key={faq.question}
                item={faq}
                isOpen={openFaqIdx === idx}
                onToggle={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                theme="light"
              />
            ))}
          </div>

          {health?.services && (
            <div className="pt-8">
              <div className="rounded-2xl bg-[#211D1D] text-[#F7F2EC] p-5 sm:px-7 flex flex-wrap items-center justify-between gap-4 text-xs">
                <span className="inline-flex items-center gap-2 font-display font-bold uppercase tracking-[0.14em] text-[#C49B56]">
                  <Activity className="w-4 h-4" />
                  <span>Live Microservices Status</span>
                </span>
                <div className="flex flex-wrap gap-3 font-mono">
                  {Object.entries(health.services).map(([key, svc]) => (
                    <span key={key} className="inline-flex items-center gap-1.5 text-[#F7F2EC]/80">
                      <span className={`w-2 h-2 rounded-full ${svc.reachable ? 'bg-[#25D366]' : 'bg-red-400'}`} />
                      <span>{key}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <YourTurnSection />
    </main>
  );
}
