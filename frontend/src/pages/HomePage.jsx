/**
 * @fileoverview Narad Studio Home Page composing the complete FuzzPro-matched
 * scroll-choreographed sequence hydrated in one round-trip from the BFF /home-bundle endpoint.
 */

import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { DoubleTakeSection } from '../components/sections/DoubleTakeSection';
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection';
import { WhatWeDoDialSection } from '../components/sections/WhatWeDoDialSection';
import { StatsAndMarqueeSection } from '../components/sections/StatsAndMarqueeSection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { contentApi } from '../services/StudioApiServices';

export function HomePage({ preloaderDone = true }) {
  const { data } = useApiData(() => contentApi.getHomeBundle(), [], {
    projects: [],
    services: [],
    testimonials: [],
    stats: [],
    marquee: { rowOne: [], rowTwo: [] },
  });

  return (
    <main className="relative">
      <HeroSection ready={preloaderDone} />
      <DoubleTakeSection />
      <SelectedWorkSection projects={data?.projects || []} />
      <WhatWeDoDialSection services={data?.services || []} />
      <StatsAndMarqueeSection
        stats={data?.stats || []}
        marquee={data?.marquee || { rowOne: [], rowTwo: [] }}
      />
      <HowItWorksSection />
      <TestimonialsSection testimonials={data?.testimonials || []} />
      <YourTurnSection />
    </main>
  );
}
