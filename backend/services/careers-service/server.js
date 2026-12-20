/**
 * @fileoverview Standalone Careers Microservice (Port 5003).
 * Handles Open Roles and Candidate Applications.
 */

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const { z } = require('zod');
const {
  EnvConfig,
  Logger,
  CacheManager,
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
const { JobRoleModel, JobApplicationModel, JOBS_SEED } = require('./models/CareerModels');

const applicationSchema = z.object({
  jobSlug: z.string().trim().min(1),
  fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z.string().trim().max(30).optional().default(''),
  portfolioUrl: z.string().trim().url('Please share a valid portfolio, Behance, Drive, or LinkedIn URL'),
  note: z.string().trim().max(2000).optional().default(''),
});

class JobRoleRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'job_roles', mongooseModel: JobRoleModel, adapter });
  }
}

class JobApplicationRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'job_applications', mongooseModel: JobApplicationModel, adapter });
  }
}

class CareersService extends BaseService {
  constructor({ jobRepo, appRepo, cache, logger }) {
    super({ repository: jobRepo, cache, logger, cachePrefix: 'careers' });
    this.jobRepo = jobRepo;
    this.appRepo = appRepo;
  }

  async listOpenJobs(department) {
    const key = `jobs:${department || 'all'}`;
    return this.readCached(key, async () => {
      const filter = { isOpen: true };
      if (department && department !== 'All') filter.department = department;
      return this.jobRepo.findAll(filter, { sort: { order: 1 } });
    });
  }

  async getJobBySlug(slug) {
    const job = await this.jobRepo.findOne({ slug });
    if (!job) throw new NotFoundError(`Role '${slug}'`);
    return job;
  }

  async applyToRole(payload) {
    const role = await this.getJobBySlug(payload.jobSlug);
    const created = await this.appRepo.create({
      ...payload,
      email: payload.email.toLowerCase(),
      jobTitle: role.title,
      status: 'received',
    });
    this.logger.info('New job application received', { role: role.title, id: created._id });
    return created;
  }

  async listApplications() {
    return this.appRepo.findAll({}, { sort: { createdAt: -1 }, limit: 100 });
  }
}

class CareersController extends BaseController {
  constructor(careersService, adapter) {
    super();
    this.careersService = careersService;
    this.adapter = adapter;
  }

  health = this.handle(async (_req, res) => {
    this.ok(res, {
      service: 'careers-service',
      status: this.adapter.isHealthy() ? 'healthy' : 'degraded',
      dbMode: this.adapter.mode,
      uptimeSeconds: Math.round(process.uptime()),
    });
  });

  listJobs = this.handle(async (req, res) => {
    const jobs = await this.careersService.listOpenJobs(req.query.department);
    this.ok(res, jobs);
  });

  getJob = this.handle(async (req, res) => {
    const job = await this.careersService.getJobBySlug(req.params.slug);
    this.ok(res, job);
  });

  apply = this.handle(async (req, res) => {
    const application = await this.careersService.applyToRole(req.body);
    this.created(res, application, 'Application received! Our team reviews every portfolio personally.');
  });

  listApplications = this.handle(async (_req, res) => {
    const apps = await this.careersService.listApplications();
    this.ok(res, apps);
  });
}

function createCareersRouter(controller) {
  const router = express.Router();
  router.get('/health', controller.health);
  router.get('/jobs', controller.listJobs);
  router.get('/jobs/:slug', controller.getJob);
  router.post('/applications', validateRequest(applicationSchema), controller.apply);
  router.get('/applications', controller.listApplications);
  return router;
}

class CareersMicroservice {
  constructor() {
    this.config = EnvConfig.getInstance();
    this.serviceInfo = this.config.services.careers;
    this.logger = new Logger(this.serviceInfo.name);
    this.cache = new CacheManager({ defaultTtlMs: this.config.cacheTtlMs });
    this.app = express();
    this.server = null;
    this.adapter = null;
  }

  async start() {
    this.adapter = await DatabaseAdapterFactory.initialize(this.config, this.serviceInfo.name, this.logger);

    const jobRepo = new JobRoleRepository(this.adapter);
    await jobRepo.seedIfEmpty(JOBS_SEED);

    const careersService = new CareersService({
      jobRepo,
      appRepo: new JobApplicationRepository(this.adapter),
      cache: this.cache,
      logger: this.logger,
    });
    const controller = new CareersController(careersService, this.adapter);

    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(compression());
    this.app.use(express.json({ limit: '512kb' }));
    this.app.use(correlationIdMiddleware);
    this.app.use(createAccessLogger(this.logger));

    this.app.use('/api/v1', createCareersRouter(controller));
    this.app.use(notFoundHandler);
    this.app.use(createErrorHandler(this.logger));

    await new Promise((resolve) => {
      this.server = this.app.listen(this.serviceInfo.port, () => {
        this.logger.info(`Careers Microservice listening on port ${this.serviceInfo.port}`, {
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
  const service = new CareersMicroservice();
  service.start().catch((err) => {
    console.error('Failed to start Careers Microservice:', err);
    process.exit(1);
  });
}

CareersMicroservice.JobRoleRepository = JobRoleRepository;
CareersMicroservice.JobApplicationRepository = JobApplicationRepository;
CareersMicroservice.CareersService = CareersService;
CareersMicroservice.CareersController = CareersController;
CareersMicroservice.createCareersRouter = createCareersRouter;

module.exports = CareersMicroservice;
