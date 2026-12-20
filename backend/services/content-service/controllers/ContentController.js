/**
 * @fileoverview REST Controller & Router for Narad Studio Content Microservice.
 */

const express = require('express');
const { BaseController } = require('../../../shared');

class ContentController extends BaseController {
  /**
   * @param {import('../services/ContentService')} contentService
   * @param {import('../../../shared').CacheManager} cache
   * @param {import('../../../shared/db/DatabaseAdapter').DatabaseAdapter} adapter
   */
  constructor(contentService, cache, adapter) {
    super();
    this.contentService = contentService;
    this.cache = cache;
    this.adapter = adapter;
  }

  health = this.handle(async (_req, res) => {
    this.ok(res, {
      service: 'content-service',
      status: this.adapter.isHealthy() ? 'healthy' : 'degraded',
      dbMode: this.adapter.mode,
      uptimeSeconds: Math.round(process.uptime()),
      cache: this.cache.getStats(),
    });
  });

  homeBundle = this.handle(async (_req, res) => {
    const bundle = await this.contentService.getHomeBundle();
    this.ok(res, bundle);
  });

  listProjects = this.handle(async (req, res) => {
    const { skip, limit, page } = this.parsePagination(req.query);
    const { items, total } = await this.contentService.getProjects({
      category: req.query.category,
      featured: req.query.featured === 'true' ? true : undefined,
      search: req.query.search,
      skip,
      limit,
    });
    this.ok(res, items, { page, limit, total });
  });

  getProject = this.handle(async (req, res) => {
    const data = await this.contentService.getProjectBySlug(req.params.slug);
    this.ok(res, data);
  });

  listServices = this.handle(async (_req, res) => {
    const items = await this.contentService.getServices();
    this.ok(res, items);
  });

  listTestimonials = this.handle(async (_req, res) => {
    const items = await this.contentService.getTestimonials();
    this.ok(res, items);
  });

  listFaqs = this.handle(async (req, res) => {
    const items = await this.contentService.getFaqs(req.query.category);
    this.ok(res, items);
  });

  listTeam = this.handle(async (_req, res) => {
    const items = await this.contentService.getTeam();
    this.ok(res, items);
  });

  listStats = this.handle(async (_req, res) => {
    const items = await this.contentService.getStats();
    this.ok(res, items);
  });

  growth = this.handle(async (_req, res) => {
    this.ok(res, this.contentService.getGrowthData());
  });

  ai = this.handle(async (_req, res) => {
    this.ok(res, this.contentService.getAiData());
  });
}

function createContentRouter(controller) {
  const router = express.Router();
  router.get('/health', controller.health);
  router.get('/home-bundle', controller.homeBundle);
  router.get('/projects', controller.listProjects);
  router.get('/projects/:slug', controller.getProject);
  router.get('/services', controller.listServices);
  router.get('/testimonials', controller.listTestimonials);
  router.get('/faqs', controller.listFaqs);
  router.get('/team', controller.listTeam);
  router.get('/stats', controller.listStats);
  router.get('/growth', controller.growth);
  router.get('/ai', controller.ai);
  return router;
}

module.exports = { ContentController, createContentRouter };
