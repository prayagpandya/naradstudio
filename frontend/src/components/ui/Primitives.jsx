/**
 * @fileoverview Brand-compliant UI primitives: PillButton, SectionEyebrow, AccordionItem.
 * Matches FuzzPro's fully rounded pill buttons (`border-radius: 100px`) and Narad Studio rules.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Fully rounded pill CTA button with diagonal arrow micro-motion.
 */
export function PillButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  showArrow = true,
  type = 'button',
  disabled = false,
}) {
  const sizeClasses = {
    sm: 'px-5 py-2.5 text-xs tracking-wider',
    md: 'px-6 py-3 text-sm tracking-wide',
    lg: 'px-8 py-4 text-sm md:text-base tracking-wide',
  }[size];

  // Brand Guidelines: Never white text on Studio Gold! Charcoal text on Gold always.
  const variantClasses = {
    primary: 'bg-[#8A1E2D] text-white border border-[#8A1E2D] hover:bg-[#681420] hover:border-[#681420]',
    charcoal: 'bg-[#211D1D] text-[#F7F2EC] border border-[#211D1D] hover:bg-[#8A1E2D] hover:border-[#8A1E2D]',
    white: 'bg-[#F7F2EC] text-[#211D1D] border border-[#F7F2EC] hover:bg-[#C49B56] hover:border-[#C49B56] hover:text-[#211D1D]',
    gold: 'bg-[#C49B56] text-[#211D1D] border border-[#C49B56] hover:bg-[#D9B675] hover:border-[#D9B675]',
    outlineDark: 'bg-transparent text-[#211D1D] border border-[#211D1D] hover:bg-[#211D1D] hover:text-[#F7F2EC]',
    outlineLight: 'bg-transparent text-[#F7F2EC] border border-[#F7F2EC]/60 hover:bg-[#F7F2EC] hover:text-[#211D1D]',
  }[variant];

  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-display font-bold uppercase whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none ${sizeClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}

/**
 * FuzzPro-signature dot-prefixed uppercase section eyebrow.
 */
export function SectionEyebrow({ label, tone = 'dark', className = '' }) {
  const dotColor = tone === 'maroon' ? 'bg-[#C49B56]' : tone === 'light' ? 'bg-[#F7F2EC]' : 'bg-[#8A1E2D]';
  const textColor = tone === 'dark' ? 'text-[#211D1D]/80' : 'text-[#F7F2EC]/90';

  return (
    <div className={`inline-flex items-center gap-2.5 text-xs font-display font-bold uppercase tracking-[0.18em] ${textColor} ${className}`}>
      <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

/**
 * Smooth expanding FAQ accordion item echoing FuzzPro's contact FAQ interaction.
 */
export function AccordionItem({ item, isOpen, onToggle, theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <div className={`border-b ${isDark ? 'border-[#F7F2EC]/15' : 'border-[#211D1D]/15'}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-6 flex items-center justify-between gap-6 text-left group"
      >
        <span
          className={`font-display font-bold text-lg md:text-xl transition-colors duration-200 ${
            isOpen
              ? isDark ? 'text-[#C49B56]' : 'text-[#8A1E2D]'
              : isDark ? 'text-[#F7F2EC] group-hover:text-[#C49B56]' : 'text-[#211D1D] group-hover:text-[#8A1E2D]'
          }`}
        >
          {item.question}
        </span>
        <span
          className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 ${
            isOpen
              ? 'bg-[#8A1E2D] border-[#8A1E2D] text-[#F7F2EC]'
              : isDark ? 'border-[#F7F2EC]/30 text-[#F7F2EC]' : 'border-[#211D1D]/30 text-[#211D1D]'
          }`}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className={`pb-6 pr-8 md:pr-16 text-base leading-relaxed ${isDark ? 'text-[#F7F2EC]/80' : 'text-[#211D1D]/75'}`}>
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
