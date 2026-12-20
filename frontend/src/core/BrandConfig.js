/**
 * @fileoverview Centralized Brand Constants & Sitemap Configuration.
 * Single source of truth mirroring Narad Studio Brand Guidelines v1.0.
 */

export const BRAND_CONFIG = Object.freeze({
  name: 'Narad Studio',
  tagline: 'GRAPHIC DESIGN • VIDEO EDITING • BRAND IDENTITY',
  email: 'hello@naradstudio.com',
  website: 'www.naradstudio.com',
  whatsappRaw: '919409717999',
  whatsappDisplay: '+91 94097 17999',
  whatsappMessage: "Hi Narad Studio! I'd love to discuss a branding, graphic design, or video editing project.",
  location: 'India · Working Worldwide',
  colors: {
    maroon: '#8A1E2D',
    maroonDark: '#681420',
    charcoal: '#211D1D',
    gold: '#C49B56',
    cream: '#F7F2EC',
  },
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/naradstudio' },
    { label: 'Behance', href: 'https://behance.net/naradstudio' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/naradstudio' },
    { label: 'YouTube', href: 'https://youtube.com/@naradstudio' },
  ],
});

/**
 * Exact sitemap requested by the client — clean normal page names only.
 */
export const SITE_NAV_ITEMS = Object.freeze([
  { index: '01', label: 'Home', path: '/' },
  { index: '02', label: 'Studio', path: '/studio' },
  { index: '03', label: 'Growth', path: '/growth' },
  { index: '04', label: 'AI', path: '/ai' },
  { index: '05', label: 'Work', path: '/work' },
  { index: '06', label: 'About', path: '/about' },
  { index: '07', label: 'Careers', path: '/careers' },
]);

/**
 * Shared Framer Motion choreography presets matching FuzzPro spring & ease feel.
 */
export const MOTION_PRESETS = Object.freeze({
  easeEditorial: [0.22, 1, 0.36, 1],
  springSnappy: { type: 'spring', stiffness: 360, damping: 32, mass: 0.9 },
  springGentle: { type: 'spring', stiffness: 180, damping: 26, mass: 1 },
  viewportOnce: { once: true, amount: 0.18 },
});

/**
 * Helper building a pre-filled WhatsApp click-to-chat URL.
 * @param {string} [customText]
 */
export function buildWhatsAppUrl(customText = BRAND_CONFIG.whatsappMessage) {
  return `https://wa.me/${BRAND_CONFIG.whatsappRaw}?text=${encodeURIComponent(customText)}`;
}
