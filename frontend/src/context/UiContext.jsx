/**
 * @fileoverview Centralized UI Context managing the 3D Perspective Menu Drawer,
 * the global "Let's Talk" Project Inquiry Modal, and optional subtle Web Audio click feedback.
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const UiContext = createContext(null);

/**
 * Lightweight Web Audio synthesizer for subtle optional studio click cues.
 */
class StudioAudioEngine {
  #ctx = null;

  playTick(freq = 520, duration = 0.04) {
    try {
      if (!this.#ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.#ctx = new AudioCtx();
      }
      const osc = this.#ctx.createOscillator();
      const gain = this.#ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.#ctx.currentTime);
      gain.gain.setValueAtTime(0.03, this.#ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.#ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.#ctx.destination);
      osc.start();
      osc.stop(this.#ctx.currentTime + duration);
    } catch {
      // Ignore audio errors on locked contexts
    }
  }
}

const audioEngine = new StudioAudioEngine();

export function UiProvider({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryPreset, setInquiryPreset] = useState('Brand Identity');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const location = useLocation();

  // Close overlays on route change and scroll cleanly to top
  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  // Lock body scroll when drawer or modal is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen || inquiryOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, inquiryOpen]);

  // Escape key closes drawer or modal
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setInquiryOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const playCue = useCallback(
    (freq = 540) => {
      if (soundEnabled) audioEngine.playTick(freq);
    },
    [soundEnabled]
  );

  const toggleDrawer = useCallback(() => {
    setDrawerOpen((prev) => {
      if (soundEnabled) audioEngine.playTick(prev ? 360 : 620, 0.055);
      return !prev;
    });
  }, [soundEnabled]);

  const openInquiry = useCallback(
    (service = 'Brand Identity') => {
      setInquiryPreset(service);
      setDrawerOpen(false);
      setInquiryOpen(true);
      if (soundEnabled) audioEngine.playTick(680, 0.06);
    },
    [soundEnabled]
  );

  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) audioEngine.playTick(740, 0.06);
      return next;
    });
  }, []);

  return (
    <UiContext.Provider
      value={{
        drawerOpen,
        setDrawerOpen,
        toggleDrawer,
        inquiryOpen,
        inquiryPreset,
        openInquiry,
        closeInquiry,
        soundEnabled,
        toggleSound,
        playCue,
      }}
    >
      {children}
    </UiContext.Provider>
  );
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
