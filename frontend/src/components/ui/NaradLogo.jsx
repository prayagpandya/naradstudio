/**
 * @fileoverview Narad Studio Brand Logo Component adhering strictly to Brand Guidelines v1.0.
 * Renders crisp auto-trimmed, true-alpha transparent PNG exports of the exact interlocking
 * "NS" monogram + "NARAD STUDIO" wordmark on Cream, Maroon, and Charcoal surfaces.
 */

import React from 'react';

export function NaradLogo({ variant = 'maroon', className = 'h-9 w-auto' }) {
  const src =
    variant === 'white'
      ? '/assets/logo/narad-logo-white.png'
      : '/assets/logo/narad-logo-maroon.png';

  return (
    <img
      src={src}
      alt="Narad Studio"
      className={`select-none object-contain min-w-[120px] ${className}`}
      draggable="false"
    />
  );
}
