/**
 * @fileoverview Singleton configuration manager for the Narad Studio microservices platform.
 * Centralizes environment parsing, defaults, and typed access across all services.
 */

const os = require('os');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

class EnvConfig {
  /** @type {EnvConfig | null} */
  static #instance = null;

  /**
   * Private-style constructor enforcing Singleton instantiation via getInstance().
   */
  constructor() {
    if (EnvConfig.#instance) {
      return EnvConfig.#instance;
    }

    this.nodeEnv = process.env.NODE_ENV || 'development';
    this.isProduction = this.nodeEnv === 'production';
    this.isVercel = Boolean(process.env.VERCEL);

    this.dbMode = (process.env.DB_MODE || 'auto').toLowerCase();
    this.mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/narad_studio';
    // On Vercel serverless, the app bundle directory is read-only — write fallback JSON safely to /tmp
    this.dataDir = this.isVercel
      ? path.join(os.tmpdir(), 'narad-studio-data')
      : path.resolve(__dirname, '../../.data');

    this.gateway = {
      port: Number(process.env.GATEWAY_PORT) || 5000,
      corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
    };

    this.services = {
      content: {
        name: 'content-service',
        port: Number(process.env.CONTENT_SERVICE_PORT) || 5001,
        url: process.env.CONTENT_SERVICE_URL || 'http://127.0.0.1:5001',
      },
      inquiry: {
        name: 'inquiry-service',
        port: Number(process.env.INQUIRY_SERVICE_PORT) || 5002,
        url: process.env.INQUIRY_SERVICE_URL || 'http://127.0.0.1:5002',
      },
      careers: {
        name: 'careers-service',
        port: Number(process.env.CAREERS_SERVICE_PORT) || 5003,
        url: process.env.CAREERS_SERVICE_URL || 'http://127.0.0.1:5003',
      },
    };

    this.cacheTtlMs = Number(process.env.CACHE_TTL_MS) || 60_000;
    this.rateLimit = {
      windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000,
      maxRequests: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 180,
    };

    this.studio = {
      whatsappNumber: process.env.WHATSAPP_NUMBER || '+919409717999',
      email: process.env.STUDIO_EMAIL || 'hello@naradstudio.com',
      website: 'https://www.naradstudio.com',
    };

    EnvConfig.#instance = this;
  }

  /**
   * Returns the single shared EnvConfig instance.
   * @returns {EnvConfig}
   */
  static getInstance() {
    if (!EnvConfig.#instance) {
      EnvConfig.#instance = new EnvConfig();
    }
    return EnvConfig.#instance;
  }
}

module.exports = EnvConfig;
