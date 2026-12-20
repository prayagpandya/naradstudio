/**
 * @fileoverview Dark Charcoal Footer — Polished per user screenshot:
 * - Giant `NARAD` wordmark in **Studio Gold (`#C49B56`)**!
 * - Removed excess blank space above `NARAD` so the top 2 stickers sit playfully right on `N` and `D`!
 * - Bottom-center Eyes Pill shifted lower & sleeker so the letter `R` in `NARAD` is 100% crisp & clear!
 * - Updated starburst seal colors so they pop starkly against the Gold `NARAD` wordmark.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { BRAND_CONFIG, SITE_NAV_ITEMS, buildWhatsAppUrl } from '../../core/BrandConfig';
import { inquiryApi } from '../../services/StudioApiServices';
import { StarburstBadge } from '../mascot/StarburstBadge';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    try {
      const response = await inquiryApi.subscribeNewsletter(email.trim(), 'footer');
      setStatus({ type: 'success', message: response?.meta?.message || 'Welcome to Studio Notes!' });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not subscribe right now.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative z-10 bg-[#141111] text-[#F7F2EC] pt-20 sm:pt-24 pb-8 px-5 sm:px-8 lg:px-11 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        {/* Top Row: Left 3-Column Directory + Right Newsletter */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-14 pb-12 sm:pb-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-16 lg:gap-[72px]">
            <div>
              <h3 className="display-tight text-[28px] sm:text-[36px] text-[#F7F2EC] mb-5">Pages</h3>
              <ul className="space-y-2.5">
                {SITE_NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-[16px] sm:text-[17px] text-[#F7F2EC]/85 hover:text-[#C49B56] hover:underline underline-offset-4 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="display-tight text-[28px] sm:text-[36px] text-[#F7F2EC] mb-5">Follow</h3>
              <ul className="space-y-2.5">
                {BRAND_CONFIG.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[16px] sm:text-[17px] text-[#F7F2EC]/85 hover:text-[#C49B56] transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="display-tight text-[28px] sm:text-[36px] text-[#F7F2EC] mb-5">Say Hello</h3>
              <div className="space-y-2.5 text-[16px] sm:text-[17px]">
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="block text-[#F7F2EC] hover:text-[#C49B56] hover:underline underline-offset-4 transition-colors"
                >
                  {BRAND_CONFIG.email}
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#F7F2EC]/80 hover:text-[#25D366] transition-colors"
                >
                  {BRAND_CONFIG.whatsappDisplay}
                </a>
                <p className="text-[#F7F2EC]/55 text-sm pt-1">{BRAND_CONFIG.location}</p>
              </div>
            </div>
          </div>

          {/* Right Newsletter */}
          <div className="w-full lg:w-[448px] space-y-4">
            <h3 className="display-tight text-[28px] sm:text-[36px] text-[#F7F2EC]">Studio Notes</h3>
            <p className="text-[16px] sm:text-[17px] text-[#F7F2EC]/75">
              One short email a month: new work, motion craft, and the odd face.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address for Studio Notes newsletter"
                className="flex-1 rounded-full bg-transparent border border-[#F7F2EC]/30 px-5 py-3 text-sm text-[#F7F2EC] placeholder:text-[#F7F2EC]/45 focus:border-[#C49B56] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F7F2EC] text-[#211D1D] hover:bg-[#C49B56] px-6 py-3 text-xs font-display font-bold uppercase tracking-wider transition-colors disabled:opacity-60 shrink-0"
              >
                <span>{submitting ? 'Joining...' : 'Sign Up'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {status.type !== 'idle' && (
              <p className={`text-xs flex items-center gap-1.5 ${status.type === 'success' ? 'text-[#C49B56]' : 'text-red-400'}`}>
                {status.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{status.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Tight, Balanced Gold `NARAD` Wordmark + Grounded Creative Stickers (ZERO huge blank gap!) */}
        <div className="relative w-full pt-14 sm:pt-20 lg:pt-24 pb-10 sm:pb-12 flex items-end justify-center select-none">
          {/* Top-Left Sticker: Lowered right onto the shoulder of 'N' / 'A' */}
          <motion.div
            whileHover={{ y: -10, rotate: -3, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="hidden sm:block absolute left-[12%] lg:left-[18%] top-2 sm:top-4 lg:top-8 w-[12%] max-w-[148px] -rotate-[10deg] z-20"
          >
            <div className="relative aspect-square rounded-full bg-[#C49B56] p-1.5 shadow-2xl border-[3.5px] border-[#F7F2EC]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#F7F2EC]">
                <img
                  src="/assets/mascot/narad-character.png"
                  alt="Narad Studio creative badge"
                  className="w-full h-full object-cover object-[50%_20%] scale-[1.22]"
                  draggable="false"
                />
              </div>
              <span className="absolute -top-3 -right-4 rounded-full bg-[#F7F2EC] text-[#211D1D] px-2.5 py-1 text-[10px] font-display font-black uppercase tracking-wider shadow-lg rotate-12 border border-[#211D1D]/15">
                Hey!
              </span>
            </div>
          </motion.div>

          {/* Top-Right Sticker: Lowered right onto the shoulder of 'D' */}
          <motion.div
            whileHover={{ y: -10, rotate: 3, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="hidden sm:block absolute right-[6%] lg:right-[10%] top-0 sm:top-2 lg:top-6 w-[12%] max-w-[152px] rotate-[10deg] z-20"
          >
            <div className="bg-[#F7F2EC] p-2 pb-4 rounded-2xl shadow-2xl border border-[#211D1D]/20">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-[#211D1D]">
                <img
                  src="/assets/mascot/narad-character.png"
                  alt="Narad Studio video editing director"
                  className="w-full h-full object-cover object-[50%_36%] scale-[1.3] -scale-x-[1.3]"
                  draggable="false"
                />
                <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded-full bg-[#141111]/85 px-1.5 py-0.5 text-[8px] font-mono text-[#F7F2EC]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C49B56] animate-pulse" />
                  REC
                </span>
              </div>
              <p className="mt-1 text-center font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#211D1D]">
                Action!
              </p>
            </div>
          </motion.div>

          {/* Bottom-Center Eyes Pill — shifted LOWER so the letter 'R' in NARAD is 100% crisp & clear! */}
          <motion.div
            whileHover={{ y: -8, rotate: 0, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="hidden sm:block absolute left-[48%] -translate-x-1/2 bottom-0 sm:bottom-1 w-[13.5%] max-w-[170px] rotate-[3deg] z-20"
          >
            <div className="relative h-[52px] sm:h-[64px] lg:h-[72px] rounded-full bg-[#8A1E2D] border-[3px] border-[#F7F2EC] shadow-2xl overflow-hidden">
              <img
                src="/assets/mascot/narad-character.png"
                alt="Narad Studio eyes peek"
                className="w-full h-full object-cover object-[50%_46%] scale-[1.55]"
                draggable="false"
              />
            </div>
          </motion.div>

          {/* Starburst 1: Soft Cream w/ Charcoal text (pops crisply against Gold 'N'!) */}
          <div className="hidden md:block absolute left-[5%] lg:left-[8%] bottom-10 sm:bottom-14 z-30 animate-float-slow">
            <StarburstBadge text="HEADS WILL TURN." fill="#F7F2EC" textColor="#211D1D" size={114} rotate={-12} />
          </div>

          {/* Starburst 2: Narad Maroon w/ White text (pops crisply against Gold 'D'!) */}
          <div className="hidden md:block absolute right-[10%] lg:right-[14%] bottom-10 sm:bottom-14 z-30">
            <StarburstBadge text="SAY HI." fill="#8A1E2D" textColor="#F7F2EC" size={108} rotate={12} />
          </div>

          {/* Massive STUDIO GOLD `NARAD` Wordmark */}
          <span className="display-wordmark relative z-10 text-[#C49B56] text-[clamp(4.4rem,21vw,21rem)] leading-[0.84] tracking-[-0.055em] text-center">
            NARAD
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-[#F7F2EC]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px] text-[#F7F2EC]/70">
          <span>© 2026 Narad Studio. All rights reserved.</span>
          <span>Bold · Clear · Reliable · {BRAND_CONFIG.website}</span>
        </div>
      </div>
    </footer>
  );
}
