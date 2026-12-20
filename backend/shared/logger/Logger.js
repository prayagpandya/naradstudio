/**
 * @fileoverview Structured Logger class emitting JSON logs in production and crisp formatted logs in development.
 */

class Logger {
  /**
   * @param {string} serviceName - Identifier of the owning microservice or module.
   */
  constructor(serviceName = 'narad-platform') {
    this.serviceName = serviceName;
    this.isProduction = process.env.NODE_ENV === 'production';
  }

  /**
   * Internal log writer supporting structured metadata and correlation IDs.
   * @param {'INFO' | 'WARN' | 'ERROR' | 'DEBUG'} level
   * @param {string} message
   * @param {Record<string, unknown>} [meta={}]
   */
  #emit(level, message, meta = {}) {
    const timestamp = new Date().toISOString();
    if (this.isProduction) {
      const record = { timestamp, level, service: this.serviceName, message, ...meta };
      const stream = level === 'ERROR' ? console.error : console.log;
      stream(JSON.stringify(record));
      return;
    }

    const metaString = Object.keys(meta).length > 0 ? ` ${JSON.stringify(meta)}` : '';
    const line = `[${timestamp}] [${level}] [${this.serviceName}] ${message}${metaString}`;
    if (level === 'ERROR') {
      console.error(line);
    } else if (level === 'WARN') {
      console.warn(line);
    } else {
      console.log(line);
    }
  }

  info(message, meta) {
    this.#emit('INFO', message, meta);
  }

  warn(message, meta) {
    this.#emit('WARN', message, meta);
  }

  error(message, meta) {
    this.#emit('ERROR', message, meta);
  }

  debug(message, meta) {
    if (!this.isProduction) {
      this.#emit('DEBUG', message, meta);
    }
  }
}

module.exports = Logger;
