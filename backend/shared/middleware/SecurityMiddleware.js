/**
 * @fileoverview Cross-cutting Express middleware: Request correlation IDs,
 * access logging, sliding-window RateLimiter, Zod validation factory, and ErrorHandler.
 */

const crypto = require('crypto');
const { AppError, RateLimitError, ValidationError, NotFoundError } = require('../errors/AppError');

/**
 * Attaches a unique correlation ID to every request for distributed tracing across services.
 */
function correlationIdMiddleware(req, res, next) {
  const incoming = req.headers['x-request-id'];
  const requestId = typeof incoming === 'string' && incoming.trim() ? incoming.trim() : crypto.randomUUID();
  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);
  next();
}

/**
 * Factory returning a structured access logging middleware bound to a service logger.
 * @param {import('../logger/Logger')} logger
 */
function createAccessLogger(logger) {
  return (req, res, next) => {
    const started = process.hrtime.bigint();
    res.on('finish', () => {
      const durationMs = Number(process.hrtime.bigint() - started) / 1e6;
      if (req.path === '/api/v1/health' && res.statusCode === 200) return;
      logger.info(`${req.method} ${req.originalUrl}`, {
        statusCode: res.statusCode,
        durationMs: Number(durationMs.toFixed(1)),
        requestId: req.requestId,
      });
    });
    next();
  };
}

/**
 * Sliding-window IP rate limiter class protecting gateway and public form endpoints.
 */
class RateLimiter {
  /**
   * @param {{ windowMs: number, maxRequests: number }} options
   */
  constructor({ windowMs = 60_000, maxRequests = 180 } = {}) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
    /** @type {Map<string, number[]>} */
    this.buckets = new Map();
  }

  middleware() {
    return (req, res, next) => {
      const key = req.ip || req.socket?.remoteAddress || 'unknown';
      const now = Date.now();
      const cutoff = now - this.windowMs;
      const timestamps = (this.buckets.get(key) || []).filter((ts) => ts > cutoff);

      if (timestamps.length >= this.maxRequests) {
        return next(new RateLimitError());
      }

      timestamps.push(now);
      this.buckets.set(key, timestamps);
      res.setHeader('X-RateLimit-Limit', String(this.maxRequests));
      res.setHeader('X-RateLimit-Remaining', String(Math.max(0, this.maxRequests - timestamps.length)));
      next();
    };
  }
}

/**
 * Zod schema validation middleware factory.
 * @param {import('zod').ZodTypeAny} schema
 * @param {'body' | 'query' | 'params'} [source='body']
 */
function validateRequest(schema, source = 'body') {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      return next(new ValidationError('Please check the highlighted fields.', details));
    }
    req[source] = result.data;
    next();
  };
}

/**
 * 404 handler for unmatched routes.
 */
function notFoundHandler(req, _res, next) {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl}`));
}

/**
 * Centralized error boundary formatting operational vs unexpected errors cleanly.
 * @param {import('../logger/Logger')} logger
 */
function createErrorHandler(logger) {
  return (err, req, res, _next) => {
    const isOperational = err instanceof AppError && err.isOperational;
    const statusCode = isOperational ? err.statusCode : 500;
    const errorPayload = isOperational
      ? err.toJSON()
      : { code: 'INTERNAL_ERROR', message: 'An unexpected server error occurred.' };

    logger.error(err.message || 'Unhandled error', {
      statusCode,
      path: req.originalUrl,
      method: req.method,
      requestId: req.requestId,
      ...(statusCode >= 500 ? { stack: err.stack } : {}),
    });

    res.status(statusCode).json({
      success: false,
      error: errorPayload,
      requestId: req.requestId || null,
      timestamp: new Date().toISOString(),
    });
  };
}

module.exports = {
  correlationIdMiddleware,
  createAccessLogger,
  RateLimiter,
  validateRequest,
  notFoundHandler,
  createErrorHandler,
};
