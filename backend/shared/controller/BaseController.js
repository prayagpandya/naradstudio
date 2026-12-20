/**
 * @fileoverview Abstract BaseController providing standardized response envelopes,
 * pagination parsing, and automatic async error forwarding to Express error middleware.
 */

class BaseController {
  /**
   * Wraps an async route handler so rejected promises propagate to centralized error handling.
   * @param {(req: import('express').Request, res: import('express').Response, next: import('express').NextFunction) => Promise<void>} handler
   */
  handle(handler) {
    return (req, res, next) => {
      Promise.resolve(handler.call(this, req, res, next)).catch(next);
    };
  }

  /**
   * Sends a standardized 200 OK JSON envelope.
   */
  ok(res, data, meta = undefined) {
    return res.status(200).json(this.#envelope(res, data, meta));
  }

  /**
   * Sends a standardized 201 Created JSON envelope.
   */
  created(res, data, message = 'Created successfully') {
    return res.status(201).json(this.#envelope(res, data, { message }));
  }

  /**
   * Extracts bounded pagination parameters from query strings.
   */
  parsePagination(query, defaultLimit = 24, maxLimit = 100) {
    const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
    const limit = Math.min(maxLimit, Math.max(1, Number.parseInt(query.limit, 10) || defaultLimit));
    const skip = (page - 1) * limit;
    return { page, limit, skip };
  }

  #envelope(res, data, meta) {
    const payload = {
      success: true,
      data,
      requestId: res.req?.requestId || null,
      timestamp: new Date().toISOString(),
    };
    if (meta) payload.meta = meta;
    return payload;
  }
}

module.exports = BaseController;
