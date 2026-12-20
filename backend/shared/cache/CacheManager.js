/**
 * @fileoverview TTL + bounded LRU in-memory CacheManager.
 * Exposes an async-compatible interface so a distributed Redis adapter can be swapped in seamlessly.
 */

class CacheManager {
  /**
   * @param {object} [options={}]
   * @param {number} [options.defaultTtlMs=60000] - Default entry time-to-live in milliseconds.
   * @param {number} [options.maxEntries=500] - Upper bound to prevent unbounded memory growth.
   */
  constructor({ defaultTtlMs = 60_000, maxEntries = 500 } = {}) {
    this.defaultTtlMs = defaultTtlMs;
    this.maxEntries = maxEntries;
    /** @type {Map<string, { value: unknown, expiresAt: number }>} */
    this.store = new Map();
    this.hits = 0;
    this.misses = 0;
  }

  /**
   * Retrieves a cached value if present and not expired, promoting it as recently used.
   * @template T
   * @param {string} key
   * @returns {T | null}
   */
  get(key) {
    const entry = this.store.get(key);
    if (!entry) {
      this.misses += 1;
      return null;
    }

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      this.misses += 1;
      return null;
    }

    // Refresh insertion order for LRU eviction semantics
    this.store.delete(key);
    this.store.set(key, entry);
    this.hits += 1;
    return /** @type {T} */ (entry.value);
  }

  /**
   * Stores a value with an optional TTL override.
   * @param {string} key
   * @param {unknown} value
   * @param {number} [ttlMs]
   */
  set(key, value, ttlMs = this.defaultTtlMs) {
    if (this.store.size >= this.maxEntries && !this.store.has(key)) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }

    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs,
    });
  }

  /**
   * Removes all keys matching a given prefix (used for write-through invalidation).
   * @param {string} prefix
   */
  invalidatePrefix(prefix) {
    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) {
        this.store.delete(key);
      }
    }
  }

  /**
   * Clears all cached entries.
   */
  clear() {
    this.store.clear();
  }

  /**
   * Returns observability metrics for health checks.
   * @returns {{ size: number, hits: number, misses: number, hitRate: string }}
   */
  getStats() {
    const total = this.hits + this.misses;
    return {
      size: this.store.size,
      hits: this.hits,
      misses: this.misses,
      hitRate: total === 0 ? '0.0%' : `${((this.hits / total) * 100).toFixed(1)}%`,
    };
  }
}

module.exports = CacheManager;
