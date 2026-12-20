/**
 * @fileoverview Always-Visible High-Contrast Dual Custom Cursor.
 * Uses CSS `mix-blend-mode: difference` with pure crisp `#FFFFFF` ring + dot so the cursor
 * ALWAYS maintains stark visibility across EVERY background:
 * - Cream / White -> crisp Black
 * - Charcoal / Black -> crisp White
 * - Narad Maroon -> bright high-contrast Cyan-Ice
 * - Studio Gold -> deep high-contrast Blue-Indigo
 * Zero chance of disappearing over any section color or image!
 */

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 300, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 300, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, select, [data-cursor="pointer"]')
      );
      setHovering(isInteractive);
    };

    const handleDown = () => setClicking(true);
    const handleUp = () => setClicking(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] mix-blend-difference"
      aria-hidden="true"
    >
      {/* Lagged outer ring — pure white under difference blend = ALWAYS high contrast */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: clicking ? 34 : hovering ? 60 : 42,
          height: clicking ? 34 : hovering ? 60 : 42,
          backgroundColor: hovering ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0)',
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 rounded-full border-2 border-white"
      />
      {/* Crisp center dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: clicking ? 1.5 : hovering ? 0.6 : 1 }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-white"
      />
    </div>
  );
}
