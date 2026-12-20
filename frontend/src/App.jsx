/**
 * @fileoverview Root application shell integrating:
 * - React Router routes for all 7 clean pages (Home, Studio, Growth, AI, Work, About, Careers) + Case Study view
 * - 3D Perspective Drawer stage tilt ONLY when drawerOpen=true (NO lingering inline transform
 *   when closed, so `position: sticky` inside Hero, Selected Work, and How It Works works 100% natively!)
 * - Viewport-pinned fixed chrome outside any transformed wrapper
 */

import React, { useState, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { UiProvider, useUi } from './context/UiContext';
import { Header, FloatingMenuBtn } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { PerspectiveDrawer } from './components/layout/PerspectiveDrawer';
import { CharacterPreloader } from './components/layout/CharacterPreloader';
import { WhatsAppFloat } from './components/layout/WhatsAppFloat';
import { CustomCursor } from './components/layout/CustomCursor';
import { InquiryModal } from './components/sections/InquiryModal';
import { HomePage } from './pages/HomePage';
import { StudioPage } from './pages/StudioPage';
import { GrowthPage } from './pages/GrowthPage';
import { AiPage } from './pages/AiPage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';

function AppStage() {
  const { drawerOpen } = useUi();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const handlePreloaderComplete = useCallback(() => setPreloaderDone(true), []);

  // IMPORTANT: Keep `transform: none` absent (pure class toggle) when drawer is closed
  // so Chromium keeps `position: sticky` rock-solid on Hero, Selected Work, & How It Works!
  const stageStyle = drawerOpen
    ? {
        transform: 'perspective(1800px) scale(0.86) rotateY(-14deg) translateX(34%)',
        borderRadius: '28px',
        opacity: 0.35,
      }
    : undefined;

  return (
    <>
      <CharacterPreloader onComplete={handlePreloaderComplete} />

      <div className="relative min-h-screen bg-[#141111]">
        <div
          style={stageStyle}
          className="relative min-h-screen bg-[#F7F2EC] origin-left shadow-2xl transition-[transform,border-radius,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <Header />

          <Routes>
            <Route path="/" element={<HomePage preloaderDone={preloaderDone} />} />
            <Route path="/studio" element={<StudioPage />} />
            <Route path="/growth" element={<GrowthPage />} />
            <Route path="/ai" element={<AiPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />
        </div>
      </div>

      {/* Viewport-pinned fixed overlays (outside any transform ancestor) */}
      <FloatingMenuBtn />
      <PerspectiveDrawer />
      <InquiryModal />
      <WhatsAppFloat />
      <CustomCursor />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <UiProvider>
        <AppStage />
      </UiProvider>
    </MotionConfig>
  );
}
