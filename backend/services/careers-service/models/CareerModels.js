/**
 * @fileoverview Mongoose schemas for Narad Studio's Careers Microservice.
 */

const mongoose = require('mongoose');

const JobRoleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    department: { type: String, required: true, index: true },
    type: { type: String, required: true, default: 'Full-Time' },
    location: { type: String, required: true, default: 'Ahmedabad / Remote' },
    experience: { type: String, required: true },
    summary: { type: String, required: true },
    responsibilities: [{ type: String }],
    requirements: [{ type: String }],
    isOpen: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const JobApplicationSchema = new mongoose.Schema(
  {
    jobSlug: { type: String, required: true, index: true },
    jobTitle: { type: String, required: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '', trim: true },
    portfolioUrl: { type: String, required: true, trim: true },
    note: { type: String, default: '', trim: true },
    status: { type: String, enum: ['received', 'shortlisted', 'interview', 'archived'], default: 'received' },
  },
  { timestamps: true }
);

const JOBS_SEED = [
  {
    slug: 'senior-brand-designer',
    title: 'Senior Brand Designer',
    department: 'Design',
    type: 'Full-Time',
    location: 'India · Hybrid / Remote',
    experience: '3–6 years',
    summary: 'Lead end-to-end visual identity systems, interlocking monograms, packaging, and razor-sharp brand books for ambitious startups.',
    responsibilities: [
      'Architect cohesive logo systems, typography hierarchies, and color rules from strategy to final PDF.',
      'Direct print, packaging, and digital touchpoints with uncompromising grid precision.',
      'Present creative rationale confidently to founders in plain, sharp language.',
    ],
    requirements: [
      'A portfolio brimming with bold, intentional brand identities — zero generic templates.',
      'Deep fluency in Figma, Adobe Illustrator, InDesign, and print production specs.',
      'High bar for typography, negative space, and visual storytelling.',
    ],
    isOpen: true,
    order: 1,
  },
  {
    slug: 'motion-video-editor',
    title: 'Senior Video & Motion Editor',
    department: 'Video',
    type: 'Full-Time',
    location: 'India · Remote',
    experience: '2–5 years',
    summary: 'Cut high-retention launch films, creator reels, and kinetic brand stings that stop thumbs within the first two seconds.',
    responsibilities: [
      'Edit hero product films, documentary cuts, and 9:16 social reels across client retainers.',
      'Craft crisp lower-thirds, logo reveals, and sound-synced kinetic typography.',
      'Grade footage in DaVinci Resolve for a unified cinematic palette.',
    ],
    requirements: [
      'Command of Premiere Pro / DaVinci Resolve and After Effects.',
      'Strong musical ear for pacing, risers, hits, and clean dialogue mixes.',
      'Reel demonstrating both bold commercial polish and agile social storytelling.',
    ],
    isOpen: true,
    order: 2,
  },
  {
    slug: 'performance-creative-strategist',
    title: 'Growth Creative Strategist',
    department: 'Growth',
    type: 'Full-Time',
    location: 'India · Remote',
    experience: '2–4 years',
    summary: 'Bridge creative craft and paid-social metrics to build winning ad hooks, testing matrices, and high-converting visual funnels.',
    responsibilities: [
      'Mine customer insights and creative analytics to brief high-converting design and video sprints.',
      'Collaborate directly with editors and designers to iterate fast on top-performing hooks.',
      'Present concise weekly creative performance reads to growth-stage founders.',
    ],
    requirements: [
      'Proven experience briefing static and video ads across Meta, YouTube, or LinkedIn.',
      'Sharp copywriting instincts paired with visual taste.',
      'Comfort reading CTR, hold rate, thumb-stop ratio, and ROAS.',
    ],
    isOpen: true,
    order: 3,
  },
  {
    slug: 'ai-creative-technologist',
    title: 'AI Creative Technologist',
    department: 'AI',
    type: 'Contract / Full-Time',
    location: 'Global · Remote',
    experience: '1–4 years',
    summary: 'Design custom, brand-safe AI workflows that speed up concepting, video prep, and scaled campaign asset production.',
    responsibilities: [
      'Build repeatable visual pipelines integrating generative tools with Figma and Adobe suites.',
      'Train style guides and prompt libraries locked strictly to client brand guidelines.',
      'Keep our studio at the ethical, high-craft edge of emerging creative tech.',
    ],
    requirements: [
      'Hands-on fluency across modern image, video, and automation workflows.',
      'Strong graphic design eye — you know the difference between slick craft and generic AI art.',
      'Curiosity, clear documentation habits, and builder energy.',
    ],
    isOpen: true,
    order: 4,
  },
];

module.exports = {
  JobRoleModel: mongoose.models.JobRole || mongoose.model('JobRole', JobRoleSchema),
  JobApplicationModel: mongoose.models.JobApplication || mongoose.model('JobApplication', JobApplicationSchema),
  JOBS_SEED,
};
