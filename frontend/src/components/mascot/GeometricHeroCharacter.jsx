/**
 * @fileoverview Interactive Geometric Hero Character with smooth cursor-driven
 * 3D parallax head tilt, gaze shift, live geometric grid accents, and seamless edge blending.
 */

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export function GeometricHeroCharacter({ onTimecodeChange, compact = false }) {
  const [cursorRatio, setCursorRatio] = useState(0.5);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothX = useSpring(normX, { stiffness: 120, damping: 22, mass: 0.7 });
  const smoothY = useSpring(normY, { stiffness: 120, damping: 22, mass: 0.7 });

  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [6, -6]);
  const translateX = useTransform(smoothX, [-1, 1], compact ? [-10, 10] : [-22, 22]);
  const translateY = useTransform(smoothY, [-1, 1], compact ? [-6, 6] : [-10, 10]);

  const shapeShiftX = useTransform(smoothX, [-1, 1], [24, -24]);
  const shapeShiftY = useTransform(smoothY, [-1, 1], [14, -14]);

  useEffect(() => {
    const handlePointerMove = (event) => {
      const rx = (event.clientX / window.innerWidth) * 2 - 1;
      const ry = (event.clientY / window.innerHeight) * 2 - 1;
      normX.set(rx);
      normY.set(ry);
      setCursorRatio(Math.max(0, Math.min(1, event.clientX / window.innerWidth)));
    };

    const handleLeave = () => {
      normX.set(0);
      normY.set(0);
      setCursorRatio(0.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [normX, normY]);

  useEffect(() => {
    if (!onTimecodeChange) return;
    const totalFrames = Math.round(cursorRatio * 47);
    const secs = String(Math.floor(totalFrames / 24)).padStart(2, '0');
    const frames = String(totalFrames % 24).padStart(2, '0');
    onTimecodeChange(`00 : 14 : ${secs} : ${frames}`);
  }, [cursorRatio, onTimecodeChange]);

  return (
    <div
      className="relative w-full h-full flex items-end justify-center pointer-events-none select-none overflow-hidden"
      style={{ perspective: 1400 }}
    >
      {/* Crisp Geometric Graphic Design Orbit Accents */}
      <motion.div
        style={{ x: shapeShiftX, y: shapeShiftY }}
        className="absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className={`rounded-full border-[1.5px] border-[#8A1E2D]/18 relative flex items-center justify-center ${
            compact
              ? 'w-[270px] h-[270px] sm:w-[370px] sm:h-[370px]'
              : 'w-[480px] h-[480px] xl:w-[580px] xl:h-[580px]'
          }`}
        >
          <div className="w-[82%] h-[82%] rounded-full border border-dashed border-[#C49B56]/50" />
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 bg-[#C49B56]" />
          <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#8A1E2D]" />
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#8A1E2D]" />
        </div>

        {/* Floating crisp Swiss triangles / geometric sparks */}
        <motion.svg
          animate={{ rotate: [0, 8, 0], y: [0, -10, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 60 60"
          className={`absolute opacity-85 ${
            compact ? 'top-[8%] left-[8%] w-8 h-8 sm:w-10 sm:h-10' : 'top-[22%] left-[21%] w-12 h-12'
          }`}
        >
          <polygon points="30,6 54,48 6,48" fill="none" stroke="#8A1E2D" strokeWidth="3" />
          <circle cx="30" cy="34" r="5" fill="#C49B56" />
        </motion.svg>

        <motion.svg
          animate={{ rotate: [0, -12, 0], y: [0, 12, 0] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 60 60"
          className={`absolute opacity-85 ${
            compact ? 'top-[14%] right-[8%] w-7 h-7 sm:w-9 sm:h-9' : 'top-[26%] right-[20%] w-11 h-11'
          }`}
        >
          <rect x="14" y="14" width="32" height="32" transform="rotate(45 30 30)" fill="#C49B56" />
          <rect x="23" y="23" width="14" height="14" transform="rotate(45 30 30)" fill="#F6F1EB" />
        </motion.svg>
      </motion.div>

      {/* Main Geometric Character Portrait — seamlessly masked into #F6F1EB */}
      <motion.div
        style={{
          rotateY,
          rotateX,
          x: translateX,
          y: translateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ scale: 0.94, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 flex items-end justify-center ${
          compact ? 'w-[96%] max-w-[460px]' : 'w-[86%] max-w-[1140px]'
        }`}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full"
        >
          <img
            src="/assets/mascot/hero-mascot.jpg"
            alt="Narad Studio geometric creative mascot wearing studio headphones and glasses"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 92% at 50% 56%, #000 58%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 68% 92% at 50% 56%, #000 58%, transparent 100%)',
            }}
            className={`w-full h-auto object-contain object-bottom ${
              compact ? 'max-h-[42vh] sm:max-h-[46vh]' : 'max-h-[82vh]'
            }`}
            draggable="false"
            loading="eager"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
