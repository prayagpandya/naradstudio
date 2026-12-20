/**
 * @fileoverview Mongoose schemas for Narad Studio's Content Microservice.
 * Defines indexed collections for Projects, Services, Testimonials, FAQs, Team, and Metrics.
 */

const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    client: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['Branding', 'Graphic Design', 'Video Editing', 'Packaging', 'Digital', 'Campaign'],
      index: true,
    },
    year: { type: String, required: true },
    tagline: { type: String, required: true },
    summary: { type: String, required: true },
    imageUrl: { type: String, required: true },
    accentColor: { type: String, default: '#8A1E2D' },
    services: [{ type: String }],
    brief: { type: String, required: true },
    craft: { type: String, required: true },
    result: { type: String, required: true },
    metrics: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    featured: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

const ServiceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    indexLabel: { type: String, required: true },
    title: { type: String, required: true },
    dialLabel: { type: String, required: true },
    shortDesc: { type: String, required: true },
    fullDesc: { type: String, required: true },
    deliverables: [{ type: String }],
    turnaround: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TestimonialSchema = new mongoose.Schema(
  {
    quote: { type: String, required: true },
    author: { type: String, required: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    initials: { type: String, required: true },
    accentBg: { type: String, default: '#8A1E2D' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const FaqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    category: { type: String, default: 'General', index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TeamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    specialty: { type: String, required: true },
    bio: { type: String, required: true },
    initials: { type: String, required: true },
    accentColor: { type: String, default: '#8A1E2D' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const StatMetricSchema = new mongoose.Schema(
  {
    value: { type: Number, required: true },
    suffix: { type: String, default: '' },
    label: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = {
  ProjectModel: mongoose.models.Project || mongoose.model('Project', ProjectSchema),
  ServiceModel: mongoose.models.Service || mongoose.model('Service', ServiceSchema),
  TestimonialModel: mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema),
  FaqModel: mongoose.models.Faq || mongoose.model('Faq', FaqSchema),
  TeamMemberModel: mongoose.models.TeamMember || mongoose.model('TeamMember', TeamMemberSchema),
  StatMetricModel: mongoose.models.StatMetric || mongoose.model('StatMetric', StatMetricSchema),
};
