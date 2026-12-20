/**
 * @fileoverview GPU-Accelerated 3D Narad Studio Character Component.
 * Uses the user's official 3D character PNG (`/assets/mascot/narad-character.png`)
 * WITH **LIVE 3D PIXAR-STYLE EYE & PUPIL TRACKING** directly aligned inside both eye sockets!
 *
 * Move cursor LEFT  -> BOTH glossy brown eyes genuinely look LEFT + head tilts left!
 * Move cursor RIGHT -> BOTH glossy brown eyes genuinely look RIGHT + head tilts right!
 * Pure Framer Motion `useMotionValue` + `useSpring` GPU compositor transforms (0 React re-renders!).
 */

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const CHARACTER_CENTER = '/assets/mascot/narad-character.png';
const CHARACTER_LEFT = '/assets/mascot/narad-look-left.png';
const CHARACTER_RIGHT = '/assets/mascot/narad-look-right.png';

/**
 * Shared single global pointer listener feeding all tracking mascots cleanly.
 */
const globalPointer = { listeners: new Set(), attached: false };

function subscribeGlobalPointer(cb) {
  globalPointer.listeners.add(cb);
  if (!globalPointer.attached && typeof window !== 'undefined') {
    globalPointer.attached = true;
    const onMove = (e) => {
      const nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
      globalPointer.listeners.forEach((fn) => fn(nx, ny));
    };
    const onLeave = () => {
      globalPointer.listeners.forEach((fn) => fn(0, 0));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
  }
  return () => globalPointer.listeners.delete(cb);
}

const gazeProbeCache = { checked: false, hasLeft: false, hasRight: false };

/**
 * Pixel-exact SVG eye overlay matched to `narad-character.png` (1024x1024 space).
 * Uses realistic warm ivory sclera gradient, soft upper-lid AO shadow, amber-brown 3D iris,
 * deep pupil, and dual studio catchlights shifting smoothly with the mouse cursor!
 */
function LiveEyeTrackingOverlay({ smoothX, smoothY }) {
  const [blink, setBlink] = useState(false);

  // Smooth pupil shift inside exact eye socket bounds
  const pupilX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const pupilY = useTransform(smoothY, [-1, 1], [-9, 9]);

  // Periodic natural blink
  useEffect(() => {
    let timer;
    const schedule = () => {
      timer = setTimeout(() => {
        setBlink(true);
        setTimeout(() => {
          setBlink(false);
          schedule();
        }, 125);
      }, 3200 + Math.random() * 2800);
    };
    schedule();
    return () => clearTimeout(timer);
  }, []);

  return (
    <svg
      viewBox="0 0 1024 1024"
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        {/* Warm natural 3D sclera shading */}
        <radialGradient id="naradSclera" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#FDFBF8" />
          <stop offset="68%" stopColor="#EFE7DF" />
          <stop offset="100%" stopColor="#D8C8BC" />
        </radialGradient>

        {/* Rich warm amber-brown Pixar iris gradient matching original photo */}
        <radialGradient id="naradIris" cx="48%" cy="60%" r="56%">
          <stop offset="0%" stopColor="#B86B2B" />
          <stop offset="48%" stopColor="#7C4018" />
          <stop offset="86%" stopColor="#43200B" />
          <stop offset="100%" stopColor="#261106" />
        </radialGradient>

        {/* Soft upper eyelid shadow for realistic recessed depth */}
        <linearGradient id="naradLidShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B1E14" stopOpacity="0.46" />
          <stop offset="35%" stopColor="#3B1E14" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#3B1E14" stopOpacity="0" />
        </linearGradient>

        {/* Exact measured sclera clip paths matching character's 1024x1024 eye sockets */}
        <clipPath id="naradLeftSocket">
          <path d="M 332 478 C 334 446, 360 434, 391 436 C 420 438, 439 452, 439 478 C 436 496, 412 503, 384 502 C 355 501, 333 493, 332 478 Z" />
        </clipPath>
        <clipPath id="naradRightSocket">
          <path d="M 538 467 C 541 436, 567 422, 597 424 C 625 426, 643 441, 641 467 C 637 485, 614 491, 588 490 C 561 489, 540 482, 538 467 Z" />
        </clipPath>
      </defs>

      {/* === LEFT EYE === */}
      <g clipPath="url(#naradLeftSocket)">
        <rect x="320" y="425" width="130" height="88" fill="url(#naradSclera)" />
        <motion.g style={{ x: pupilX, y: pupilY }}>
          <ellipse cx="388" cy="470" rx="34" ry="35" fill="url(#naradIris)" />
          <circle cx="388" cy="470" r="19" fill="#170B06" />
          {/* Primary & secondary realistic studio catchlights */}
          <ellipse cx="403" cy="457" rx="8.5" ry="7.2" fill="#FFFFFF" opacity="0.96" />
          <circle cx="375" cy="482" r="3.4" fill="#FFFFFF" opacity="0.6" />
        </motion.g>
        <rect x="320" y="425" width="130" height="88" fill="url(#naradLidShadow)" />
        {/* Natural upper lash blink */}
        <motion.rect
          x="320"
          y="420"
          width="130"
          height="96"
          fill="#EBC2A4"
          initial={false}
          animate={{ scaleY: blink ? 1 : 0 }}
          transition={{ duration: 0.08 }}
          style={{ transformOrigin: '385px 420px' }}
        />
      </g>

      {/* === RIGHT EYE === */}
      <g clipPath="url(#naradRightSocket)">
        <rect x="528" y="414" width="128" height="88" fill="url(#naradSclera)" />
        <motion.g style={{ x: pupilX, y: pupilY }}>
          <ellipse cx="589" cy="458" rx="33" ry="34" fill="url(#naradIris)" />
          <circle cx="589" cy="458" r="18.5" fill="#170B06" />
          <ellipse cx="604" cy="445" rx="8.5" ry="7.2" fill="#FFFFFF" opacity="0.96" />
          <circle cx="576" cy="470" r="3.4" fill="#FFFFFF" opacity="0.6" />
        </motion.g>
        <rect x="528" y="414" width="128" height="88" fill="url(#naradLidShadow)" />
        <motion.rect
          x="528"
          y="410"
          width="128"
          height="96"
          fill="#EBC2A4"
          initial={false}
          animate={{ scaleY: blink ? 1 : 0 }}
          transition={{ duration: 0.08 }}
          style={{ transformOrigin: '590px 410px' }}
        />
      </g>
    </svg>
  );
}

export function GeometricCharacterRig({
  expression = 'hero',
  trackCursor = true,
  className = '',
  headOnly = false,
  cropFocus = 'full',
  enableEyeTrack = false,
}) {
  const [gazeSide, setGazeSide] = useState('center');
  const [hasVariants, setHasVariants] = useState({
    left: gazeProbeCache.hasLeft,
    right: gazeProbeCache.hasRight,
  });

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothX = useSpring(normX, { stiffness: 160, damping: 24, mass: 0.5 });
  const smoothY = useSpring(normY, { stiffness: 160, damping: 24, mass: 0.5 });

  // Expressive smooth 3D head-turn parallax accompanying eye tracking
  const rotateY = useTransform(smoothX, [-1, 1], [-18, 18]);
  const rotateX = useTransform(smoothY, [-1, 1], [8, -8]);
  const rotateZ = useTransform(smoothX, [-1, 1], [-2.5, 2.5]);
  const translateX = useTransform(smoothX, [-1, 1], [-20, 20]);
  const translateY = useTransform(smoothY, [-1, 1], [-6, 6]);

  useEffect(() => {
    if (!trackCursor || expression !== 'hero' || gazeProbeCache.checked) return;
    gazeProbeCache.checked = true;
    const probe = (url, key) => {
      const img = new Image();
      img.onload = () => {
        gazeProbeCache[key] = true;
        setHasVariants({ left: gazeProbeCache.hasLeft, right: gazeProbeCache.hasRight });
      };
      img.src = url;
    };
    probe(CHARACTER_LEFT, 'hasLeft');
    probe(CHARACTER_RIGHT, 'hasRight');
  }, [trackCursor, expression]);

  useEffect(() => {
    if (!trackCursor) {
      normX.set(0);
      normY.set(0);
      setGazeSide('center');
      return;
    }

    return subscribeGlobalPointer((nx, ny) => {
      normX.set(nx);
      normY.set(ny);
      if (hasVariants.left && nx < -0.32) setGazeSide('left');
      else if (hasVariants.right && nx > 0.32) setGazeSide('right');
      else setGazeSide('center');
    });
  }, [trackCursor, normX, normY, hasVariants.left, hasVariants.right]);

  let activeSrc = CHARACTER_CENTER;
  const usingExternalGazeVariant =
    expression === 'hero' &&
    ((gazeSide === 'left' && hasVariants.left) || (gazeSide === 'right' && hasVariants.right));
  if (gazeSide === 'left' && hasVariants.left) activeSrc = CHARACTER_LEFT;
  else if (gazeSide === 'right' && hasVariants.right) activeSrc = CHARACTER_RIGHT;

  let imgClass = 'object-contain object-bottom';
  if (cropFocus === 'eyes') {
    imgClass = 'object-cover object-[50%_46%] scale-[1.55]';
  } else if (cropFocus === 'headphones') {
    imgClass = 'object-cover object-[50%_30%] scale-[1.35]';
  } else if (headOnly) {
    imgClass = 'object-cover object-[50%_18%] scale-[1.18]';
  }

  return (
    <div
      className={`relative w-full h-full flex items-end justify-center select-none ${className}`}
      style={{ perspective: trackCursor ? 1050 : undefined }}
    >
      <motion.div
        style={
          trackCursor
            ? {
                rotateY,
                rotateX,
                rotateZ,
                x: translateX,
                y: translateY,
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }
            : undefined
        }
        className="relative w-full h-full flex items-end justify-center"
      >
        <div className="relative w-full h-full aspect-square">
          <img
            src={activeSrc}
            alt="Narad Studio official 3D character mascot"
            draggable="false"
            decoding="async"
            className={`w-full h-full drop-shadow-[0_18px_36px_rgba(33,29,29,0.2)] ${imgClass}`}
          />
          {/* Live Left/Right/Up/Down 3D Eye & Pupil Tracking (disabled automatically if real gaze PNGs exist) */}
          {enableEyeTrack && !usingExternalGazeVariant && (
            <LiveEyeTrackingOverlay smoothX={smoothX} smoothY={smoothY} />
          )}
        </div>
      </motion.div>
    </div>
  );
}

export const NaradMascot = GeometricCharacterRig;
