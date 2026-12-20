/**
 * @fileoverview Vercel Serverless Express Entrypoint (`api/index.js`).
 * Composes Narad Studio's 3 domain microservices (Content, Inquiry, Careers) in-process
 * behind a single hardened Express app — eliminating Docker/container auto-detection and
 * multi-port localhost proxies on Vercel while preserving 100% of our OOP repositories,
 * caching, Zod validation, rate limiting, and MongoDB/JSON Strategy Adapter.
 */

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');

const {
  EnvConfig,
  Logger,
  CacheManager,
  DatabaseAdapterFactory,
  RateLimiter,
  correlationIdMiddleware,
  createAccessLogger,
  notFoundHandler,
  createErrorHandler,
} = require('../backend/shared');

const {
  ProjectRepository,
  ServiceRepository,
  TestimonialRepository,
  FaqRepository,
  TeamRepository,
  StatRepository,
} = require('../backend/services/content-service/repositories/ContentRepositories');
const ContentService = require('../backend/services/content-service/services/ContentService');
const {
  ContentController,
  createContentRouter,
} = require('../backend/services/content-service/controllers/ContentController');
const {
  PROJECTS_SEED,
  SERVICES_SEED,
  TESTIMONIALS_SEED,
  FAQS_SEED,
  TEAM_SEED,
  STATS_SEED,
} = require('../backend/services/content-service/models/seedData');

const InquiryMicroservice = require('../backend/services/inquiry-service/server');
const CareersMicroservice = require('../backend/services/careers-service/server');
const { JOBS_SEED } = require('../backend/services/careers-service/models/CareerModels');

let cachedAppPromise = null;

async function buildServerlessApp() {
  const config = EnvConfig.getInstance();
  const logger = new Logger('vercel-api');
  const cache = new CacheManager({ defaultTtlMs: config.cacheTtlMs });

  // Single shared adapter reused across warm serverless invocations
  const adapter = await DatabaseAdapterFactory.initialize(config, 'vercel-api', logger);

  // Content Service
  const projectRepo = new ProjectRepository(adapter);
  const serviceRepo = new ServiceRepository(adapter);
  const testimonialRepo = new TestimonialRepository(adapter);
  const faqRepo = new FaqRepository(adapter);
  const teamRepo = new TeamRepository(adapter);
  const statRepo = new StatRepository(adapter);

  const jobRepo = new CareersMicroservice.JobRoleRepository(adapter);

  // Seed idempotently (safe on cold start with either MongoDB Atlas or /tmp JSON fallback)
  await Promise.all([
    projectRepo.seedIfEmpty(PROJECTS_SEED),
    serviceRepo.seedIfEmpty(SERVICES_SEED),
    testimonialRepo.seedIfEmpty(TESTIMONIALS_SEED),
    faqRepo.seedIfEmpty(FAQS_SEED),
    teamRepo.seedIfEmpty(TEAM_SEED),
    statRepo.seedIfEmpty(STATS_SEED),
    jobRepo.seedIfEmpty(JOBS_SEED),
  ]);

  const contentService = new ContentService({
    projectRepo,
    serviceRepo,
    testimonialRepo,
    faqRepo,
    teamRepo,
    statRepo,
    cache,
    logger,
  });
  const contentController = new ContentController(contentService, cache, adapter);

  // Inquiry Service
  const inquiryService = new InquiryMicroservice.InquiryService({
    inquiryRepo: new InquiryMicroservice.InquiryRepository(adapter),
    newsletterRepo: new InquiryMicroservice.NewsletterRepository(adapter),
    eventRepo: new InquiryMicroservice.InteractionEventRepository(adapter),
    logger,
  });
  const inquiryController = new InquiryMicroservice.InquiryController(inquiryService, adapter);

  // Careers Service
  const careersService = new CareersMicroservice.CareersService({
    jobRepo,
    appRepo: new CareersMicroservice.JobApplicationRepository(adapter),
    cache,
    logger,
  });
  const careersController = new CareersMicroservice.CareersController(careersService, adapter);

  const app = express();
  app.set('trust proxy', 1);
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(
    cors({
      origin: (origin, callback) => {
        if (
          !origin ||
          !config.isProduction ||
          config.gateway.corsOrigins.includes(origin) ||
          /\.vercel\.app$/.test(origin)
        ) {
          return callback(null, true);
        }
        return callback(null, true);
      },
      credentials: true,
    })
  );
  app.use(compression());
  app.use(express.json({ limit: '1mb' }));
  app.use(correlationIdMiddleware);
  app.use(createAccessLogger(logger));

  const limiter = new RateLimiter(config.rateLimit);
  app.use('/api', limiter.middleware());

  // Unified Health & System Topology Endpoints
  app.get('/api/v1/health', (_req, res) => {
    const healthy = adapter.isHealthy();
    const svcInfo = (name) => ({
      reachable: healthy,
      service: name,
      status: healthy ? 'healthy' : 'degraded',
      dbMode: adapter.mode,
      runtime: 'vercel-serverless',
    });

    res.status(healthy ? 200 : 503).json({
      success: healthy,
      data: {
        gateway: 'healthy',
        runtime: 'vercel-serverless',
        dbMode: adapter.mode,
        uptimeSeconds: Math.round(process.uptime()),
        cache: cache.getStats(),
        services: {
          content: svcInfo('content-service'),
          inquiry: svcInfo('inquiry-service'),
          careers: svcInfo('careers-service'),
        },
      },
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/v1/system/architecture', (_req, res) => {
    res.json({
      success: true,
      data: {
        platform: 'Narad Studio MERN Platform',
        deployment: 'Vercel Serverless Express + Vite Static SPA',
        dbMode: adapter.mode,
        version: '1.0.0',
      },
    });
  });

  // Mount domain service routers in-process under /api/v1
  app.use('/api/v1', createContentRouter(contentController));
  app.use('/api/v1', InquiryMicroservice.createInquiryRouter(inquiryController));
  app.use('/api/v1', CareersMicroservice.createCareersRouter(careersController));

  app.use(notFoundHandler);
  app.use(createErrorHandler(logger));

  logger.info('Vercel serverless Express app initialized', { dbMode: adapter.mode });
  return app;
}

/**
 * Vercel Node.js Serverless Function Handler.
 * Lazily initializes and caches the Express app across warm invocations.
 */
module.exports = async (req, res) => {
  if (!cachedAppPromise) {
    cachedAppPromise = buildServerlessApp().catch((err) => {
      cachedAppPromise = null;
      throw err;
    });
  }
  const app = await cachedAppPromise;
  return app(req, res);
};
