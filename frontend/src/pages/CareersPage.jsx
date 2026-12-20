/**
 * @fileoverview Careers Page — FuzzPro editorial rhythm with official 3D character,
 * Culture & Perks cards, filterable Open Roles hydrated from Careers Microservice,
 * and validated application modal.
 */

import React, { useState } from 'react';
import { ArrowUpRight, MapPin, Briefcase, X, CheckCircle2, AlertCircle, Sparkles, Globe, Zap, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionEyebrow } from '../components/ui/Primitives';
import { GeometricCharacterRig } from '../components/mascot/GeometricCharacterRig';
import { YourTurnSection } from '../components/sections/YourTurnSection';
import { useApiData } from '../hooks/useStudioHooks';
import { careersApi } from '../services/StudioApiServices';
import { MOTION_PRESETS } from '../core/BrandConfig';

const DEPARTMENTS = ['All', 'Design', 'Video', 'Growth', 'AI'];

const PERKS = [
  { icon: Sparkles, title: 'Portfolio-Worthy Craft', body: 'Work on bold, identity-led projects you will genuinely love to showcase.' },
  { icon: Globe, title: 'Flexible & Remote', body: 'Output matters more than seat time. Work seamlessly from anywhere in India or abroad.' },
  { icon: Zap, title: 'Direct Founder Access', body: 'Zero telephone-game layers. Present and ship straight with creative directors.' },
  { icon: Heart, title: 'Fast Creative Growth', body: 'Master branding, motion, and modern AI pipelines side by side.' },
];

export function CareersPage() {
  const [department, setDepartment] = useState('All');
  const [selectedRole, setSelectedRole] = useState(null);
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', portfolioUrl: '', note: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const { data: jobs, loading } = useApiData(
    () => careersApi.getJobs(department),
    [department],
    []
  );

  const openApply = (role) => {
    setSelectedRole(role);
    setError('');
    setSuccessMsg('');
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!selectedRole) return;
    setSubmitting(true);
    setError('');
    try {
      const response = await careersApi.submitApplication({
        ...form,
        jobSlug: selectedRole.slug,
      });
      setSuccessMsg(response?.meta?.message || 'Application submitted! Thank you.');
      setForm({ fullName: '', email: '', phone: '', portfolioUrl: '', note: '' });
    } catch (err) {
      setError(err.message || 'Please check your portfolio URL and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      {/* Hero with Official Eye-Tracking 3D Character */}
      <section className="relative bg-[#8A1E2D] text-[#F7F2EC] pt-32 sm:pt-36 pb-0 px-5 sm:px-8 lg:px-14 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 pb-12 lg:pb-20 space-y-6">
            <SectionEyebrow label="Careers" tone="maroon" />
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: MOTION_PRESETS.easeEditorial }}
              className="display-tight text-[clamp(2.8rem,6.6vw,5.8rem)] leading-[0.92]"
            >
              Come make brands people <span className="text-[#C49B56]">remember.</span>
            </motion.h1>
            <p className="text-lg sm:text-xl text-[#F7F2EC]/88 max-w-2xl leading-relaxed">
              No bloated bureaucracy, no cookie-cutter templates. We hire sharp designers, rhythmic editors, strategists, and builders who obsess over craft.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-[78vw] max-w-[390px] aspect-square">
              <GeometricCharacterRig
                expression="hero"
                trackCursor
                enableEyeTrack
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Culture & Perks */}
      <section className="bg-[#211D1D] text-[#F7F2EC] py-20 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className="rounded-[22px] bg-[#2E2929] border border-[#F7F2EC]/10 p-7 space-y-3">
                <Icon className="w-6 h-6 text-[#C49B56]" />
                <h3 className="display-tight text-xl text-[#F7F2EC]">{perk.title}</h3>
                <p className="text-sm text-[#F7F2EC]/74 leading-relaxed">{perk.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Open Roles */}
      <section className="bg-[#F7F2EC] text-[#211D1D] py-20 sm:py-28 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <SectionEyebrow label="Open Roles" tone="dark" className="mb-3" />
              <h2 className="display-tight text-4xl sm:text-5xl">Join the studio.</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`rounded-full px-4 py-2 text-xs font-display font-bold uppercase tracking-wider border transition-colors ${
                    department === dept
                      ? 'bg-[#8A1E2D] text-white border-[#8A1E2D]'
                      : 'border-[#211D1D]/25 text-[#211D1D]/75 hover:border-[#8A1E2D]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-32 rounded-[24px] bg-[#211D1D]/10" />
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {(jobs || []).map((job, idx) => (
                <motion.article
                  key={job.slug}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-[24px] bg-white border border-[#211D1D]/10 p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-[#8A1E2D] hover:shadow-lg transition-all"
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#C49B56] text-[#211D1D] px-3.5 py-1 text-[11px] font-display font-extrabold uppercase tracking-wider">
                        {job.department}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#211D1D]/65 font-medium">
                        <Briefcase className="w-3.5 h-3.5" /> {job.type} · {job.experience}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#211D1D]/65 font-medium">
                        <MapPin className="w-3.5 h-3.5" /> {job.location}
                      </span>
                    </div>
                    <h3 className="display-tight text-2xl sm:text-3xl text-[#211D1D]">{job.title}</h3>
                    <p className="text-sm sm:text-base text-[#211D1D]/74 leading-relaxed">{job.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openApply(job)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#211D1D] hover:bg-[#8A1E2D] text-[#F7F2EC] px-6 py-3.5 text-xs font-display font-bold uppercase tracking-wider transition-colors shrink-0 self-start lg:self-center"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRole(null)}
            className="fixed inset-0 z-[140] bg-[#141111]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-[28px] bg-[#F7F2EC] text-[#211D1D] p-6 sm:p-8 shadow-2xl my-auto"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#8A1E2D] mb-1">
                    Apply for Role
                  </p>
                  <h3 className="display-tight text-2xl sm:text-3xl">{selectedRole.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="w-9 h-9 rounded-full border border-[#211D1D]/20 flex items-center justify-center hover:bg-[#211D1D] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {successMsg ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#8A1E2D] mx-auto" />
                  <p className="font-display font-bold text-xl">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedRole(null)}
                    className="rounded-full bg-[#211D1D] text-white px-6 py-2.5 text-xs font-display font-bold uppercase tracking-wider"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      required
                      placeholder="Full name *"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="rounded-full bg-white border border-[#211D1D]/20 px-5 py-3 text-sm focus:border-[#8A1E2D] focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email *"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="rounded-full bg-white border border-[#211D1D]/20 px-5 py-3 text-sm focus:border-[#8A1E2D] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      placeholder="Phone / WhatsApp"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="rounded-full bg-white border border-[#211D1D]/20 px-5 py-3 text-sm focus:border-[#8A1E2D] focus:outline-none"
                    />
                    <input
                      required
                      type="url"
                      placeholder="Portfolio / Behance URL *"
                      value={form.portfolioUrl}
                      onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                      className="rounded-full bg-white border border-[#211D1D]/20 px-5 py-3 text-sm focus:border-[#8A1E2D] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Short note — what project are you most proud of?"
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    className="w-full rounded-[20px] bg-white border border-[#211D1D]/20 px-5 py-3.5 text-sm focus:border-[#8A1E2D] focus:outline-none resize-none"
                  />
                  {error && (
                    <p className="text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#8A1E2D] hover:bg-[#681420] text-white py-3.5 text-xs font-display font-bold uppercase tracking-wider transition-colors disabled:opacity-50"
                  >
                    <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <YourTurnSection />
    </main>
  );
}
