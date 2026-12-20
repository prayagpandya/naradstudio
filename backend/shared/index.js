/**
 * @fileoverview Shared OOP kernel barrel export for Narad Studio microservices.
 */

const EnvConfig = require('./config/EnvConfig');
const Logger = require('./logger/Logger');
const CacheManager = require('./cache/CacheManager');
const BaseRepository = require('./repository/BaseRepository');
const BaseService = require('./service/BaseService');
const BaseController = require('./controller/BaseController');
const { CircuitBreaker, CircuitState } = require('./resilience/CircuitBreaker');
const { DatabaseAdapterFactory } = require('./db/DatabaseAdapter');
const errors = require('./errors/AppError');
const middleware = require('./middleware/SecurityMiddleware');

module.exports = {
  EnvConfig,
  Logger,
  CacheManager,
  BaseRepository,
  BaseService,
  BaseController,
  CircuitBreaker,
  CircuitState,
  DatabaseAdapterFactory,
  ...errors,
  ...middleware,
};
