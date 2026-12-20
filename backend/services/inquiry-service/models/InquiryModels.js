/**
 * @fileoverview Mongoose schemas for Narad Studio's Inquiry & Engagement Microservice.
 */

const mongoose = require('mongoose');

const InquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    company: { type: String, default: '', trim: true },
    serviceInterest: { type: String, default: 'Brand Identity' },
    budget: { type: String, default: 'Flexible' },
    message: { type: String, required: true, trim: true },
    source: { type: String, default: 'website-modal' },
    status: {
      type: String,
      enum: ['new', 'reviewing', 'replied', 'won', 'archived'],
      default: 'new',
      index: true,
    },
  },
  { timestamps: true }
);

const NewsletterSubscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    source: { type: String, default: 'footer' },
    subscribed: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const InteractionEventSchema = new mongoose.Schema(
  {
    eventType: { type: String, required: true, index: true },
    page: { type: String, default: '/' },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

module.exports = {
  InquiryModel: mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema),
  NewsletterModel: mongoose.models.NewsletterSubscriber || mongoose.model('NewsletterSubscriber', NewsletterSubscriberSchema),
  InteractionEventModel: mongoose.models.InteractionEvent || mongoose.model('InteractionEvent', InteractionEventSchema),
};
