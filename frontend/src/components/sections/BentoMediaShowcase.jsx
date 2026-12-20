/**
 * @fileoverview Reusable "Craft across every medium." Bento Video & Image Showcase!
 * Directly modeled on the user's attached reference screenshot:
 * - Sleek dark container (`#141111` / `#0E1110`) with crisp bold white headline
 * - Asymmetric 4-column Bento grid:
 *     - Big Left Hero Card (`md:col-span-2 md:row-span-2`)
 *     - 4 crisp stacked Video / Image cards on the right (2x2 grid!)
 * - Top-left translucent pill badge (`Narad Studio`), smooth hover zoom, subtle gradient scrim,
 *   optional video play indicator, and full-screen interactive Lightbox preview modal!
 */

import React, { useState } from 'react';
import { Play, X, ChevronLeft, ChevronRight, ArrowUpRight, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PillButton } from '../ui/Primitives';
import { useUi } from '../../context/UiContext';

export const DEFAULT_BENTO_ITEMS = [
  {
    id: 'bento-brand',
    title: 'Brand Identity',
    client: 'Kaveri Roasters',
    badge: 'Narad Studio',
    type: 'image',
    imageUrl: '/assets/work/work-kaveri.jpg',
    videoUrl: null,
    description: 'Complete visual identity, matte maroon cylindrical tins, embossed gold crests, and launch art direction.',
    featured: true,
  },
  {
    id: 'bento-social',
    title: 'Social Campaign',
    client: 'Dhwani Sound',
    badge: 'Narad Studio',
    type: 'image',
    imageUrl: '/assets/work/work-dhwani.jpg',
    videoUrl: null,
    description: 'Bauhaus-inspired soundwave festival campaign spanning Instagram grids, vinyl sleeves, and stage backdrops.',
  },
  {
    id: 'bento-reel',
    title: 'Reel & Short Video',
    client: 'Saffron Pictures',
    badge: 'Narad Studio',
    type: 'video',
    duration: '00:32',
    imageUrl: '/assets/work/work-saffron-reel.jpg',
    videoUrl: null,
    description: 'High-retention vertical reels with prism gold kinetic titles, tight rhythm cuts, and custom sound design.',
  },
  {
    id: 'bento-packaging',
    title: 'Packaging & Print',
    client: 'Zora Atelier',
    badge: 'Narad Studio',
    type: 'image',
    imageUrl: '/assets/work/work-zora.jpg',
    videoUrl: null,
    description: 'Tactile unbleached totes, woven maroon hangtags, and Swiss editorial lookbooks for seasonal drops.',
  },
  {
    id: 'bento-adfilm',
    title: 'Ad Film',
    client: 'Velox Mobility',
    badge: 'Narad Studio',
    type: 'video',
    duration: '00:45',
    imageUrl: '/assets/work/work-velox.jpg',
    videoUrl: null,
    description: 'Cinema-paced product launch cut engineered for paid-social hooks and showroom LED walls.',
  },
];

export function BentoMediaShowcase({
  heading = 'Craft across every medium.',
  subheading = 'Brand systems, campaigns, packaging, reels, and launch films — crafted under one roof.',
  items = DEFAULT_BENTO_ITEMS,
}) {
  const { openInquiry } = useUi();
  const [lightboxItem, setLightboxItem] = useState(null);

  const hero = items[0];
  const rest = items.slice(1, 5);

  const navigate = (dir) => {
    if (!lightboxItem) return;
    const idx = items.findIndex((i) => i.id === lightboxItem.id);
    setLightboxItem(items[(idx + dir + items.length) % items.length]);
  };

  return (
    <section className="relative z-10 bg-[#141111] text-[#F7F2EC] py-20 sm:py-28 px-5 sm:px-8 lg:px-14">
      <div className="max-w-[1440px] mx-auto space-y-10">
        {/* Heading matching attached screenshot */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#F7F2EC] tracking-[-0.03em]">
              {heading}
            </h2>
            {subheading && (
              <p className="text-sm sm:text-base text-[#F7F2EC]/65 max-w-xl">{subheading}</p>
            )}
          </div>
          <PillButton variant="outlineLight" size="sm" to="/work">
            View Full Archive
          </PillButton>
        </div>

        {/* Asymmetrical 4-Col Bento Grid (Exact Screenshot Composition!) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-5">
          {/* Big Left Featured Card (2x2) */}
          {hero && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              onClick={() => setLightboxItem(hero)}
              className="group relative md:col-span-2 md:row-span-2 min-h-[340px] md:min-h-[540px] rounded-[22px] overflow-hidden bg-[#211D1D] text-left focus:outline-none border border-[#F7F2EC]/10"
            >
              <img
                src={hero.imageUrl}
                alt={hero.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0B]/92 via-[#0D0B0B]/18 to-[#0D0B0B]/25" />

              {/* Top-left translucent pill badge */}
              <span className="absolute top-4 left-4 rounded-full bg-[#211D1D]/70 backdrop-blur-md text-[#F7F2EC] px-3.5 py-1 text-[11px] font-display font-semibold border border-[#F7F2EC]/15">
                {hero.badge}
              </span>

              <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F7F2EC]/90 text-[#211D1D] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>

              <div className="absolute bottom-6 left-6 right-6 space-y-1">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F7F2EC] leading-tight">
                  {hero.title}
                </h3>
                <p className="text-sm text-[#F7F2EC]/75">{hero.client}</p>
              </div>
            </motion.button>
          )}

          {/* 4 Right-Side Cards (2x2 Stack) */}
          {rest.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.06 * (idx + 1) }}
              onClick={() => setLightboxItem(item)}
              className="group relative min-h-[240px] md:min-h-[260px] rounded-[22px] overflow-hidden bg-[#211D1D] text-left focus:outline-none border border-[#F7F2EC]/10"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0B]/92 via-[#0D0B0B]/28 to-[#0D0B0B]/22" />

              {/* Top-left pill badge */}
              <span className="absolute top-3.5 left-3.5 rounded-full bg-[#211D1D]/72 backdrop-blur-md text-[#F7F2EC] px-3 py-1 text-[10px] font-display font-semibold border border-[#F7F2EC]/15">
                {item.badge}
              </span>

              {/* Video Play Badge */}
              {item.type === 'video' && (
                <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#C49B56] text-[#211D1D] px-2.5 py-1 text-[10px] font-display font-extrabold uppercase tracking-wider shadow">
                  <Play className="w-3 h-3 fill-current" />
                  <span>{item.duration}</span>
                </span>
              )}

              <div className="absolute bottom-5 left-5 right-5 space-y-0.5">
                <h3 className="font-display font-bold text-xl sm:text-[22px] text-[#F7F2EC] leading-snug group-hover:text-[#C49B56] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#F7F2EC]/72">{item.client}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Fullscreen Video & Image Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[180] bg-[#0B0909]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[26px] bg-[#211D1D] overflow-hidden border border-[#C49B56]/40 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close viewer"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#141111]/80 text-white flex items-center justify-center hover:bg-[#8A1E2D] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black max-h-[62vh] flex items-center justify-center overflow-hidden">
                {lightboxItem.videoUrl ? (
                  <video src={lightboxItem.videoUrl} poster={lightboxItem.imageUrl} controls autoPlay className="w-full max-h-[62vh] object-contain" />
                ) : (
                  <img src={lightboxItem.imageUrl} alt={lightboxItem.title} className="w-full max-h-[62vh] object-contain" />
                )}

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Previous"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141111]/75 text-white flex items-center justify-center hover:bg-[#C49B56] hover:text-[#211D1D] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  aria-label="Next"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141111]/75 text-white flex items-center justify-center hover:bg-[#C49B56] hover:text-[#211D1D] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C49B56]">
                    {lightboxItem.type === 'video' && <Film className="w-3.5 h-3.5" />}
                    <span>{lightboxItem.client}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#F7F2EC]">{lightboxItem.title}</h3>
                  <p className="text-sm text-[#F7F2EC]/75">{lightboxItem.description}</p>
                </div>
                <PillButton
                  variant="gold"
                  size="sm"
                  onClick={() => {
                    setLightboxItem(null);
                    openInquiry(lightboxItem.title);
                  }}
                >
                  Start Similar
                </PillButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
