/**
 * @fileoverview Concrete OOP repositories for the Content Microservice.
 * Each class encapsulates collection-specific query methods over BaseRepository.
 */

const { BaseRepository } = require('../../../shared');
const {
  ProjectModel,
  ServiceModel,
  TestimonialModel,
  FaqModel,
  TeamMemberModel,
  StatMetricModel,
} = require('../models/ContentModels');

class ProjectRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'projects', mongooseModel: ProjectModel, adapter });
  }

  async findBySlug(slug) {
    return this.findOne({ slug });
  }

  async findFiltered({ category, featured, search, skip = 0, limit = 50 }) {
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (featured === true) filter.featured = true;
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }
    return this.findAll(filter, { sort: { order: 1 }, skip, limit });
  }
}

class ServiceRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'services', mongooseModel: ServiceModel, adapter });
  }
}

class TestimonialRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'testimonials', mongooseModel: TestimonialModel, adapter });
  }
}

class FaqRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'faqs', mongooseModel: FaqModel, adapter });
  }
}

class TeamRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'team', mongooseModel: TeamMemberModel, adapter });
  }
}

class StatRepository extends BaseRepository {
  constructor(adapter) {
    super({ collectionName: 'stats', mongooseModel: StatMetricModel, adapter });
  }
}

module.exports = {
  ProjectRepository,
  ServiceRepository,
  TestimonialRepository,
  FaqRepository,
  TeamRepository,
  StatRepository,
};
