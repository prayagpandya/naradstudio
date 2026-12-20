/**
 * @fileoverview Work Page — FuzzPro `/work` layout with inline 3D character pill cutout,
 * the new `"Craft across every medium."` Bento Video & Image Showcase, and filterable portfolio grid.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionEyebrow } from '../components/ui/Primitives';
import { BentoMediaShowcase } from '../components/sections/BentoMediaShowcase';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { contentApi } from '../services/StudioApiServices';
import { MOTION_PRESETS } from '../core/BrandConfig';

const CATEGORIES = ['All', 'Branding', 'Graphic Design', 'Video Editing', 'Packaging', 'Digital', 'Campaign'];

export function WorkPage() {
  const [category, setCategory] = useState('All');
  const { data: projects, loading } = useApiData(
    () => contentApi.getProjects({ category }),
    [category],
    []
  );

  return (
    <main>
      {/* Hero with Official 3D Character Inline Pill Cutout */}
      <section className="relative bg-[#8A1E2D] text-[#F7F2EC] pt-32 sm:pt-40 pb-20 sm:pb-24 px-5 sm:px-8 lg:px-14 overflow-x-clip">
        <div className="relative z-10 max-w-[1440px] mx-auto space-y-8">
          <SectionEyebrow label="Work" tone="maroon" />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: MOTION_PRESETS.easeEditorial }}
            className="display-tight text-[clamp(2.8rem,7.2vw,6.4rem)] leading-[0.92]"
          >
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>Work we&apos;re</span>
              <span className="inline-block w-[92px] h-[46px] sm:w-[148px] sm:h-[72px] rounded-full overflow-hidden border-2 border-[#C49B56] bg-[#F7F2EC] shadow-xl">
                <img
                  src="/assets/mascot/narad-character.png"
                  alt=""
                  className="w-full h-full object-cover object-[50%_46%] scale-[1.45]"
                />
              </span>
            </span>
            <span className="text-[#C49B56]">proud of.</span>
          </motion.h1>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-5 py-2 text-xs font-display font-bold uppercase tracking-wider border transition-all duration-200 ${
                    active
                      ? 'bg-[#C49B56] text-[#211D1D] border-[#C49B56]'
                      : 'bg-transparent text-[#F7F2EC]/85 border-[#F7F2EC]/35 hover:border-[#F7F2EC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bento Video & Image Showcase ("Craft across every medium.") */}
      <BentoMediaShowcase />

      {/* 2-Column Editorial Case Study Grid */}
      <section className="bg-[#F7F2EC] text-[#211D1D] py-20 sm:py-28 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="space-y-2">
            <SectionEyebrow label="Case Studies" tone="dark" />
            <h2 className="display-tight text-4xl sm:text-5xl">Selected Projects.</h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="space-y-4 animate-pulse">
                  <div className="aspect-[4/3] rounded-[24px] bg-[#211D1D]/10" />
                  <div className="h-7 w-1/2 rounded bg-[#211D1D]/10" />
                  <div className="h-4 w-3/4 rounded bg-[#211D1D]/10" />
                </div>
              ))}
            </div>
          ) : (projects || []).length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <p className="display-tight text-3xl text-[#211D1D]">No projects in this filter yet.</p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="rounded-full bg-[#8A1E2D] text-white px-6 py-2.5 text-xs font-display font-bold uppercase tracking-wider"
              >
                Show All Work
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {projects.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: MOTION_PRESETS.easeEditorial }}
                >
                  <Link to={`/work/${project.slug}`} className="group block space-y-4">
                    <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-[#211D1D] border border-[#211D1D]/8 shadow-sm">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-5 right-5 w-12 h-12 rounded-full bg-[#F7F2EC] text-[#211D1D] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pt-1">
                      <h3 className="display-tight text-3xl text-[#211D1D] group-hover:text-[#8A1E2D] transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-xs font-display font-bold uppercase tracking-[0.14em] text-[#8A1E2D] shrink-0">
                        {project.category} · {project.year}
                      </span>
                    </div>
                    <p className="text-base text-[#211D1D]/72 leading-relaxed">{project.summary}</p>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <YourTurnSection />
    </main>
  );
}
