/**
 * @fileoverview Business logic service layer for Content Microservice.
 * Orchestrates read-through caching, BFF aggregation for the Home page, and case-study adjacency.
 */

const { BaseService, NotFoundError } = require('../../../shared');
const { GROWTH_DATA, AI_DATA, CLIENT_MARQUEE_ROW_1, CLIENT_MARQUEE_ROW_2 } = require('../models/seedData');

class ContentService extends BaseService {
  /**
   * @param {object} deps
   */
  constructor({ projectRepo, serviceRepo, testimonialRepo, faqRepo, teamRepo, statRepo, cache, logger }) {
    super({ repository: projectRepo, cache, logger, cachePrefix: 'content' });
    this.projectRepo = projectRepo;
    this.serviceRepo = serviceRepo;
    this.testimonialRepo = testimonialRepo;
    this.faqRepo = faqRepo;
    this.teamRepo = teamRepo;
    this.statRepo = statRepo;
  }

  async getProjects(query = {}) {
    const cacheKey = `projects:${JSON.stringify(query)}`;
    return this.readCached(cacheKey, async () => {
      const items = await this.projectRepo.findFiltered(query);
      const total = await this.projectRepo.count(
        query.category && query.category !== 'All' ? { category: query.category } : {}
      );
      return { items, total };
    });
  }

  async getProjectBySlug(slug) {
    return this.readCached(`project:${slug}`, async () => {
      const project = await this.projectRepo.findBySlug(slug);
      if (!project) {
        throw new NotFoundError(`Project '${slug}'`);
      }

      const allProjects = await this.projectRepo.findAll({}, { sort: { order: 1 } });
      const idx = allProjects.findIndex((p) => p.slug === slug);
      const nextProject = allProjects[(idx + 1) % allProjects.length] || null;
      const prevProject = allProjects[(idx - 1 + allProjects.length) % allProjects.length] || null;

      return {
        project,
        nextProject: nextProject ? { slug: nextProject.slug, title: nextProject.title, category: nextProject.category, imageUrl: nextProject.imageUrl } : null,
        prevProject: prevProject ? { slug: prevProject.slug, title: prevProject.title, category: prevProject.category, imageUrl: prevProject.imageUrl } : null,
      };
    });
  }

  async getServices() {
    return this.readCached('services', () => this.serviceRepo.findAll({}, { sort: { order: 1 } }));
  }

  async getTestimonials() {
    return this.readCached('testimonials', () => this.testimonialRepo.findAll({}, { sort: { order: 1 } }));
  }

  async getFaqs(category) {
    const key = `faqs:${category || 'all'}`;
    return this.readCached(key, () => {
      const filter = category && category !== 'All' ? { category } : {};
      return this.faqRepo.findAll(filter, { sort: { order: 1 } });
    });
  }

  async getTeam() {
    return this.readCached('team', () => this.teamRepo.findAll({}, { sort: { order: 1 } }));
  }

  async getStats() {
    return this.readCached('stats', () => this.statRepo.findAll({}, { sort: { order: 1 } }));
  }

  getGrowthData() {
    return GROWTH_DATA;
  }

  getAiData() {
    return AI_DATA;
  }

  /**
   * Backend-for-Frontend (BFF) aggregated endpoint returning the entire Home page
   * payload in a single round-trip to minimize network waterfalls.
   */
  async getHomeBundle() {
    return this.readCached('home-bundle', async () => {
      const [projects, services, testimonials, stats] = await Promise.all([
        this.projectRepo.findAll({ featured: true }, { sort: { order: 1 }, limit: 6 }),
        this.serviceRepo.findAll({}, { sort: { order: 1 } }),
        this.testimonialRepo.findAll({}, { sort: { order: 1 } }),
        this.statRepo.findAll({}, { sort: { order: 1 } }),
      ]);

      return {
        projects,
        services,
        testimonials,
        stats,
        marquee: {
          rowOne: CLIENT_MARQUEE_ROW_1,
          rowTwo: CLIENT_MARQUEE_ROW_2,
        },
      };
    });
  }
}

module.exports = ContentService;
