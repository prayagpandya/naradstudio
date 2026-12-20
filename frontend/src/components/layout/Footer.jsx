/**
 * @fileoverview Dark Charcoal Footer — EXACT FuzzPro proportions & coordinates:
 * - Top row: Left 3-column directory (`PAGES`, `FOLLOW`, `SAY HELLO` with 36px headings)
 *   + Right `STUDIO NOTES` (`448px` wide, horizontal outline pill input + white `SIGN UP ↗` pill)
 * - Bottom massive `NARAD` display wordmark with EXACT FuzzPro coordinates for:
 *   - 3 cursor-nudged peeking GeometricCharacterRig heads (`24%/13%`, `50.5%/75%`, `89%/12%`)
 *   - 2 spiky 24-point starburst stickers (`HEADS WILL TURN.` at `13%/82%`, `SAY HI.` at `73%/81%`)
 * - Bottom legal bar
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
        <div className="flex flex-col lg:flex-row justify-between items-start gap-14 pb-16 sm:pb-20">
          {/* Left 3 Columns */}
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

          {/* Right Newsletter (`448px` wide like FuzzPro) */}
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

        {/* Massive Wordmark + 3 CREATIVE, DISTINCT Peeking Character Stickers & Badges */}
        <div className="relative w-full aspect-[2.3/1] min-h-[190px] sm:min-h-[300px] lg:min-h-[420px] flex items-end justify-center select-none my-4 sm:my-6">
          {/* Creative Badge 1 (Top-Left): Studio Gold Vinyl Disc Sticker + "HEY!" Bubble */}
          <motion.div
            whileHover={{ y: -12, rotate: -2, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="hidden sm:block absolute left-[14%] lg:left-[18%] top-[2%] lg:top-[5%] w-[12.5%] max-w-[162px] -rotate-[10deg] z-20"
          >
            <div className="relative aspect-square rounded-full bg-[#C49B56] p-2 shadow-2xl border-4 border-[#F7F2EC]">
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

          {/* Creative Badge 2 (Bottom-Center): Maroon Pill Eyes Cutout */}
          <motion.div
            whileHover={{ y: -12, rotate: 0, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-[2%] w-[16%] max-w-[210px] rotate-[4deg] z-20"
          >
            <div className="relative h-[74px] sm:h-[88px] lg:h-[96px] rounded-full bg-[#8A1E2D] border-4 border-[#C49B56] shadow-2xl overflow-hidden">
              <img
                src="/assets/mascot/narad-character.png"
                alt="Narad Studio eyes peek"
                className="w-full h-full object-cover object-[50%_46%] scale-[1.55]"
                draggable="false"
              />
            </div>
          </motion.div>

          {/* Creative Badge 3 (Top-Right): Minimal Cinema Polaroid Card with REC Dot */}
          <motion.div
            whileHover={{ y: -12, rotate: 3, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="hidden sm:block absolute right-[5%] lg:right-[7%] top-[0%] lg:top-[3%] w-[13%] max-w-[168px] rotate-[10deg] z-20"
          >
            <div className="bg-[#F7F2EC] p-2 pb-5 rounded-2xl shadow-2xl border border-[#211D1D]/20">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-[#211D1D]">
                <img
                  src="/assets/mascot/narad-character.png"
                  alt="Narad Studio video editing director"
                  className="w-full h-full object-cover object-[50%_36%] scale-[1.3] -scale-x-[1.3]"
                  draggable="false"
                />
                <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded-full bg-[#141111]/80 px-1.5 py-0.5 text-[8px] font-mono text-[#F7F2EC]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C49B56] animate-pulse" />
                  REC
                </span>
              </div>
              <p className="mt-1.5 text-center font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#211D1D]">
                Action!
              </p>
            </div>
          </motion.div>

          {/* Starburst 1: Bottom-Left (Gold w/ Charcoal text per brand contrast rules!) */}
          <div className="hidden md:block absolute left-[6%] lg:left-[10%] bottom-[8%] z-30 animate-float-slow">
            <StarburstBadge text="HEADS WILL TURN." fill="#C49B56" textColor="#211D1D" size={124} rotate={-12} />
          </div>

          {/* Starburst 2: Bottom-Right (Maroon w/ White text) */}
          <div className="hidden md:block absolute right-[12%] lg:right-[18%] bottom-[8%] z-30">
            <StarburstBadge text="SAY HI." fill="#8A1E2D" textColor="#F7F2EC" size={114} rotate={12} />
          </div>

          {/* Giant Display Wordmark */}
          <span className="display-wordmark relative z-10 text-[#F7F2EC] text-[clamp(4.4rem,22vw,22rem)] leading-[0.82] tracking-[-0.055em] text-center">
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
