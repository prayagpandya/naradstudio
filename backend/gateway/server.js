/**
 * @fileoverview Narad Studio API Gateway (Port 5000).
 * Single public edge entry point implementing CORS, Helmet security headers, compression,
 * rate limiting, correlation tracing, circuit-breaker routing, and health aggregation.
 */

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const {
  EnvConfig,
  Logger,
  RateLimiter,
  correlationIdMiddleware,
  createAccessLogger,
  notFoundHandler,
  createErrorHandler,
} = require('../shared');
const ProxyClient = require('./ProxyClient');

class GatewayServer {
  constructor() {
    this.config = EnvConfig.getInstance();
    this.logger = new Logger('api-gateway');
    this.app = express();
    this.server = null;

    this.contentClient = new ProxyClient(this.config.services.content, this.logger);
    this.inquiryClient = new ProxyClient(this.config.services.inquiry, this.logger);
    this.careersClient = new ProxyClient(this.config.services.careers, this.logger);
  }

  configure() {
    this.app.use(
      helmet({
        crossOriginResourcePolicy: { policy: 'cross-origin' },
      })
    );
    this.app.use(
      cors({
        origin: (origin, callback) => {
          if (!origin || this.config.gateway.corsOrigins.includes(origin) || !this.config.isProduction) {
            return callback(null, true);
          }
          return callback(new Error('Origin not allowed by CORS'));
        },
        credentials: true,
      })
    );
    this.app.use(compression());
    this.app.use(express.json({ limit: '1mb' }));
    this.app.use(correlationIdMiddleware);
    this.app.use(createAccessLogger(this.logger));

    const limiter = new RateLimiter(this.config.rateLimit);
    this.app.use('/api', limiter.middleware());

    // Gateway Health Aggregation & System Topology
    this.app.get('/api/v1/health', async (_req, res) => {
      const [content, inquiry, careers] = await Promise.all([
        this.contentClient.checkHealth(),
        this.inquiryClient.checkHealth(),
        this.careersClient.checkHealth(),
      ]);
      const allHealthy = [content, inquiry, careers].every((svc) => svc.reachable);

      res.status(allHealthy ? 200 : 207).json({
        success: allHealthy,
        data: {
          gateway: 'healthy',
          uptimeSeconds: Math.round(process.uptime()),
          services: { content, inquiry, careers },
        },
        timestamp: new Date().toISOString(),
      });
    });

    this.app.get('/api/v1/system/architecture', (_req, res) => {
      res.json({
        success: true,
        data: {
          platform: 'Narad Studio MERN Microservices Platform',
          version: '1.0.0',
          patterns: [
            'API Gateway Pattern',
            'Circuit Breaker Resilience',
            'Abstract Repository Pattern',
            'Strategy Database Adapter (MongoDB / Local JSON)',
            'Read-Through LRU/TTL Cache Layer',
            'BFF Aggregated Home Endpoint',
            'Correlation ID Distributed Tracing',
            'Sliding-Window Rate Limiting',
          ],
          services: [
            { name: 'api-gateway', port: this.config.gateway.port, role: 'Edge routing, CORS, rate limit, health' },
            { name: 'content-service', port: this.config.services.content.port, role: 'Projects, services, growth, AI, team, FAQs' },
            { name: 'inquiry-service', port: this.config.services.inquiry.port, role: 'Leads, newsletter, WhatsApp click events' },
            { name: 'careers-service', port: this.config.services.careers.port, role: 'Open roles & job applications' },
          ],
        },
      });
    });

    // Content Service routes
    const contentRoutes = ['/home-bundle', '/projects', '/services', '/testimonials', '/faqs', '/team', '/stats', '/growth', '/ai'];
    contentRoutes.forEach((route) => {
      this.app.use(`/api/v1${route}`, this.contentClient.forward(`/api/v1${route}`));
    });

    // Inquiry Service routes
    const inquiryRoutes = ['/inquiries', '/newsletter', '/events'];
    inquiryRoutes.forEach((route) => {
      this.app.use(`/api/v1${route}`, this.inquiryClient.forward(`/api/v1${route}`));
    });

    // Careers Service routes
    const careerRoutes = ['/jobs', '/applications'];
    careerRoutes.forEach((route) => {
      this.app.use(`/api/v1${route}`, this.careersClient.forward(`/api/v1${route}`));
    });

    this.app.use(notFoundHandler);
    this.app.use(createErrorHandler(this.logger));
  }

  async start() {
    this.configure();
    await new Promise((resolve) => {
      this.server = this.app.listen(this.config.gateway.port, () => {
        this.logger.info(`API Gateway listening on http://localhost:${this.config.gateway.port}`);
        resolve();
      });
    });
  }

  async stop() {
    if (this.server) await new Promise((resolve) => this.server.close(resolve));
  }
}

if (require.main === module) {
  const gateway = new GatewayServer();
  gateway.start().catch((err) => {
    console.error('Failed to start API Gateway:', err);
    process.exit(1);
  });
}

module.exports = GatewayServer;
