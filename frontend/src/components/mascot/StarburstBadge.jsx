/**
 * @fileoverview 24-point scalloped starburst seal sticker matching FuzzPro's exact footer badges.
 * Strictly obeys Narad Studio contrast rules (Charcoal text on Studio Gold; White on Maroon).
 */

import React from 'react';

export function StarburstBadge({
  text = 'HEADS WILL TURN.',
  fill = '#C49B56',
  textColor = '#211D1D',
  size = 116,
  rotate = -12,
  className = '',
}) {
  const points = [];
  const totalPoints = 48; // 24 outer spikes + 24 inner valleys
  const outer = 50;
  const inner = 40;
  for (let i = 0; i < totalPoints; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI * 2 * i) / totalPoints - Math.PI / 2;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <div
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
      className={`relative inline-flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
        <polygon points={points.join(' ')} fill={fill} />
      </svg>
      <span
        style={{ color: textColor }}
        className="absolute inset-4 flex items-center justify-center text-center font-display font-black uppercase leading-[0.9] text-[10px] sm:text-[11px] tracking-tight"
      >
        {text}
      </span>
    </div>
  );
}
