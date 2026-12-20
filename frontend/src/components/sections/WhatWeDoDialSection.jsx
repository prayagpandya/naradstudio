/**
 * @fileoverview Expanded "What We Do" — Full 12-Item Interactive Video Reels & Image Media Wall!
 * Displays 6 interactive 9:16 vertical Video Reel players AND 6 crisp Visual Design / Branding
 * image cards simultaneously so the agency can showcase a rich, vibrant portfolio right on Home!
 * Includes `layoutId` spring discipline tabs, `All (12) / Reels (6) / Images (6)` filters,
 * live playback preview scrubber, real HTML5 `<video>` MP4 slot support, and fullscreen Lightbox.
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Film,
  Image as ImageIcon,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PillButton, SectionEyebrow } from '../ui/Primitives';
import { useUi } from '../../context/UiContext';
import { MOTION_PRESETS } from '../../core/BrandConfig';

/**
 * 12 Curated Media Wall Items (6 Reels + 6 Images).
 * TIP: Drop real MP4/WebM files in `frontend/public/assets/reels/` and set `videoUrl`
 * on any reel item below — the player automatically plays the real video!
 */
const SHOWCASE_MEDIA = [
  {
    id: 'reel-kaveri',
    type: 'reel',
    categoryIndex: 2,
    tag: 'VIDEO EDITING',
    title: 'Kaveri Launch Film',
    subtitle: '45s macro pour-over edit · 60fps grade',
    duration: '00:45',
    metric: '1.8M views',
    poster: '/assets/work/work-kaveri.jpg',
    videoUrl: null,
  },
  {
    id: 'img-arohan',
    type: 'image',
    categoryIndex: 0,
    tag: 'BRAND IDENTITY',
    title: 'Arohan 3D Identity',
    subtitle: 'Obsidian & gold geometric brand world',
    duration: 'BRAND',
    metric: '$8.2M Raised',
    poster: '/assets/work/work-arohan.jpg',
  },
  {
    id: 'reel-saffron',
    type: 'reel',
    categoryIndex: 2,
    tag: 'MOTION REEL',
    title: 'Saffron Title Cut',
    subtitle: 'Prism gold kinetic titles & sound sting',
    duration: '00:32',
    metric: '84% 3s hold',
    poster: '/assets/work/work-saffron-reel.jpg',
    videoUrl: null,
  },
  {
    id: 'img-zora',
    type: 'image',
    categoryIndex: 1,
    tag: 'GRAPHIC DESIGN',
    title: 'Zora Packaging Kit',
    subtitle: 'Swiss editorial lookbook & woven tags',
    duration: 'PRINT',
    metric: '+41% AOV',
    poster: '/assets/work/work-zora.jpg',
  },
  {
    id: 'reel-velox',
    type: 'reel',
    categoryIndex: 3,
    tag: 'GROWTH AD REEL',
    title: 'Velox Launch Sprint',
    subtitle: 'High-velocity paid-social EV ad cut',
    duration: '00:18',
    metric: '3.4x ROAS',
    poster: '/assets/work/work-velox.jpg',
    videoUrl: null,
  },
  {
    id: 'img-dhwani',
    type: 'image',
    categoryIndex: 1,
    tag: 'CAMPAIGN ART',
    title: 'Dhwani Vinyl & Posters',
    subtitle: 'Bauhaus soundwave stage & vinyl print',
    duration: 'PRINT',
    metric: '18K Tickets',
    poster: '/assets/work/work-dhwani.jpg',
  },
  {
    id: 'reel-dhwani',
    type: 'reel',
    categoryIndex: 3,
    tag: 'EVENT REEL',
    title: 'Dhwani Hype Teaser',
    subtitle: 'Beat-synced stage LED & vertical cut',
    duration: '00:24',
    metric: '92K shares',
    poster: '/assets/work/work-dhwani.jpg',
    videoUrl: null,
  },
  {
    id: 'img-studio',
    type: 'image',
    categoryIndex: 0,
    tag: 'BRAND SYSTEM',
    title: 'Narad Brand Book',
    subtitle: 'Logo clearspace, palette & UI rules',
    duration: 'SYSTEM',
    metric: 'v1.0 Guide',
    poster: '/assets/mascot/studio-scene.jpg',
  },
  {
    id: 'reel-zora',
    type: 'reel',
    categoryIndex: 2,
    tag: 'LOOKBOOK REEL',
    title: 'Zora Drop Reel #02',
    subtitle: 'Fast-cut capsule teaser for Instagram',
    duration: '00:21',
    metric: '3.1x UGC',
    poster: '/assets/work/work-zora.jpg',
    videoUrl: null,
  },
  {
    id: 'img-kaveri',
    type: 'image',
    categoryIndex: 0,
    tag: 'PACKAGING',
    title: 'Kaveri Gold Tins',
    subtitle: 'Foil-embossed maroon cylindrical range',
    duration: 'PACK',
    metric: 'Sold out 11d',
    poster: '/assets/work/work-kaveri.jpg',
  },
  {
    id: 'reel-arohan',
    type: 'reel',
    categoryIndex: 3,
    tag: 'AI MOTION',
    title: 'Arohan Product Cut',
    subtitle: 'AI-assisted concept to final motion cut',
    duration: '00:29',
    metric: '+64% CTR',
    poster: '/assets/work/work-arohan.jpg',
    videoUrl: null,
  },
  {
    id: 'img-velox',
    type: 'image',
    categoryIndex: 1,
    tag: 'DIGITAL UI',
    title: 'Velox Showroom Kit',
    subtitle: 'Dark matte hardware livery & app screens',
    duration: 'DIGITAL',
    metric: '120+ Assets',
    poster: '/assets/work/work-velox.jpg',
  },
];

function ReelCard({ item, isPlaying, onTogglePlay, onOpenLightbox }) {
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    }
    if (!isPlaying) {
      setProgress(0);
      return;
    }
    const start = performance.now();
    let raf;
    const loop = (now) => {
      setProgress((((now - start) % 6000) / 6000) * 100);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.36, ease: MOTION_PRESETS.easeEditorial }}
      whileHover={{ y: -5 }}
      className="group relative aspect-[9/13] rounded-[22px] overflow-hidden bg-[#141111] border border-[#F7F2EC]/18 shadow-xl"
    >
      {item.videoUrl ? (
        <video
          ref={videoRef}
          src={item.videoUrl}
          poster={item.poster}
          muted={muted}
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <motion.img
          src={item.poster}
          alt={item.title}
          loading="lazy"
          animate={isPlaying ? { scale: [1, 1.13, 1.05], x: [0, -7, 6] } : { scale: 1, x: 0 }}
          transition={isPlaying ? { duration: 6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#141111] via-[#141111]/12 to-[#141111]/45" />

      {/* Top controls */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-20">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#C49B56] text-[#211D1D] px-2.5 py-1 text-[10px] font-display font-extrabold uppercase tracking-wider shadow">
          <Film className="w-3 h-3" />
          <span>{item.duration}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMuted((m) => !m);
            }}
            aria-label={muted ? 'Unmute reel' : 'Mute reel'}
            className="w-7 h-7 rounded-full bg-[#141111]/65 text-white flex items-center justify-center hover:bg-[#8A1E2D] transition-colors"
          >
            {muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
          </button>
          <button
            type="button"
            onClick={() => onOpenLightbox(item)}
            aria-label="Open fullscreen"
            className="w-7 h-7 rounded-full bg-[#141111]/65 text-white flex items-center justify-center hover:bg-[#F7F2EC] hover:text-[#211D1D] transition-colors"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Play / Pause hit surface */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
        className="absolute inset-0 z-10 flex items-center justify-center focus:outline-none"
      >
        <span
          className={`w-12 h-12 rounded-full bg-[#F7F2EC]/95 text-[#211D1D] flex items-center justify-center shadow-2xl transition-all duration-300 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100 scale-90' : 'opacity-100 group-hover:scale-110'
          }`}
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
        </span>
      </button>

      {/* Bottom Caption + Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-3.5 space-y-1.5 z-20 pointer-events-none">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-widest">
          <span className="text-[#C49B56]">{item.metric}</span>
          {isPlaying && (
            <span className="inline-flex items-center gap-1 text-[#25D366]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
              Live
            </span>
          )}
        </div>
        <h4 className="display-tight text-lg text-[#F7F2EC] leading-none">{item.title}</h4>
        <p className="text-[11px] text-[#F7F2EC]/75 line-clamp-1">{item.subtitle}</p>
        <div className="w-full h-[2.5px] bg-[#F7F2EC]/20 rounded-full overflow-hidden">
          <div style={{ width: `${progress}%` }} className="h-full bg-[#C49B56]" />
        </div>
      </div>
    </motion.div>
  );
}

function ImageShowcaseCard({ item, onOpenLightbox }) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.36, ease: MOTION_PRESETS.easeEditorial }}
      whileHover={{ y: -5 }}
      onClick={() => onOpenLightbox(item)}
      className="group relative aspect-[9/13] rounded-[22px] overflow-hidden bg-[#211D1D] border border-[#F7F2EC]/16 shadow-xl text-left focus:outline-none"
    >
      <img
        src={item.poster}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141111]/95 via-[#141111]/15 to-transparent" />

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F2EC] text-[#211D1D] px-2.5 py-1 text-[10px] font-display font-extrabold uppercase tracking-wider shadow">
          <ImageIcon className="w-3 h-3 text-[#8A1E2D]" />
          <span>{item.duration}</span>
        </span>
        <span className="w-7 h-7 rounded-full bg-[#141111]/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="w-3 h-3" />
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-3.5 space-y-1">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C49B56]">
          {item.metric}
        </span>
        <h4 className="display-tight text-lg text-[#F7F2EC] leading-none">{item.title}</h4>
        <p className="text-[11px] text-[#F7F2EC]/75 line-clamp-1">{item.subtitle}</p>
      </div>
    </motion.button>
  );
}

export function WhatWeDoDialSection({ services = [] }) {
  const { openInquiry, playCue } = useUi();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mediaFilter, setMediaFilter] = useState('all'); // 'all' | 'reel' | 'image'
  const [playingId, setPlayingId] = useState('reel-kaveri');
  const [lightboxItem, setLightboxItem] = useState(null);

  const activeService = services[activeIndex] || services[0];

  const filteredMedia = SHOWCASE_MEDIA.filter((m) =>
    mediaFilter === 'all' ? true : m.type === mediaFilter
  );

  // Prioritize active discipline items at top of the full 12-item wall
  const orderedMedia = [...filteredMedia].sort((a, b) => {
    const aMatch = a.categoryIndex === activeIndex ? 0 : 1;
    const bMatch = b.categoryIndex === activeIndex ? 0 : 1;
    return aMatch - bMatch;
  });

  const handleTab = (idx) => {
    setActiveIndex(idx);
    playCue(500 + idx * 55);
  };

  const navigateLightbox = (dir) => {
    if (!lightboxItem) return;
    const idx = orderedMedia.findIndex((i) => i.id === lightboxItem.id);
    const nextIdx = (idx + dir + orderedMedia.length) % orderedMedia.length;
    setLightboxItem(orderedMedia[nextIdx]);
  };

  if (!services.length) return null;

  return (
    <section className="relative z-10 bg-[#8A1E2D] text-[#F7F2EC] py-24 sm:py-32 px-5 sm:px-8 lg:px-14 overflow-hidden">
      <div className="relative z-10 max-w-[1600px] mx-auto space-y-11">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-4">
            <SectionEyebrow label="What We Do" tone="maroon" />
            <h2 className="display-tight text-[clamp(2.6rem,5.8vw,5.2rem)] leading-[0.9] text-[#F7F2EC]">
              Four things we&apos;re
              <br />
              <span className="text-[#C49B56]">very good at.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4 lg:justify-self-end lg:max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-1.5"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C49B56]">
                  {activeService.indexLabel} / 0{services.length} · {activeService.turnaround}
                </p>
                <p className="text-base sm:text-lg text-[#F7F2EC]/90 leading-relaxed">
                  {activeService.fullDesc}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap gap-3">
              <PillButton variant="white" size="md" onClick={() => openInquiry(activeService.title)}>
                Book {activeService.title}
              </PillButton>
              <PillButton variant="outlineLight" size="md" to="/work">
                Full Portfolio
              </PillButton>
            </div>
          </div>
        </div>

        {/* Discipline Tabs + Reels/Images Filter */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-[#F7F2EC]/20">
          <div className="flex flex-wrap gap-2">
            {services.map((svc, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => handleTab(idx)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider transition-colors ${
                    active ? 'text-[#211D1D]' : 'text-[#F7F2EC]/88 border border-[#F7F2EC]/28 hover:border-[#F7F2EC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="whatwedo-active-pill"
                      transition={MOTION_PRESETS.springSnappy}
                      className="absolute inset-0 rounded-full bg-[#C49B56] shadow-md z-0"
                    />
                  )}
                  <span className="relative z-10">
                    {svc.indexLabel} · {svc.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-[#681420] p-1 border border-[#F7F2EC]/18 self-start">
            {[
              { id: 'all', label: `All (${SHOWCASE_MEDIA.length})` },
              { id: 'reel', label: 'Reels (6)', icon: Film },
              { id: 'image', label: 'Images (6)', icon: ImageIcon },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = mediaFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMediaFilter(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-display font-bold uppercase tracking-wider transition-colors ${
                    active ? 'text-[#211D1D]' : 'text-[#F7F2EC]/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="media-filter-pill"
                      transition={MOTION_PRESETS.springSnappy}
                      className="absolute inset-0 rounded-full bg-[#F7F2EC] z-0 shadow-sm"
                    />
                  )}
                  {Icon && <Icon className="w-3.5 h-3.5 relative z-10" />}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FULL 12-ITEM Multi-Row Video Reels & Images Wall (no truncation!) */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {orderedMedia.map((item) =>
              item.type === 'reel' ? (
                <ReelCard
                  key={item.id}
                  item={item}
                  isPlaying={playingId === item.id}
                  onTogglePlay={() => setPlayingId((prev) => (prev === item.id ? null : item.id))}
                  onOpenLightbox={(selected) => setLightboxItem(selected)}
                />
              ) : (
                <ImageShowcaseCard
                  key={item.id}
                  item={item}
                  onOpenLightbox={(selected) => setLightboxItem(selected)}
                />
              )
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Media Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[180] bg-[#141111]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#211D1D] rounded-[28px] overflow-hidden border border-[#C49B56]/40 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close viewer"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#141111]/75 text-white flex items-center justify-center hover:bg-[#8A1E2D] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black max-h-[65vh] flex items-center justify-center overflow-hidden">
                {lightboxItem.videoUrl ? (
                  <video src={lightboxItem.videoUrl} poster={lightboxItem.poster} controls autoPlay className="w-full max-h-[65vh] object-contain" />
                ) : (
                  <img src={lightboxItem.poster} alt={lightboxItem.title} className="w-full max-h-[65vh] object-contain" />
                )}

                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous item"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141111]/70 text-white flex items-center justify-center hover:bg-[#C49B56] hover:text-[#211D1D] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next item"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141111]/70 text-white flex items-center justify-center hover:bg-[#C49B56] hover:text-[#211D1D] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#C49B56]">
                    {lightboxItem.tag} · {lightboxItem.metric}
                  </span>
                  <h3 className="display-tight text-2xl sm:text-3xl text-[#F7F2EC] mt-1">{lightboxItem.title}</h3>
                  <p className="text-sm text-[#F7F2EC]/75">{lightboxItem.subtitle}</p>
                </div>
                <PillButton variant="gold" size="sm" onClick={() => { setLightboxItem(null); openInquiry(activeService.title); }}>
                  Request Similar
                </PillButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
