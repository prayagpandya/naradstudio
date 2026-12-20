/**
 * @fileoverview API Gateway ProxyClient with per-service Circuit Breakers.
 * Uses native Node fetch with header forwarding, correlation IDs, and timeout protection.
 */

const { CircuitBreaker, ServiceUnavailableError } = require('../shared');

class ProxyClient {
  /**
   * @param {{ name: string, url: string }} serviceMeta
   * @param {import('../shared').Logger} logger
   */
  constructor(serviceMeta, logger) {
    this.name = serviceMeta.name;
    this.baseUrl = serviceMeta.url.replace(/\/$/, '');
    this.logger = logger;
    this.breaker = new CircuitBreaker(serviceMeta.name, {
      failureThreshold: 4,
      resetTimeoutMs: 12_000,
      timeoutMs: 8_000,
    });
  }

  /**
   * Returns an Express middleware forwarding matched routes to the downstream microservice.
   * @param {string} [prefixToKeep='/api/v1']
   */
  forward(prefixToKeep = '/api/v1') {
    return async (req, res, next) => {
      const targetUrl = `${this.baseUrl}${prefixToKeep}${req.url}`;

      try {
        const downstreamRes = await this.breaker.execute(async () => {
          const headers = {
            'x-request-id': req.requestId || '',
            accept: 'application/json',
          };

          const hasBody = !['GET', 'HEAD'].includes(req.method.toUpperCase());
          const init = {
            method: req.method,
            headers: hasBody ? { ...headers, 'content-type': 'application/json' } : headers,
            body: hasBody ? JSON.stringify(req.body ?? {}) : undefined,
          };

          const response = await fetch(targetUrl, init);
          // Treat 5xx responses as breaker failures
          if (response.status >= 500) {
            const text = await response.text();
            throw new Error(`Upstream ${this.name} returned ${response.status}: ${text}`);
          }
          return response;
        });

        const contentType = downstreamRes.headers.get('content-type') || 'application/json';
        const bodyText = await downstreamRes.text();
        res.status(downstreamRes.status).type(contentType).send(bodyText);
      } catch (error) {
        if (error instanceof ServiceUnavailableError) {
          return next(error);
        }
        this.logger.error(`Gateway proxy failure for ${this.name}`, {
          targetUrl,
          reason: error.message,
          requestId: req.requestId,
        });
        next(new ServiceUnavailableError(this.name));
      }
    };
  }

  /**
   * Probes downstream service /api/v1/health endpoint.
   */
  async checkHealth() {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2500);
      const res = await fetch(`${this.baseUrl}/api/v1/health`, { signal: controller.signal });
      clearTimeout(timeout);
      const json = await res.json();
      return {
        reachable: res.ok,
        ...(json.data || {}),
        circuit: this.breaker.getTelemetry(),
      };
    } catch {
      return {
        service: this.name,
        status: 'unreachable',
        reachable: false,
        circuit: this.breaker.getTelemetry(),
      };
    }
  }
}

module.exports = ProxyClient;
