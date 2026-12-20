/**
 * @fileoverview Editorial Case Study Detail Page (`/work/:slug`) mirroring FuzzPro's layout:
 * - Back to All Work link, category/year pills, hero image, metadata strip,
 *   structured narrative (Brief / Craft / Result), impact metrics & Next Project preview card.
 */

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PillButton, SectionEyebrow } from '../components/ui/Primitives';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { contentApi } from '../services/StudioApiServices';
import { useUi } from '../context/UiContext';
import { MOTION_PRESETS } from '../core/BrandConfig';

export function CaseStudyPage() {
  const { slug } = useParams();
  const { openInquiry } = useUi();
  const { data, loading, error } = useApiData(() => contentApi.getProjectBySlug(slug), [slug], null);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F2EC] pt-36 pb-20 px-6 max-w-[1200px] mx-auto animate-pulse space-y-8">
        <div className="h-6 w-32 rounded bg-[#211D1D]/10" />
        <div className="h-16 w-2/3 rounded bg-[#211D1D]/10" />
        <div className="aspect-[16/9] rounded-[28px] bg-[#211D1D]/10" />
      </main>
    );
  }

  if (error || !data?.project) {
    return (
      <main className="min-h-screen bg-[#F7F2EC] pt-40 pb-20 px-6 text-center space-y-6">
        <h1 className="display-tight text-4xl text-[#211D1D]">Project not found.</h1>
        <PillButton to="/work" variant="primary">
          Back to All Work
        </PillButton>
      </main>
    );
  }

  const { project, nextProject } = data;

  return (
    <main className="bg-[#F7F2EC] text-[#211D1D]">
      <section className="pt-28 sm:pt-36 pb-16 px-5 sm:px-8 lg:px-14 max-w-[1320px] mx-auto space-y-10">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.18em] text-[#211D1D]/70 hover:text-[#8A1E2D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Work</span>
        </Link>

        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#8A1E2D] text-[#F7F2EC] px-4 py-1 text-xs font-display font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="rounded-full border border-[#211D1D]/25 px-4 py-1 text-xs font-display font-bold uppercase tracking-wider">
              {project.year}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: MOTION_PRESETS.easeEditorial }}
            className="display-tight text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.9]"
          >
            {project.title}
          </motion.h1>
          <p className="text-lg sm:text-2xl text-[#211D1D]/75 max-w-3xl leading-snug">{project.summary}</p>
        </div>

        {/* Hero Project Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="rounded-[28px] overflow-hidden border border-[#211D1D]/10 shadow-xl bg-[#211D1D]"
        >
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-auto max-h-[680px] object-cover"
          />
        </motion.div>

        {/* Metadata Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-[#211D1D]/15">
          <div>
            <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#8A1E2D] mb-1">Client</p>
            <p className="font-display font-bold text-lg">{project.client}</p>
          </div>
          <div>
            <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#8A1E2D] mb-1">Services</p>
            <p className="text-sm sm:text-base font-medium text-[#211D1D]/80">{project.services?.join(' · ')}</p>
          </div>
          <div>
            <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#8A1E2D] mb-1">Year</p>
            <p className="font-display font-bold text-lg">{project.year}</p>
          </div>
        </div>

        {/* Narrative Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-4">
          <div className="space-y-3">
            <SectionEyebrow label="The Brief" tone="dark" />
            <p className="text-base text-[#211D1D]/78 leading-relaxed">{project.brief}</p>
          </div>
          <div className="space-y-3">
            <SectionEyebrow label="What We Made" tone="dark" />
            <p className="text-base text-[#211D1D]/78 leading-relaxed">{project.craft}</p>
          </div>
          <div className="space-y-3">
            <SectionEyebrow label="The Result" tone="dark" />
            <p className="text-base text-[#211D1D]/78 leading-relaxed">{project.result}</p>
          </div>
        </div>

        {/* Outcome Metrics */}
        {project.metrics?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-[24px] bg-[#211D1D] text-[#F7F2EC] p-8 text-center space-y-1">
                <p className="display-tight text-4xl sm:text-5xl text-[#C49B56]">{m.value}</p>
                <p className="text-xs font-display font-bold uppercase tracking-[0.16em] text-[#F7F2EC]/70">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Next Project Card */}
        {nextProject && (
          <div className="pt-12 border-t border-[#211D1D]/15 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2">
              <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#8A1E2D]">Next Project</p>
              <h2 className="display-tight text-4xl sm:text-5xl">{nextProject.title}</h2>
              <p className="text-sm text-[#211D1D]/65">{nextProject.category}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PillButton variant="outlineDark" onClick={() => openInquiry(project.category)}>
                Start Similar Brief
              </PillButton>
              <Link
                to={`/work/${nextProject.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#8A1E2D] text-white px-7 py-3.5 font-display font-bold text-xs uppercase tracking-wider hover:bg-[#681420] transition-colors"
              >
                <span>View Next</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </section>

      <YourTurnSection />
    </main>
  );
}
