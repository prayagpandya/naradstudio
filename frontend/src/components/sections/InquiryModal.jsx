/**
 * @fileoverview Global Project Inquiry Modal using full-pill outlined controls
 * matching FuzzPro's Contact aesthetic, wired to Inquiry Microservice POST /api/v1/inquiries.
 */

import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowUpRight, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUi } from '../../context/UiContext';
import { inquiryApi } from '../../services/StudioApiServices';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../../core/BrandConfig';

const SERVICE_OPTIONS = ['Brand Identity', 'Graphic Design', 'Video Editing', 'Growth Creative', 'AI Workflows', 'Full Retainer'];
const BUDGET_OPTIONS = ['Under ₹50k', '₹50k – ₹1.5L', '₹1.5L – ₹5L', '₹5L+ / Global'];

export function InquiryModal() {
  const { inquiryOpen, closeInquiry, inquiryPreset } = useUi();
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    serviceInterest: inquiryPreset || 'Brand Identity',
    budget: BUDGET_OPTIONS[1],
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  useEffect(() => {
    if (inquiryPreset) {
      setForm((prev) => ({ ...prev, serviceInterest: inquiryPreset }));
    }
  }, [inquiryPreset]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const response = await inquiryApi.submitInquiry({ ...form, source: 'inquiry-modal' });
      setSubmittedMsg(response?.meta?.message || "Got it! We'll reply within 2 working days.");
      setForm({ name: '', email: '', company: '', serviceInterest: 'Brand Identity', budget: BUDGET_OPTIONS[1], message: '' });
    } catch (err) {
      setError(err.message || 'Please review your details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {inquiryOpen && (
        <motion.div
          key="inquiry-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeInquiry}
          className="fixed inset-0 z-[140] bg-[#141111]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[28px] bg-[#F7F2EC] text-[#211D1D] p-6 sm:p-9 shadow-2xl border border-[#211D1D]/10 my-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Start a project with Narad Studio"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.18em] text-[#8A1E2D] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#8A1E2D]" />
                  <span>Start a Project</span>
                </p>
                <h2 className="display-tight text-3xl sm:text-4xl text-[#211D1D]">LET&apos;S BUILD BOLD.</h2>
              </div>
              <button
                type="button"
                onClick={closeInquiry}
                aria-label="Close inquiry modal"
                className="w-10 h-10 rounded-full border border-[#211D1D]/20 flex items-center justify-center hover:bg-[#211D1D] hover:text-[#F7F2EC] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedMsg ? (
              <div className="py-10 text-center space-y-5">
                <CheckCircle2 className="w-14 h-14 text-[#8A1E2D] mx-auto" />
                <h3 className="font-display font-bold text-2xl">{submittedMsg}</h3>
                <p className="text-[#211D1D]/70 max-w-md mx-auto">
                  Need an instant response? Reach out directly on WhatsApp and chat with our team now.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3 font-display font-bold text-xs uppercase tracking-wider"
                  >
                    <span>WhatsApp {BRAND_CONFIG.whatsappDisplay}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMsg('');
                      closeInquiry();
                    }}
                    className="rounded-full border border-[#211D1D] px-6 py-3 font-display font-bold text-xs uppercase tracking-wider hover:bg-[#211D1D] hover:text-[#F7F2EC] transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-full bg-white border border-[#211D1D]/20 px-5 py-3.5 text-sm focus:border-[#8A1E2D] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work email *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-full bg-white border border-[#211D1D]/20 px-5 py-3.5 text-sm focus:border-[#8A1E2D] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Company / brand name"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full rounded-full bg-white border border-[#211D1D]/20 px-5 py-3.5 text-sm focus:border-[#8A1E2D] focus:outline-none"
                  />
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full rounded-full bg-white border border-[#211D1D]/20 px-5 py-3.5 text-sm focus:border-[#8A1E2D] focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>Budget: {b}</option>
                    ))}
                  </select>
                </div>

                {/* Service Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {SERVICE_OPTIONS.map((svc) => {
                    const active = form.serviceInterest === svc;
                    return (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => setForm({ ...form, serviceInterest: svc })}
                        className={`rounded-full px-4 py-1.5 text-xs font-display font-bold uppercase tracking-wider border transition-colors ${
                          active
                            ? 'bg-[#8A1E2D] text-white border-[#8A1E2D]'
                            : 'bg-white text-[#211D1D]/75 border-[#211D1D]/20 hover:border-[#8A1E2D]'
                        }`}
                      >
                        {svc}
                      </button>
                    );
                  })}
                </div>

                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your brand, goals, or video needs... *"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-[20px] bg-white border border-[#211D1D]/20 px-5 py-4 text-sm focus:border-[#8A1E2D] focus:outline-none resize-none"
                />

                {error && (
                  <p className="text-xs text-red-700 flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-display font-bold uppercase tracking-wider text-[#211D1D]/70 hover:text-[#25D366] transition-colors"
                  >
                    Or chat on WhatsApp ↗
                  </a>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#211D1D] hover:bg-[#8A1E2D] text-[#F7F2EC] px-7 py-3.5 text-xs font-display font-bold uppercase tracking-wider transition-colors disabled:opacity-50"
                  >
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
