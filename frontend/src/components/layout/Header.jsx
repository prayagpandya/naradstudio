/**
 * @fileoverview Header & Floating Menu Trigger mirroring FuzzPro's signature chrome.
 * `FloatingMenuBtn` is exported separately so App.jsx mounts it directly under the viewport
 * (never trapped inside the 3D-transformed page stage).
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NaradLogo } from '../ui/NaradLogo';
import { useUi } from '../../context/UiContext';
import { useScrolledPast } from '../../hooks/useStudioHooks';

export function Header() {
  const { toggleDrawer, openInquiry } = useUi();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isDarkHero = !isHome && !location.pathname.startsWith('/work/');
  const textTone = isDarkHero ? 'text-[#F7F2EC]' : 'text-[#211D1D]';
  const lineTone = isDarkHero ? 'bg-[#F7F2EC]' : 'bg-[#211D1D]';
  const ctaBorder = isDarkHero
    ? 'border-[#F7F2EC]/70 text-[#F7F2EC] hover:bg-[#F7F2EC] hover:text-[#211D1D]'
    : 'border-[#211D1D] text-[#211D1D] hover:bg-[#8A1E2D] hover:border-[#8A1E2D] hover:text-white';

  return (
    <header className="absolute top-0 left-0 right-0 z-40 px-5 sm:px-8 lg:px-12 h-[84px] flex items-center justify-between">
      {/* Left: = MENU */}
      <button
        type="button"
        onClick={toggleDrawer}
        aria-label="Open navigation menu"
        className={`group inline-flex items-center gap-3 h-11 pr-3 font-display font-bold text-xs tracking-[0.16em] uppercase transition-opacity hover:opacity-75 ${textTone}`}
      >
        <span className="flex flex-col gap-[5px] w-6">
          <span className={`block h-[2px] w-full rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${lineTone}`} />
          <span className={`block h-[2px] w-4 rounded-full transition-all duration-300 group-hover:w-full ${lineTone}`} />
        </span>
        <span className="hidden sm:inline">Menu</span>
      </button>

      {/* Center: True-Alpha NS Narad Studio Lockup */}
      <Link
        to="/"
        aria-label="Narad Studio Home"
        className="absolute left-1/2 -translate-x-1/2 flex items-center transition-transform duration-300 hover:scale-[1.03]"
      >
        <NaradLogo
          variant={isDarkHero ? 'white' : 'maroon'}
          className="h-7 sm:h-9 w-auto max-w-[165px]"
        />
      </Link>

      {/* Right: Pill Outline CTA */}
      <button
        type="button"
        onClick={() => openInquiry('Brand Identity')}
        className={`group inline-flex items-center gap-1.5 rounded-full border px-4 sm:px-5 py-2.5 font-display font-bold text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 ${ctaBorder}`}
      >
        <span className="hidden sm:inline">Let&apos;s Talk</span>
        <span className="sm:hidden">Talk</span>
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </header>
  );
}

/**
 * Fixed Floating Circular Menu Button on Scroll (FuzzPro Signature).
 */
export function FloatingMenuBtn() {
  const { toggleDrawer, drawerOpen } = useUi();
  const scrolled = useScrolledPast(100);

  return (
    <AnimatePresence>
      {scrolled && !drawerOpen && (
        <motion.button
          key="floating-menu"
          type="button"
          onClick={toggleDrawer}
          aria-label="Open navigation menu"
          initial={{ scale: 0.7, opacity: 0, y: -12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.7, opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          className="fixed top-5 left-5 sm:left-7 z-[105] w-12 h-12 rounded-full bg-white text-[#211D1D] border border-[#211D1D]/12 shadow-[0_10px_28px_rgba(33,29,29,0.2)] flex flex-col items-center justify-center gap-[5px] hover:bg-[#8A1E2D] hover:text-white hover:border-[#8A1E2D] transition-colors duration-200 group"
        >
          <span className="block h-[2px] w-4 rounded-full bg-current" />
          <span className="block h-[2px] w-4 rounded-full bg-current transition-transform group-hover:scale-x-75" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
