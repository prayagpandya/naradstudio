/**
 * @fileoverview Standalone Content Microservice bootstrapper (Port 5001).
 * Serves Portfolio Work, Services, Growth, AI, Testimonials, FAQs, Team, and Metrics.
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
  correlationIdMiddleware,
  createAccessLogger,
  notFoundHandler,
  createErrorHandler,
} = require('../../shared');
const {
  ProjectRepository,
  ServiceRepository,
  TestimonialRepository,
  FaqRepository,
  TeamRepository,
  StatRepository,
} = require('./repositories/ContentRepositories');
const ContentService = require('./services/ContentService');
const { ContentController, createContentRouter } = require('./controllers/ContentController');
const {
  PROJECTS_SEED,
  SERVICES_SEED,
  TESTIMONIALS_SEED,
  FAQS_SEED,
  TEAM_SEED,
  STATS_SEED,
} = require('./models/seedData');

class ContentMicroservice {
  constructor() {
    this.config = EnvConfig.getInstance();
    this.serviceInfo = this.config.services.content;
    this.logger = new Logger(this.serviceInfo.name);
    this.cache = new CacheManager({ defaultTtlMs: this.config.cacheTtlMs });
    this.app = express();
    this.server = null;
    this.adapter = null;
  }

  async start() {
    this.adapter = await DatabaseAdapterFactory.initialize(this.config, this.serviceInfo.name, this.logger);

    const projectRepo = new ProjectRepository(this.adapter);
    const serviceRepo = new ServiceRepository(this.adapter);
    const testimonialRepo = new TestimonialRepository(this.adapter);
    const faqRepo = new FaqRepository(this.adapter);
    const teamRepo = new TeamRepository(this.adapter);
    const statRepo = new StatRepository(this.adapter);

    // Idempotently seed authoritative Narad Studio content
    await Promise.all([
      projectRepo.seedIfEmpty(PROJECTS_SEED),
      serviceRepo.seedIfEmpty(SERVICES_SEED),
      testimonialRepo.seedIfEmpty(TESTIMONIALS_SEED),
      faqRepo.seedIfEmpty(FAQS_SEED),
      teamRepo.seedIfEmpty(TEAM_SEED),
      statRepo.seedIfEmpty(STATS_SEED),
    ]);

    const contentService = new ContentService({
      projectRepo,
      serviceRepo,
      testimonialRepo,
      faqRepo,
      teamRepo,
      statRepo,
      cache: this.cache,
      logger: this.logger,
    });
    const controller = new ContentController(contentService, this.cache, this.adapter);

    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(compression());
    this.app.use(express.json({ limit: '1mb' }));
    this.app.use(correlationIdMiddleware);
    this.app.use(createAccessLogger(this.logger));

    this.app.use('/api/v1', createContentRouter(controller));
    this.app.use(notFoundHandler);
    this.app.use(createErrorHandler(this.logger));

    await new Promise((resolve) => {
      this.server = this.app.listen(this.serviceInfo.port, () => {
        this.logger.info(`Content Microservice listening on port ${this.serviceInfo.port}`, {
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
  const service = new ContentMicroservice();
  service.start().catch((err) => {
    console.error('Failed to start Content Microservice:', err);
    process.exit(1);
  });
}

module.exports = ContentMicroservice;
