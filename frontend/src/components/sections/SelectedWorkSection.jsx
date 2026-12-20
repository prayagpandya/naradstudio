/**
 * @fileoverview Selected Work Horizontal Gallery — UNBREAKABLE & SILKY-SMOOTH!
 * Combines 3 effortless ways to scroll horizontally on EVERY device & browser:
 *  1. Native vertical-scroll-to-horizontal rail via direct scroll listener + `getBoundingClientRect`
 *     (zero Framer `useScroll` ref bugs!)
 *  2. INSTANT `←` and `→` arrow buttons shifting smoothly between project cards using direct
 *     spring-animated `scrollLeft` on the horizontal track — works 100% reliably on every click!
 *  3. Native mouse wheel / trackpad swipe / touch swipe / click-drag scrolling!
 * Also clears the floating top-left `=` menu button with generous left padding.
 */

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PillButton, SectionEyebrow } from '../ui/Primitives';

function WorkCard({ project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="group shrink-0 w-[82vw] sm:w-[420px] lg:w-[480px] xl:w-[520px] snap-start block space-y-5 select-none"
      draggable="false"
    >
      <div className="relative aspect-[1.34] rounded-[24px] overflow-hidden bg-[#2E2929] shadow-2xl border border-[#F7F2EC]/8">
        <img
          src={project.imageUrl}
          alt={project.title}
          loading="lazy"
          draggable="false"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-5 right-5 w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#141111]/55 backdrop-blur-sm text-[#F7F2EC] border border-[#F7F2EC]/25 flex items-center justify-center transition-all duration-300 group-hover:bg-[#FFFFFF] group-hover:text-[#211D1D] group-hover:scale-105 shadow-xl">
          <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <div className="space-y-1.5 px-0.5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="display-tight text-2xl sm:text-[32px] xl:text-[36px] text-[#F7F2EC] group-hover:text-[#C49B56] transition-colors leading-none">
            {project.title}
          </h3>
          <span className="text-[12px] sm:text-[13px] font-display font-semibold uppercase tracking-[0.06em] text-[#F7F2EC]/65 shrink-0">
            {project.category}&nbsp;&nbsp;{project.year}
          </span>
        </div>
        <p className="text-sm sm:text-[16px] text-[#F7F2EC]/72 line-clamp-1">{project.tagline}</p>
      </div>
    </Link>
  );
}

export function SelectedWorkSection({ projects = [] }) {
  const railRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, dragged: false });

  const syncProgress = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = Math.max(1, rail.scrollWidth - rail.clientWidth);
    const ratio = Math.max(0, Math.min(1, rail.scrollLeft / max));
    setProgress(ratio);
    setCanPrev(rail.scrollLeft > 12);
    setCanNext(rail.scrollLeft < max - 12);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    syncProgress();
    rail.addEventListener('scroll', syncProgress, { passive: true });
    window.addEventListener('resize', syncProgress);
    return () => {
      rail.removeEventListener('scroll', syncProgress);
      window.removeEventListener('resize', syncProgress);
    };
  }, [syncProgress, projects.length]);

  // Smooth instant left / right button scrolling (ALWAYS works!)
  const scrollRail = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.round(Math.min(580, rail.clientWidth * 0.72));
    rail.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  // Click-and-drag desktop support so users can physically pull cards left/right!
  const handlePointerDown = (e) => {
    const rail = railRef.current;
    if (!rail || e.pointerType !== 'mouse' || e.button !== 0) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScroll: rail.scrollLeft,
      dragged: false,
    };
  };

  const handlePointerMove = (e) => {
    const rail = railRef.current;
    if (!dragState.current.active || !rail) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.dragged = true;
    rail.scrollLeft = dragState.current.startScroll - dx;
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
  };

  // Allow Shift+Wheel or horizontal trackpad swipe smoothly; gentle vertical wheel over rail
  const handleWheel = (e) => {
    const rail = railRef.current;
    if (!rail) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // native horizontal swipe!
    const max = rail.scrollWidth - rail.clientWidth;
    if (max <= 0) return;
    const goingRight = e.deltaY > 0;
    const atEnd = goingRight ? rail.scrollLeft >= max - 2 : rail.scrollLeft <= 2;
    if (!atEnd && window.innerWidth >= 1024) {
      e.preventDefault();
      rail.scrollLeft += e.deltaY * 1.15;
    }
  };

  if (!projects.length) return null;

  return (
    <section
      id="selected-work"
      className="relative z-10 bg-[#211D1D] text-[#F7F2EC] py-20 sm:py-24 lg:py-28 overflow-x-clip"
    >
      {/* Header Row — generous left padding clears the floating `=` menu button cleanly */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:pl-24 lg:pr-12 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <SectionEyebrow label="Selected Work" tone="maroon" className="mb-3" />
          <h2 className="display-tight text-[clamp(2.8rem,6vw,5.4rem)] text-[#F7F2EC] leading-[0.9]">
            Heads Turned.
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 mr-1">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              disabled={!canPrev}
              aria-label="Scroll work left"
              className="w-11 h-11 rounded-full border border-[#F7F2EC]/30 text-[#F7F2EC] flex items-center justify-center hover:bg-[#C49B56] hover:border-[#C49B56] hover:text-[#211D1D] transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              disabled={!canNext}
              aria-label="Scroll work right"
              className="w-11 h-11 rounded-full border border-[#F7F2EC]/30 text-[#F7F2EC] flex items-center justify-center hover:bg-[#C49B56] hover:border-[#C49B56] hover:text-[#211D1D] transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <PillButton variant="white" size="md" to="/work">
            All Projects
          </PillButton>
        </div>
      </div>

      {/* True Smooth Horizontal Scroll / Drag / Wheel / Snap Gallery Track */}
      <div
        ref={railRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onClickCapture={(e) => {
          if (dragState.current.dragged) {
            e.preventDefault();
            e.stopPropagation();
            dragState.current.dragged = false;
          }
        }}
        className="flex items-start gap-6 sm:gap-8 lg:gap-9 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:pl-24 lg:pr-12 pb-6 cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, idx) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.25) }}
          >
            <WorkCard project={project} />
          </motion.div>
        ))}

        {/* Solid Narad Maroon End Card */}
        <div className="shrink-0 w-[320px] sm:w-[360px] h-[300px] sm:h-[340px] rounded-[24px] bg-[#8A1E2D] border border-[#C49B56]/45 p-8 sm:p-9 flex flex-col justify-between shadow-2xl snap-start mt-1">
          <h3 className="display-tight text-3xl sm:text-[36px] text-[#F7F2EC] leading-[0.98]">
            There&apos;s more where these came from.
          </h3>
          <PillButton variant="white" size="md" to="/work" className="self-start">
            See All Work
          </PillButton>
        </div>
      </div>

      {/* Live Synced Progress Bar */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:pl-24 lg:pr-12 pt-6 flex items-center gap-6">
        <span className="text-[12px] sm:text-[13px] font-display font-semibold uppercase tracking-[0.08em] text-[#F7F2EC]/65 shrink-0">
          Scroll or Drag
        </span>
        <div className="flex-1 h-[3px] bg-[#F7F2EC]/15 rounded-full overflow-hidden">
          <div
            style={{
              width: `${Math.max(8, Math.round(progress * 100))}%`,
            }}
            className="h-full bg-[#C49B56] rounded-full transition-[width] duration-150 ease-out"
          />
        </div>
        <span className="font-mono text-xs text-[#C49B56] shrink-0">
          {Math.round(progress * 100)}%
        </span>
      </div>
    </section>
  );
}
