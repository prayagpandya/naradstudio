/**
 * @fileoverview Standalone Inquiry & Lead Engagement Microservice (Port 5002).
 * Handles Project Briefs, Newsletter Signups, and WhatsApp Engagement Analytics.
 */

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const { z } = require('zod');
const {
  EnvConfig,
  Logger,
  DatabaseAdapterFactory,
  BaseRepository,
  BaseService,
  BaseController,
  NotFoundError,
  correlationIdMiddleware,
  createAccessLogger,
  validateRequest,
  notFoundHandler,
  createErrorHandler,
} = require('../../shared');
const { InquiryModel, NewsletterModel, InteractionEventModel } = require('./models/InquiryModels');

// Validation Schemas
const createInquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address'),
  company: z.string().trim().max(120).optional().default(''),
  serviceInterest: z.string().trim().max(80).optional().default('Brand Identity'),
  budget: z.string().trim().max(60).optional().default('Flexible'),
  message: z.string().trim().min(10, 'Tell us a bit more about your project (at least 10 characters)').max(3000),
  source: z.string().trim().max(60).optional().default('website'),
});

const updateStatusSchema = z.object({
  status: z.enum(['new', 'reviewing', 'replied', 'won', 'archived']),
});

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  source: z.string().trim().max(60).optional().default('footer'),
});

const eventSchema = z.object({
  eventType: z.string().trim().min(2).max(60).default('whatsapp_click'),
  page: z.string().trim().max(200).default('/'),
  metadata: z.record(z.unknown()).optional().default({}),
});

// Repositories
class InquiryRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'inquiries', mongooseModel: InquiryModel, adapter });
  }
}

class NewsletterRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'newsletter_subscribers', mongooseModel: NewsletterModel, adapter });
  }
}

class InteractionEventRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'interaction_events', mongooseModel: InteractionEventModel, adapter });
  }
}

// Service Layer
class InquiryService extends BaseService {
  constructor({ inquiryRepo, newsletterRepo, eventRepo, logger }) {
    super({ repository: inquiryRepo, logger, cachePrefix: 'inquiry' });
    this.inquiryRepo = inquiryRepo;
    this.newsletterRepo = newsletterRepo;
    this.eventRepo = eventRepo;
  }

  async submitInquiry(payload) {
    const record = await this.inquiryRepo.create({
      ...payload,
      email: payload.email.toLowerCase(),
      status: 'new',
    });
    this.logger.info('New project inquiry captured', { id: record._id, serviceInterest: record.serviceInterest });
    return record;
  }

  async listInquiries({ status, skip = 0, limit = 50 }) {
    const filter = status ? { status } : {};
    const items = await this.inquiryRepo.findAll(filter, { sort: { createdAt: -1 }, skip, limit });
    const total = await this.inquiryRepo.count(filter);
    return { items, total };
  }

  async updateInquiryStatus(id, status) {
    const updated = await this.inquiryRepo.updateById(id, { status });
    if (!updated) throw new NotFoundError('Inquiry');
    return updated;
  }

  async subscribeNewsletter({ email, source }) {
    const normalized = email.toLowerCase();
    const existing = await this.newsletterRepo.findOne({ email: normalized });
    if (existing) {
      return { subscriber: existing, alreadySubscribed: true };
    }
    const subscriber = await this.newsletterRepo.create({ email: normalized, source, subscribed: true });
    this.logger.info('Newsletter subscriber added', { id: subscriber._id, source });
    return { subscriber, alreadySubscribed: false };
  }

  async trackEvent(payload) {
    return this.eventRepo.create(payload);
  }
}

// Controller Layer
class InquiryController extends BaseController {
  constructor(inquiryService, adapter) {
    super();
    this.inquiryService = inquiryService;
    this.adapter = adapter;
  }

  health = this.handle(async (_req, res) => {
    this.ok(res, {
      service: 'inquiry-service',
      status: this.adapter.isHealthy() ? 'healthy' : 'degraded',
      dbMode: this.adapter.mode,
      uptimeSeconds: Math.round(process.uptime()),
    });
  });

  createInquiry = this.handle(async (req, res) => {
    const record = await this.inquiryService.submitInquiry(req.body);
    this.created(res, record, "Thanks! Our creative directors will reply within 2 working days.");
  });

  listInquiries = this.handle(async (req, res) => {
    const { skip, limit, page } = this.parsePagination(req.query);
    const { items, total } = await this.inquiryService.listInquiries({ status: req.query.status, skip, limit });
    this.ok(res, items, { page, limit, total });
  });

  updateStatus = this.handle(async (req, res) => {
    const updated = await this.inquiryService.updateInquiryStatus(req.params.id, req.body.status);
    this.ok(res, updated);
  });

  subscribe = this.handle(async (req, res) => {
    const { subscriber, alreadySubscribed } = await this.inquiryService.subscribeNewsletter(req.body);
    const message = alreadySubscribed
      ? "You're already on the Studio Notes list."
      : "Welcome to Studio Notes. Expect crisp insights, zero spam.";
    this.created(res, { ...subscriber, alreadySubscribed }, message);
  });

  trackWhatsapp = this.handle(async (req, res) => {
    const event = await this.inquiryService.trackEvent(req.body);
    this.created(res, { recorded: true, id: event._id }, 'Interaction tracked');
  });
}

function createInquiryRouter(controller) {
  const router = express.Router();
  router.get('/health', controller.health);
  router.post('/inquiries', validateRequest(createInquirySchema), controller.createInquiry);
  router.get('/inquiries', controller.listInquiries);
  router.patch('/inquiries/:id/status', validateRequest(updateStatusSchema), controller.updateStatus);
  router.post('/newsletter', validateRequest(newsletterSchema), controller.subscribe);
  router.post('/events/whatsapp-click', validateRequest(eventSchema), controller.trackWhatsapp);
  return router;
}

class InquiryMicroservice {
  constructor() {
    this.config = EnvConfig.getInstance();
    this.serviceInfo = this.config.services.inquiry;
    this.logger = new Logger(this.serviceInfo.name);
    this.app = express();
    this.server = null;
    this.adapter = null;
  }

  async start() {
    this.adapter = await DatabaseAdapterFactory.initialize(this.config, this.serviceInfo.name, this.logger);

    const inquiryService = new InquiryService({
      inquiryRepo: new InquiryRepository(this.adapter),
      newsletterRepo: new NewsletterRepository(this.adapter),
      eventRepo: new InteractionEventRepository(this.adapter),
      logger: this.logger,
    });
    const controller = new InquiryController(inquiryService, this.adapter);

    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(compression());
    this.app.use(express.json({ limit: '512kb' }));
    this.app.use(correlationIdMiddleware);
    this.app.use(createAccessLogger(this.logger));

    this.app.use('/api/v1', createInquiryRouter(controller));
    this.app.use(notFoundHandler);
    this.app.use(createErrorHandler(this.logger));

    await new Promise((resolve) => {
      this.server = this.app.listen(this.serviceInfo.port, () => {
        this.logger.info(`Inquiry Microservice listening on port ${this.serviceInfo.port}`, {
          dbMode: this.adapter.mode,
        });
        resolve();
      });
    });
  }

  async stop() {
    if (this.server) await new Promise((resolve) => this.server.close(resolve));
    if (this.adapter) await this.adapter.disconnect();
  }
}

if (require.main === module) {
  const service = new InquiryMicroservice();
  service.start().catch((err) => {
    console.error('Failed to start Inquiry Microservice:', err);
    process.exit(1);
  });
}

InquiryMicroservice.InquiryRepository = InquiryRepository;
InquiryMicroservice.NewsletterRepository = NewsletterRepository;
InquiryMicroservice.InteractionEventRepository = InteractionEventRepository;
InquiryMicroservice.InquiryService = InquiryService;
InquiryMicroservice.InquiryController = InquiryController;
InquiryMicroservice.createInquiryRouter = createInquiryRouter;

module.exports = InquiryMicroservice;
