/**
 * @fileoverview Full-screen 3D Perspective Navigation Drawer mirroring FuzzPro's iconic
 * tilted stage reveal, featuring Narad Studio's exact 7 sitemap pages (normal names only).
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG, SITE_NAV_ITEMS, buildWhatsAppUrl } from '../../core/BrandConfig';
import { useUi } from '../../context/UiContext';
import { NaradLogo } from '../ui/NaradLogo';

export function PerspectiveDrawer() {
  const { drawerOpen, setDrawerOpen, openInquiry } = useUi();
  const location = useLocation();

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div
          key="perspective-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 h-[100dvh] w-screen z-[120] bg-[#141111]/95 backdrop-blur-sm text-[#F7F2EC] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          {/* Dim atmospheric mascot close-up backdrop (subtle right-side framing) */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
            <img
              src="/assets/mascot/narad-character.png"
              alt=""
              className="w-full h-full object-contain object-right-bottom opacity-[0.14] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141111] via-[#141111]/90 to-[#8A1E2D]/40" />
          </div>

          <div className="relative z-10 min-h-[100dvh] max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-6 sm:py-8 flex flex-col justify-between gap-8">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-[#2E2929] hover:bg-[#8A1E2D] border border-[#F7F2EC]/20 px-5 py-2.5 text-xs font-display font-bold uppercase tracking-[0.16em] text-[#F7F2EC] transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>

              <Link to="/" onClick={() => setDrawerOpen(false)} className="hidden sm:block">
                <NaradLogo variant="white" className="h-9 w-auto" />
              </Link>

              <button
                type="button"
                onClick={() => openInquiry('Brand Identity')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C49B56] hover:bg-[#D9B675] text-[#211D1D] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider transition-colors"
              >
                <span>Hire Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Center: Oversized Numbered Links */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2.5 text-xs font-display font-bold uppercase tracking-[0.2em] text-[#F7F2EC]/70 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#C49B56]" />
                  <span>Where to next?</span>
                </div>

                <nav className="flex flex-col" aria-label="Primary pages">
                  {SITE_NAV_ITEMS.map((item, idx) => {
                    const isActive =
                      item.path === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.path);
                    return (
                      <motion.div
                        key={item.path}
                        initial={{ x: -32, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.05 + idx * 0.045, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          to={item.path}
                          onClick={() => setDrawerOpen(false)}
                          className="group flex items-baseline gap-4 sm:gap-6 py-1.5 sm:py-2 border-b border-[#F7F2EC]/10"
                        >
                          <span className="font-display font-bold text-xs sm:text-sm text-[#C49B56] w-7 shrink-0">
                            {item.index}
                          </span>
                          <span
                            className={`display-tight text-4xl sm:text-5xl md:text-6xl transition-all duration-300 group-hover:translate-x-3 ${
                              isActive ? 'text-[#C49B56]' : 'text-[#F7F2EC] group-hover:text-[#8A1E2D]'
                            }`}
                          >
                            {item.label}
                          </span>
                          <ArrowUpRight className="ml-auto w-6 h-6 text-[#F7F2EC]/30 transition-all duration-300 group-hover:text-[#C49B56] group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* Right Column: Contact & Socials */}
              <div className="lg:col-span-4 space-y-8 lg:pl-8">
                <div>
                  <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#C49B56] mb-3">
                    Say Hello
                  </p>
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="block font-display font-bold text-xl text-[#F7F2EC] hover:text-[#C49B56] transition-colors"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-base text-[#F7F2EC]/75 hover:text-[#25D366] transition-colors"
                  >
                    WhatsApp: {BRAND_CONFIG.whatsappDisplay}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#C49B56] mb-3">
                    Follow
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {BRAND_CONFIG.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-[#F7F2EC]/20 px-4 py-1.5 text-xs font-display font-semibold uppercase tracking-wider text-[#F7F2EC]/85 hover:bg-[#8A1E2D] hover:border-[#8A1E2D] transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-xs text-[#F7F2EC]/50 flex flex-wrap justify-between gap-2 pt-2">
              <span>{BRAND_CONFIG.tagline}</span>
              <span>© 2026 Narad Studio</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
