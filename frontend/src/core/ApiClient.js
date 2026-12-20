/**
 * @fileoverview Object-oriented HTTP ApiClient encapsulating base URL, timeout control,
 * response unwrapping, in-memory GET caching, and graceful error normalization.
 */

export class ApiError extends Error {
  constructor(message, status = 500, code = 'API_ERROR', details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export class ApiClient {
  /**
   * @param {object} [options={}]
   * @param {string} [options.baseUrl='/api/v1']
   * @param {number} [options.timeoutMs=8000]
   * @param {number} [options.cacheTtlMs=30000]
   */
  constructor({ baseUrl = import.meta.env.VITE_API_BASE_URL || '/api/v1', timeoutMs = 8000, cacheTtlMs = 30_000 } = {}) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.timeoutMs = timeoutMs;
    this.cacheTtlMs = cacheTtlMs;
    /** @type {Map<string, { data: unknown, expiresAt: number }>} */
    this.cache = new Map();
  }

  /**
   * Performs a GET request with optional client-side TTL caching.
   * @template T
   * @param {string} endpoint
   * @param {{ useCache?: boolean }} [opts={}]
   * @returns {Promise<T>}
   */
  async get(endpoint, { useCache = true } = {}) {
    const key = `GET:${endpoint}`;
    if (useCache) {
      const cached = this.cache.get(key);
      if (cached && Date.now() < cached.expiresAt) {
        return /** @type {T} */ (cached.data);
      }
    }

    const data = await this.#request(endpoint, { method: 'GET' });
    if (useCache) {
      this.cache.set(key, { data, expiresAt: Date.now() + this.cacheTtlMs });
    }
    return /** @type {T} */ (data);
  }

  /**
   * Performs a JSON POST request.
   * @template T
   * @param {string} endpoint
   * @param {unknown} payload
   * @returns {Promise<{ data: T, meta?: { message?: string } }>}
   */
  async post(endpoint, payload) {
    return this.#request(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }, true);
  }

  async #request(endpoint, init, includeEnvelope = false) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...init,
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          ...(init.headers || {}),
        },
      });

      const json = await response.json().catch(() => ({}));
      if (!response.ok || json.success === false) {
        const errInfo = json.error || {};
        throw new ApiError(
          errInfo.message || `Request failed (${response.status})`,
          response.status,
          errInfo.code,
          errInfo.details
        );
      }

      return includeEnvelope ? json : json.data;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      if (error.name === 'AbortError') {
        throw new ApiError('Server took too long to respond. Please try again.', 408, 'TIMEOUT');
      }
      throw new ApiError('Unable to reach Narad Studio API. Please ensure backend services are running.', 0, 'NETWORK_ERROR');
    } finally {
      window.clearTimeout(timer);
    }
  }
}

export const apiClient = new ApiClient();
