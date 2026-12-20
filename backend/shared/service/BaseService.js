/**
 * @fileoverview Abstract BaseService integrating Repository access with read-through caching
 * and structured observability. Enforces clean separation of business logic from HTTP transport.
 */

class BaseService {
  /**
   * @param {object} options
   * @param {import('../repository/BaseRepository')} options.repository
   * @param {import('../cache/CacheManager')} [options.cache]
   * @param {import('../logger/Logger')} options.logger
   * @param {string} options.cachePrefix
   */
  constructor({ repository, cache = null, logger, cachePrefix }) {
    if (new.target === BaseService) {
      throw new Error('BaseService is abstract and must be subclassed.');
    }
    this.repository = repository;
    this.cache = cache;
    this.logger = logger;
    this.cachePrefix = cachePrefix;
  }

  /**
   * Executes a read operation through the cache-aside pattern.
   * @template T
   * @param {string} suffix - Cache key suffix unique to the query parameters.
   * @param {() => Promise<T>} fetcher - Database fetch callback executed on cache miss.
   * @param {number} [ttlMs]
   * @returns {Promise<T>}
   */
  async readCached(suffix, fetcher, ttlMs) {
    const key = `${this.cachePrefix}:${suffix}`;
    if (this.cache) {
      const hit = this.cache.get(key);
      if (hit !== null) return hit;
    }

    const fresh = await fetcher();
    if (this.cache && fresh !== null && fresh !== undefined) {
      this.cache.set(key, fresh, ttlMs);
    }
    return fresh;
  }

  /**
   * Invalidates all cached entries owned by this service after mutations.
   */
  invalidateCache() {
    if (this.cache) {
      this.cache.invalidatePrefix(`${this.cachePrefix}:`);
    }
  }
}

module.exports = BaseService;
