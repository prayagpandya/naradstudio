/**
 * @fileoverview Sticky right-side corner WhatsApp floating button using the authentic
 * WhatsApp logo SVG and linked to +91 94097 17999 with microservice click tracking.
 */

import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../../core/BrandConfig';
import { inquiryApi } from '../../services/StudioApiServices';

export function WhatsAppFloat() {
  const location = useLocation();

  const handleClick = () => {
    inquiryApi.trackWhatsappClick(location.pathname);
  };

  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={`Chat with Narad Studio on WhatsApp at ${BRAND_CONFIG.whatsappDisplay}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 280, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[110] flex items-center gap-3 focus-visible:outline-[#25D366]"
    >
      {/* Expanding desktop hover label */}
      <span className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-[#211D1D] text-[#F7F2EC] text-xs font-display font-bold tracking-wide shadow-xl border border-[#C49B56]/40 opacity-0 translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        Chat: {BRAND_CONFIG.whatsappDisplay}
      </span>

      {/* Authentic WhatsApp circular icon button */}
      <span className="relative flex items-center justify-center w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] shadow-[0_10px_28px_rgba(37,211,102,0.45)] ring-2 ring-white/80">
        <span className="whatsapp-pulse-ring absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true" />
        {/* Official WhatsApp glyph */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="relative w-8 h-8 fill-white"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.58-1.724a12.74 12.74 0 0 0 6.224 1.624h.006c7.064 0 12.794-5.73 12.794-12.8 0-3.42-1.33-6.634-3.748-9.05A12.716 12.716 0 0 0 16.004 3.2zm0 23.344h-.004a10.6 10.6 0 0 1-5.402-1.478l-.388-.23-4.016 1.052 1.072-3.914-.252-.402a10.585 10.585 0 0 1-1.624-5.646c0-5.858 4.766-10.624 10.628-10.624 2.838 0 5.506 1.106 7.512 3.114 2.006 2.008 3.11 4.678 3.108 7.516-.002 5.86-4.768 10.616-10.634 10.616zm5.826-7.96c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.506-.16-.718.16-.212.318-.824 1.038-1.01 1.25-.186.212-.372.24-.692.08-.318-.16-1.346-.496-2.564-1.582-.948-.846-1.588-1.89-1.774-2.208-.186-.32-.02-.492.14-.65.144-.144.32-.372.478-.558.16-.186.212-.318.318-.532.106-.212.054-.398-.026-.558-.08-.16-.718-1.73-.984-2.37-.26-.622-.522-.538-.718-.548-.186-.01-.398-.012-.612-.012-.212 0-.558.08-.85.398-.292.32-1.116 1.092-1.116 2.662 0 1.57 1.142 3.086 1.302 3.298.16.212 2.248 3.434 5.448 4.814.762.328 1.356.524 1.818.672.764.242 1.46.208 2.01.126.612-.092 1.89-.772 2.156-1.518.266-.744.266-1.382.186-1.516-.08-.134-.292-.214-.612-.374z" />
        </svg>
      </span>
    </motion.a>
  );
}
